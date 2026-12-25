import { DurableObject } from "cloudflare:workers";
import { CARDS } from "../public/cards.js";

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/ws\/([A-Z0-9]{4})$/);
    if (!m) return env.ASSETS.fetch(req);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Expected websocket", { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
  }
};

const rand = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;

export class Room extends DurableObject {
  async load() {
    const g = await this.ctx.storage.get("g");
    if (!g) {
      return {
        players: [], turn: 0, pending: null, winner: null, log: [],
        started: false, readyPlayers: [false, false]
      };
    }
    if (g.started === undefined) {
      g.started = g.players.length === 2;
      g.readyPlayers = [g.started, g.started];
    }
    if (typeof g.pending === "string") {
      g.pending = { type: "ask", text: g.pending, player: g.turn };
    }
    return g;
  }

  async fetch(req) {
    const q = new URL(req.url).searchParams;
    const token = q.get("token") || "";
    const g = await this.load();
    let i = g.players.findIndex(p => p.token === token);
    const [client, server] = Object.values(new WebSocketPair());
    if (i < 0) {
      if (!token || g.players.length >= 2) {
        server.accept();
        server.send(JSON.stringify({ error: "الغرفة ممتلئة" }));
        server.close(4000, "full");
        return new Response(null, { status: 101, webSocket: client });
      }
      i = g.players.push({ token, name: (q.get("name") || "لاعب").slice(0, 16), card: 0, score: 0 }) - 1;
      if (g.players.length === 2) this.deal(g);
    }
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(i);
    await this.save(g);
    return new Response(null, { status: 101, webSocket: client });
  }

  deal(g) {
    const a = rand(CARDS.length);
    const b = (a + 1 + rand(CARDS.length - 1)) % CARDS.length;
    g.players[0].card = a;
    g.players[1].card = b;
    Object.assign(g, {
      turn: rand(2), pending: null, winner: null, log: [],
      started: false, readyPlayers: [false, false]
    });
  }

  // كل لاعب يستلم صورته فقط، صورة المقابل ما توصله إلا بعد نهاية الجولة
  async save(g) {
    await this.ctx.storage.put("g", g);
    for (const ws of this.ctx.getWebSockets()) {
      const i = ws.deserializeAttachment();
      const me = g.players[i], other = g.players[1 - i];
      try {
        ws.send(JSON.stringify({
          you: i, ready: g.players.length === 2,
          names: g.players.map(p => p.name), scores: g.players.map(p => p.score),
          card: g.players.length === 2 ? me.card : null,
          reveal: g.winner !== null ? other.card : null,
          turn: g.turn, pending: g.pending, winner: g.winner, log: g.log,
          started: g.started, readyPlayers: g.readyPlayers
        }));
      } catch {}
    }
  }

  async webSocketMessage(ws, raw) {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    const g = await this.load();
    const i = ws.deserializeAttachment();
    if (g.players.length < 2) return;
    const name = g.players[i].name;
    const add = t => { g.log.push(t); g.log = g.log.slice(-40); };

    if (m.type === "again" && g.winner !== null) this.deal(g);
    else if (g.winner !== null) return;
    else if (m.type === "skip" && !g.started && !g.readyPlayers[i]) {
      const unavailable = new Set([g.players[i].card, g.players[1 - i].card]);
      const choices = CARDS.map((_, card) => card).filter(card => !unavailable.has(card));
      if (!choices.length) return;
      g.players[i].card = choices[rand(choices.length)];
    } else if (m.type === "start" && !g.started && !g.readyPlayers[i]) {
      g.readyPlayers[i] = true;
      if (g.readyPlayers.every(Boolean)) {
        g.started = true;
      }
    } else if (m.type === "ask" && g.started && g.turn === i && g.pending === null) {
      const t = String(m.text || "").trim().slice(0, 120);
      if (!t) return;
      g.pending = { type: "ask", text: t, player: i };
      add(`${name}: ${t}`);
    } else if (m.type === "answer" && g.started && g.pending?.type === "ask" && g.pending.player !== i) {
      add(`${name}: ${m.yes ? "نعم" : "لا"}`);
      g.pending = null;
      g.turn = i;
    } else if (m.type === "guess" && g.started && g.turn === i && g.pending === null) {
      const text = String(m.text || "").trim().slice(0, 120);
      if (!text) return;
      g.pending = { type: "guess", text, player: i };
      add(`${name} خمّن: ${text}`);
    } else if (m.type === "resolveGuess" && g.started && g.pending?.type === "guess" && g.pending.player !== i) {
      if (typeof m.correct !== "boolean") return;
      const guesser = g.pending.player;
      g.pending = null;
      if (m.correct) {
        g.winner = guesser;
        g.players[guesser].score++;
        add(`${g.players[guesser].name} عرفها: ${CARDS[g.players[i].card][0]}`);
      } else {
        add(`${name} قال إن التخمين غير صحيح`);
        g.turn = i;
      }
    } else return;
    await this.save(g);
  }

  async webSocketClose(ws) { try { ws.close(); } catch {} }
}
