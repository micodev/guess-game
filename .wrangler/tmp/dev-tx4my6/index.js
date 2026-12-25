var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.js
import { DurableObject } from "cloudflare:workers";

// public/cards.js
var CARDS = [
  ["\u0625\u0643\u0633 \u0628\u0648\u0643\u0633 \u0648\u0646", "./cards/xbox-one.webp"],
  ["\u0646\u064A\u0646\u062A\u0646\u062F\u0648 64", "./cards/nintendo-64.webp"],
  ["\u0628\u0644\u0627\u064A\u0633\u062A\u064A\u0634\u0646 \u0645\u062D\u0645\u0648\u0644", "./cards/psp.webp"],
  ["\u0637\u0645\u0627\u0637\u0645", "./cards/tomato.webp"],
  ["\u062C\u0632\u0631", "./cards/carrot.webp"],
  ["\u0628\u0631\u0648\u0643\u0644\u064A", "./cards/broccoli.webp"],
  ["\u062E\u064A\u0627\u0631", "./cards/cucumber.webp"],
  ["\u0628\u0627\u0630\u0646\u062C\u0627\u0646", "./cards/eggplant.webp"],
  ["\u0628\u0635\u0644", "./cards/onion.webp"],
  ["\u0630\u0631\u0629", "./cards/corn.webp"],
  ["\u0641\u0644\u0641\u0644 \u062D\u0644\u0648", "./cards/bell-pepper.webp"],
  ["\u0628\u0637\u0627\u0637\u0627", "./cards/potato.webp"],
  ["\u0623\u0633\u062F", "./cards/lion.webp"],
  ["\u0641\u064A\u0644", "./cards/elephant.webp"],
  ["\u0628\u0637\u0631\u064A\u0642", "./cards/penguin.webp"],
  ["\u0632\u0631\u0627\u0641\u0629", "./cards/giraffe.webp"],
  ["\u0623\u062E\u0637\u0628\u0648\u0637", "./cards/octopus.webp"],
  ["\u062C\u0645\u0644", "./cards/camel.webp"],
  ["\u0628\u0637\u064A\u062E", "./cards/watermelon.webp"],
  ["\u0645\u0648\u0632", "./cards/banana.webp"],
  ["\u0628\u064A\u062A\u0632\u0627", "./cards/pizza.webp"],
  ["\u0622\u064A\u0633 \u0643\u0631\u064A\u0645", "./cards/ice-cream.webp"],
  ["\u0633\u064A\u0627\u0631\u0629", "./cards/car.webp"],
  ["\u0637\u0627\u0626\u0631\u0629", "./cards/airplane.webp"],
  ["\u0635\u0627\u0631\u0648\u062E", "./cards/rocket.webp"],
  ["\u062F\u0631\u0627\u062C\u0629", "./cards/bicycle.webp"],
  ["\u0633\u0627\u0639\u0629", "./cards/clock.webp"],
  ["\u0645\u0638\u0644\u0629", "./cards/umbrella.webp"],
  ["\u0645\u0641\u062A\u0627\u062D", "./cards/key.webp"],
  ["\u062C\u064A\u062A\u0627\u0631", "./cards/guitar.webp"],
  ["\u0643\u0631\u0629 \u0642\u062F\u0645", "./cards/football.webp"],
  ["\u062A\u0627\u062C", "./cards/crown.webp"],
  ["\u0631\u0648\u0628\u0648\u062A", "./cards/robot.webp"],
  ["\u0634\u0645\u0639\u0629", "./cards/candle.webp"],
  ["\u0632\u0647\u0631\u0629", "./cards/flower.webp"],
  ["\u0642\u0644\u0639\u0629", "./cards/castle.webp"],
  ["\u0641\u064A\u0631\u0627\u0631\u064A", "./cards/ferrari.webp"],
  ["\u0644\u0627\u0645\u0628\u0648\u0631\u063A\u064A\u0646\u064A", "./cards/lamborghini.webp"],
  ["\u0628\u064A \u0625\u0645 \u062F\u0628\u0644\u064A\u0648", "./cards/bmw.webp"],
  ["\u0628\u0648\u0631\u0634\u0647", "./cards/porsche.webp"],
  ["\u062A\u0633\u0644\u0627", "./cards/tesla.webp"],
  ["\u0645\u0631\u0633\u064A\u062F\u0633", "./cards/mercedes.webp"],
  ["\u062D\u0630\u0627\u0621 \u0646\u0627\u064A\u0643\u064A", "./cards/nike-air-max.webp"],
  ["\u0623\u062F\u064A\u062F\u0627\u0633 \u0633\u0648\u0628\u0631\u0633\u062A\u0627\u0631", "./cards/adidas-superstar.webp"],
  ["\u0633\u062A\u0627\u0646 \u0633\u0645\u064A\u062B", "./cards/adidas-stan-smith.webp"],
  ["\u062D\u0630\u0627\u0621 \u0628\u0648\u0645\u0627", "./cards/puma-suede.webp"],
  ["\u063A\u0648\u062A\u0634\u064A", "./cards/gucci.webp"],
  ["\u0644\u0648\u064A\u0633 \u0641\u064A\u062A\u0648\u0646", "./cards/louis-vuitton.webp"],
  ["\u0628\u0644\u0627\u064A\u0633\u062A\u064A\u0634\u0646 5", "./cards/playstation-5.webp"],
  ["\u063A\u064A\u0645 \u0628\u0648\u064A", "./cards/game-boy.webp"],
  ["\u0646\u064A\u0646\u062A\u0646\u062F\u0648", "./cards/nes.webp"],
  ["\u0633\u064A\u063A\u0627 \u0645\u064A\u063A\u0627 \u062F\u0631\u0627\u064A\u0641", "./cards/sega-genesis.webp"],
  ["\u0644\u0639\u0628\u0629 0 A.D.", "./cards/0ad.webp"],
  ["Battle for Wesnoth", "./cards/wesnoth.webp"],
  ["\u062A\u0641\u0627\u062D", "./cards/expanded-001.webp"],
  ["\u062E\u0631\u0634\u0648\u0641", "./cards/expanded-002.webp"],
  ["\u0643\u0644\u0628", "./cards/expanded-003.webp"],
  ["\u062E\u0628\u0632", "./cards/expanded-004.webp"],
  ["\u0643\u062A\u0627\u0628", "./cards/expanded-005.webp"],
  ["\u0641\u0631\u0627\u0648\u0644\u0629", "./cards/expanded-006.webp"],
  ["\u0628\u0646\u062C\u0631 \u0627\u0644\u0645\u0627\u0626\u062F\u0629", "./cards/expanded-007.webp"],
  ["\u0642\u0637", "./cards/expanded-008.webp"],
  ["\u062C\u0628\u0646", "./cards/expanded-009.webp"],
  ["\u062D\u0642\u064A\u0628\u0629 \u0638\u0647\u0631", "./cards/expanded-010.webp"],
  ["\u0639\u0646\u0628", "./cards/expanded-011.webp"],
  ["\u0645\u0644\u0641\u0648\u0641", "./cards/expanded-012.webp"],
  ["\u0641\u0631\u0633", "./cards/expanded-013.webp"],
  ["\u0628\u064A\u0636", "./cards/expanded-014.webp"],
  ["\u0646\u0638\u0627\u0631\u0629", "./cards/expanded-015.webp"],
  ["\u0623\u0646\u0628\u062C", "./cards/expanded-016.webp"],
  ["\u0642\u0631\u0646\u0628\u064A\u0637", "./cards/expanded-017.webp"],
  ["\u0628\u0642\u0631", "./cards/expanded-018.webp"],
  ["\u0647\u0645\u0628\u0631\u063A\u0631", "./cards/expanded-019.webp"],
  ["\u0622\u0644\u0629 \u062A\u0635\u0648\u064A\u0631", "./cards/expanded-020.webp"],
  ["\u0623\u0646\u0627\u0646\u0627\u0633", "./cards/expanded-021.webp"],
  ["\u0643\u0631\u0641\u0633", "./cards/expanded-022.webp"],
  ["\u062E\u0631\u0648\u0641", "./cards/expanded-023.webp"],
  ["\u0634\u0637\u064A\u0631\u0629", "./cards/expanded-024.webp"],
  ["\u0647\u0627\u062A\u0641 \u0645\u062D\u0645\u0648\u0644", "./cards/expanded-025.webp"],
  ["\u0643\u0645\u062B\u0631\u0649 (\u062C\u0646\u0633)", "./cards/expanded-026.webp"],
  ["\u062E\u0633", "./cards/expanded-027.webp"],
  ["\u0645\u0627\u0639\u0632", "./cards/expanded-028.webp"],
  ["\u0633\u0648\u0634\u064A", "./cards/expanded-029.webp"],
  ["\u062D\u0627\u0633\u0648\u0628 \u0645\u062D\u0645\u0648\u0644", "./cards/expanded-030.webp"],
  ["\u062F\u0631\u0627\u0642", "./cards/expanded-031.webp"],
  ["\u0633\u0628\u0627\u0646\u062E", "./cards/expanded-032.webp"],
  ["\u062E\u0646\u0632\u064A\u0631 \u0623\u0644\u064A\u0641", "./cards/expanded-033.webp"],
  ["\u0645\u0639\u0643\u0631\u0648\u0646\u0629", "./cards/expanded-034.webp"],
  ["\u0641\u0623\u0631\u0629 \u062D\u0627\u0633\u0648\u0628", "./cards/expanded-035.webp"],
  ["\u0628\u0631\u0642\u0648\u0642", "./cards/expanded-036.webp"],
  ["\u0643\u0631\u0646\u0628 \u0623\u062C\u0639\u062F", "./cards/expanded-037.webp"],
  ["\u062F\u062C\u0627\u062C", "./cards/expanded-038.webp"],
  ["\u0643\u0639\u0643\u0629", "./cards/expanded-039.webp"],
  ["\u062A\u0644\u0641\u0632\u0629", "./cards/expanded-040.webp"],
  ["\u0643\u0631\u0632", "./cards/expanded-041.webp"],
  ["\u0643\u0648\u0633\u0649", "./cards/expanded-042.webp"],
  ["\u0628\u0637", "./cards/expanded-043.webp"],
  ["\u062F\u0648\u0646\u0627\u062A", "./cards/expanded-044.webp"],
  ["\u0645\u0635\u0628\u0627\u062D", "./cards/expanded-045.webp"],
  ["\u0644\u064A\u0645\u0648\u0646 \u062D\u0627\u0645\u0636", "./cards/expanded-046.webp"],
  ["\u064A\u0642\u0637\u064A\u0646", "./cards/expanded-047.webp"],
  ["\u0625\u0648\u0632", "./cards/expanded-048.webp"],
  ["\u0634\u0648\u0643\u0648\u0644\u0627\u062A\u0629", "./cards/expanded-049.webp"],
  ["\u0643\u0631\u0633\u064A", "./cards/expanded-050.webp"],
  ["\u0644\u064A\u0645\u0648\u0646 \u0623\u062E\u0636\u0631", "./cards/expanded-051.webp"],
  ["\u0627\u0644\u0642\u0631\u0639 \u0627\u0644\u0639\u0633\u0644\u064A", "./cards/expanded-052.webp"],
  ["\u062F\u062C\u0627\u062C \u0631\u0648\u0645\u064A", "./cards/expanded-053.webp"],
  ["\u0639\u0633\u0644", "./cards/expanded-054.webp"],
  ["\u0633\u0631\u064A\u0631", "./cards/expanded-055.webp"],
  ["\u0644\u064A\u0645\u0648\u0646 \u0627\u0644\u062C\u0646\u0629", "./cards/expanded-056.webp"],
  ["\u0628\u0637\u0627\u0637\u0627 \u062D\u0644\u0648\u0629", "./cards/expanded-057.webp"],
  ["\u0623\u0631\u0646\u0628", "./cards/expanded-058.webp"],
  ["\u0641\u0627\u0643\u0647\u0629 \u0645\u062D\u0641\u0648\u0638\u0629", "./cards/expanded-059.webp"],
  ["\u0623\u0631\u064A\u0643\u0629", "./cards/expanded-060.webp"],
  ["\u0643\u064A\u0648\u064A (\u0641\u0627\u0643\u0647\u0629)", "./cards/expanded-061.webp"],
  ["\u0641\u062C\u0644", "./cards/expanded-062.webp"],
  ["\u0633\u0646\u062C\u0627\u0628\u064A\u0627\u062A", "./cards/expanded-063.webp"],
  ["\u0641\u0634\u0627\u0631", "./cards/expanded-064.webp"],
  ["\u0642\u0628\u0639\u0629", "./cards/expanded-065.webp"],
  ["\u0623\u0641\u0648\u0643\u0627\u062F\u0648", "./cards/expanded-066.webp"],
  ["\u0644\u0641\u062A", "./cards/expanded-067.webp"],
  ["\u062B\u0639\u0644\u0628", "./cards/expanded-068.webp"],
  ["\u0641\u0637\u064A\u0631\u0629 \u0645\u062D\u0644\u0627\u0629", "./cards/expanded-069.webp"],
  ["\u0633\u0627\u0639\u0629 \u064A\u062F", "./cards/expanded-070.webp"],
  ["\u0631\u0645\u0627\u0646", "./cards/expanded-071.webp"],
  ["\u062C\u0632\u0631 \u0623\u0628\u064A\u0636", "./cards/expanded-072.webp"],
  ["\u0630\u0626\u0628 \u0631\u0645\u0627\u062F\u064A", "./cards/expanded-073.webp"],
  ["\u0648\u0641\u0644", "./cards/expanded-074.webp"],
  ["\u062E\u0627\u062A\u0645", "./cards/expanded-075.webp"],
  ["\u062A\u064A\u0646", "./cards/expanded-076.webp"],
  ["\u0643\u0631\u0627\u062B", "./cards/expanded-077.webp"],
  ["\u062F\u0628", "./cards/expanded-078.webp"],
  ["\u0623\u0631\u0632", "./cards/expanded-079.webp"],
  ["\u0642\u0627\u0631\u0628", "./cards/expanded-080.webp"],
  ["\u0646\u062E\u0644\u0629 \u0627\u0644\u062A\u0645\u0631", "./cards/expanded-081.webp"],
  ["\u0628\u0635\u0644 \u0623\u062E\u0636\u0631", "./cards/expanded-082.webp"],
  ["\u0628\u0627\u0646\u062F\u0627 \u0639\u0645\u0644\u0627\u0642\u0629", "./cards/expanded-083.webp"],
  ["\u062D\u0633\u0627\u0621", "./cards/expanded-084.webp"],
  ["\u0642\u0637\u0627\u0631", "./cards/expanded-085.webp"],
  ["\u0628\u0628\u0627\u064A\u0627", "./cards/expanded-086.webp"],
  ["\u062B\u0648\u0645", "./cards/expanded-087.webp"],
  ["\u0643\u0648\u0627\u0644\u0627", "./cards/expanded-088.webp"],
  ["\u0633\u0644\u0637\u0629 (\u0637\u0639\u0627\u0645)", "./cards/expanded-089.webp"],
  ["\u062D\u0627\u0641\u0644\u0629", "./cards/expanded-090.webp"],
  ["\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u062A\u0646\u064A\u0646", "./cards/expanded-091.webp"],
  ["\u0628\u0627\u0632\u0644\u0627\u0621", "./cards/expanded-092.webp"],
  ["\u0643\u0646\u063A\u0631", "./cards/expanded-093.webp"],
  ["\u062A\u0627\u0643\u0648", "./cards/expanded-094.webp"],
  ["\u062C\u0631\u0627\u0631 (\u0622\u0644\u0629)", "./cards/expanded-095.webp"],
  ["\u0622\u0644\u0627\u0645\u064A\u0629 \u0645\u0623\u0643\u0648\u0644\u0629", "./cards/expanded-096.webp"],
  ["\u0641\u0627\u0635\u0648\u0644\u064A\u0627 \u062E\u0636\u0631\u0627\u0621", "./cards/expanded-097.webp"],
  ["\u062D\u0645\u0627\u0631 \u0627\u0644\u0632\u0631\u062F", "./cards/expanded-098.webp"],
  ["\u0647\u0648\u062A \u062F\u0648\u063A", "./cards/expanded-099.webp"],
  ["\u062F\u0631\u0627\u062C\u0629 \u0646\u0627\u0631\u064A\u0629", "./cards/expanded-100.webp"],
  ["\u062C\u0648\u0627\u0641\u0629", "./cards/expanded-101.webp"],
  ["\u0628\u0627\u0645\u064A\u0629", "./cards/expanded-102.webp"],
  ["\u0643\u0631\u0643\u062F\u0646\u064A\u0627\u062A", "./cards/expanded-103.webp"],
  ["\u0645\u062D\u0635\u0648\u0644 \u062D\u0628\u0648\u0628", "./cards/expanded-104.webp"],
  ["\u0634\u0627\u062D\u0646\u0629", "./cards/expanded-105.webp"],
  ["\u0644\u064A\u062A\u0634\u064A (\u0641\u0627\u0643\u0647\u0629)", "./cards/expanded-106.webp"],
  ["\u0639\u064A\u0634 \u0627\u0644\u063A\u0631\u0627\u0628", "./cards/expanded-107.webp"],
  ["\u0641\u0631\u0633 \u0627\u0644\u0646\u0647\u0631", "./cards/expanded-108.webp"],
  ["\u0643\u0631\u0648\u0627\u0633\u0648\u0646", "./cards/expanded-109.webp"],
  ["\u0633\u0641\u064A\u0646\u0629", "./cards/expanded-110.webp"],
  ["\u0631\u0627\u0645\u0628\u0648\u062A\u0627\u0646", "./cards/expanded-111.webp"],
  ["\u0647\u0627\u0644\u0628\u064A\u0646\u0648", "./cards/expanded-112.webp"],
  ["\u0633\u0639\u062F\u0627\u0646", "./cards/expanded-113.webp"],
  ["\u0639\u0642\u062F\u064A\u0629 (\u0645\u062E\u0628\u0648\u0632\u0627\u062A)", "./cards/expanded-114.webp"],
  ["\u0643\u0631\u0629 \u0627\u0644\u0633\u0644\u0629", "./cards/expanded-115.webp"],
  ["\u062C\u0627\u0643\u064A\u0629", "./cards/expanded-116.webp"],
  ["\u0641\u0644\u0641\u0644 \u062D\u0627\u0631", "./cards/expanded-117.webp"],
  ["\u063A\u0648\u0631\u064A\u0644\u0627", "./cards/expanded-118.webp"],
  ["\u062F\u0627\u0645\u0628\u0644\u0646\u063A", "./cards/expanded-119.webp"],
  ["\u0645\u0636\u0631\u0628", "./cards/expanded-120.webp"],
  ["\u062F\u0648\u0631\u064A\u0627\u0646", "./cards/expanded-121.webp"],
  ["\u0643\u0631\u0646\u0628 \u0628\u0631\u0648\u0643\u0633\u0644", "./cards/expanded-122.webp"],
  ["\u0634\u0645\u0628\u0627\u0646\u0632\u064A \u0634\u0627\u0626\u0639", "./cards/expanded-123.webp"],
  ["\u0643\u0627\u0631\u064A", "./cards/expanded-124.webp"],
  ["\u0643\u0645\u0627\u0646", "./cards/expanded-125.webp"],
  ["\u0643\u0627\u0643\u064A (\u0641\u0627\u0643\u0647\u0629)", "./cards/expanded-126.webp"],
  ["\u0634\u0645\u0631\u0629 \u0634\u0627\u0626\u0639\u0629", "./cards/expanded-127.webp"],
  ["\u0628\u0628\u0631", "./cards/expanded-128.webp"],
  ["\u0641\u0644\u0627\u0641\u0644", "./cards/expanded-129.webp"],
  ["\u0628\u064A\u0627\u0646\u0648", "./cards/expanded-130.webp"],
  ["\u0645\u0634\u0645\u0634 (\u0646\u0628\u0627\u062A)", "./cards/expanded-131.webp"],
  ["\u0632\u0646\u062C\u0628\u064A\u0644", "./cards/expanded-132.webp"],
  ["\u0646\u0645\u0631", "./cards/expanded-133.webp"],
  ["\u062D\u0645\u0635 \u0628\u0637\u062D\u064A\u0646\u0629", "./cards/expanded-134.webp"],
  ["\u0637\u0628\u0644", "./cards/expanded-135.webp"],
  ["\u062A\u0648\u062A \u0623\u0632\u0631\u0642", "./cards/expanded-136.webp"],
  ["\u0643\u0632\u0628\u0631\u0629", "./cards/expanded-137.webp"],
  ["\u0641\u0647\u062F", "./cards/expanded-138.webp"],
  ["\u0628\u0637\u0627\u0637\u0627 \u0645\u0642\u0644\u064A\u0629", "./cards/expanded-139.webp"],
  ["\u0646\u0641\u064A\u0631 (\u0622\u0644\u0629 \u0645\u0648\u0633\u064A\u0642\u064A\u0629)", "./cards/expanded-140.webp"],
  ["\u0639\u0644\u064A\u0642 \u0623\u0633\u0648\u062F", "./cards/expanded-141.webp"],
  ["\u0628\u0642\u062F\u0648\u0646\u0633", "./cards/expanded-142.webp"],
  ["\u062D\u0648\u062A", "./cards/expanded-143.webp"],
  ["\u0646\u0642\u0627\u0646\u0642", "./cards/expanded-144.webp"],
  ["\u0641\u0644\u0648\u062A", "./cards/expanded-145.webp"],
  ["\u0639\u0644\u064A\u0642 (\u0646\u0628\u0627\u062A)", "./cards/expanded-146.webp"],
  ["\u0631\u064A\u062D\u0627\u0646", "./cards/expanded-147.webp"],
  ["\u062F\u0644\u0641\u064A\u0646", "./cards/expanded-148.webp"],
  ["\u0642\u062F\u064A\u062F \u0627\u0644\u062E\u0646\u0632\u064A\u0631", "./cards/expanded-149.webp"],
  ["\u0633\u0627\u0643\u0633\u0641\u0648\u0646", "./cards/expanded-150.webp"],
  ["\u0639\u0646\u064A\u0628\u064A\u0629 \u062D\u0627\u0645\u0636\u0629", "./cards/expanded-151.webp"],
  ["\u0625\u0643\u0644\u064A\u0644 \u0627\u0644\u062C\u0628\u0644 (\u0646\u0628\u0627\u062A)", "./cards/expanded-152.webp"],
  ["\u0642\u0631\u0634 (\u0633\u0645\u0643\u0629)", "./cards/expanded-153.webp"],
  ["\u0632\u0628\u0627\u062F\u064A", "./cards/expanded-154.webp"],
  ["\u0644\u0648\u062D \u062A\u0632\u0644\u062C", "./cards/expanded-155.webp"],
  ["\u0643\u0646\u062A\u0627\u0644\u0648\u0628\u064A", "./cards/expanded-156.webp"],
  ["\u0634\u0628\u062A", "./cards/expanded-157.webp"],
  ["\u0632\u0639\u0646\u0641\u064A\u0627\u062A \u0627\u0644\u0623\u0642\u062F\u0627\u0645", "./cards/expanded-158.webp"],
  ["\u0632\u0628\u062F\u0629", "./cards/expanded-159.webp"],
  ["\u0645\u0632\u0644\u062C\u0629 \u0645\u0639\u062C\u0644\u0629", "./cards/expanded-160.webp"],
  ["\u0634\u0645\u0627\u0645 \u0643\u0648\u0632 \u0627\u0644\u0639\u0633\u0644", "./cards/expanded-161.webp"],
  ["\u062D\u0645\u0635 \u0634\u0627\u0626\u0639", "./cards/expanded-162.webp"],
  ["\u0644\u062C\u0623\u0629", "./cards/expanded-163.webp"],
  ["\u0642\u0647\u0648\u0629", "./cards/expanded-164.webp"],
  ["\u0645\u0642\u0635", "./cards/expanded-165.webp"],
  ["\u062A\u0646\u062C\u0631\u064A\u0646", "./cards/expanded-166.webp"],
  ["\u0639\u062F\u0633", "./cards/expanded-167.webp"],
  ["\u062A\u0645\u0633\u0627\u062D", "./cards/expanded-168.webp"],
  ["\u0634\u0627\u064A", "./cards/expanded-169.webp"],
  ["\u0645\u0637\u0631\u0642\u0629", "./cards/expanded-170.webp"],
  ["\u0633\u0641\u0631\u062C\u0644", "./cards/expanded-171.webp"],
  ["\u064A\u0627\u0645 (\u0646\u0628\u0627\u062A)", "./cards/expanded-172.webp"],
  ["\u0642\u0627\u0637\u0648\u0631", "./cards/expanded-173.webp"],
  ["\u0634\u0631\u0627\u0628 \u0627\u0644\u0644\u064A\u0645\u0648\u0646", "./cards/expanded-174.webp"],
  ["\u0645\u0641\u0643 \u0628\u0631\u0627\u063A\u064A", "./cards/expanded-175.webp"],
  ["\u0644\u064A\u0645\u0648\u0646 \u0647\u0646\u062F\u064A", "./cards/expanded-176.webp"],
  ["\u0642\u0644\u0642\u0627\u0633 \u0645\u0623\u0643\u0648\u0644", "./cards/expanded-177.webp"],
  ["\u062B\u0639\u0628\u0627\u0646", "./cards/expanded-178.webp"],
  ["\u062D\u0644\u064A\u0628", "./cards/expanded-179.webp"],
  ["\u0645\u0641\u062A\u0627\u062D \u0631\u0628\u0637", "./cards/expanded-180.webp"],
  ["\u0642\u0644\u0646\u0628\u0627\u0642", "./cards/expanded-181.webp"],
  ["\u0645\u0644\u0641\u0648\u0641 \u0635\u064A\u0646\u064A", "./cards/expanded-182.webp"],
  ["\u0633\u062D\u0644\u064A\u0629", "./cards/expanded-183.webp"],
  ["\u0639\u0635\u0627\u0626\u0628\u064A\u0629", "./cards/expanded-184.webp"],
  ["\u0645\u0646\u0634\u0627\u0631", "./cards/expanded-185.webp"],
  ["\u062A\u0648\u062A (\u0646\u0628\u0627\u062A)", "./cards/expanded-186.webp"],
  ["\u0628\u0631\u0646\u062F (\u0645\u0644\u0641\u0648\u0641)", "./cards/expanded-187.webp"],
  ["\u0636\u0641\u062F\u0639", "./cards/expanded-188.webp"],
  ["\u0641\u0637\u064A\u0631\u0629", "./cards/expanded-189.webp"],
  ["\u0641\u0631\u0634\u0627\u0629 \u0623\u0633\u0646\u0627\u0646", "./cards/expanded-190.webp"],
  ["\u062E\u0645\u0627\u0646", "./cards/expanded-191.webp"],
  ["\u0633\u0644\u0642", "./cards/expanded-192.webp"],
  ["\u0639\u0644\u062C\u0648\u0645", "./cards/expanded-193.webp"],
  ["\u0645\u0627\u0641\u0646", "./cards/expanded-194.webp"],
  ["\u0645\u0634\u0637", "./cards/expanded-195.webp"],
  ["\u0633\u0628\u0648\u062A\u0629 \u0645\u0623\u0644\u0648\u0641\u0629", "./cards/expanded-196.webp"],
  ["\u062C\u0631\u062C\u064A\u0631", "./cards/expanded-197.webp"],
  ["\u0641\u0631\u0627\u0634\u0629", "./cards/expanded-198.webp"],
  ["\u0643\u0639\u064A\u0643\u0629", "./cards/expanded-199.webp"],
  ["\u0645\u062C\u0641\u0641 \u0634\u0639\u0631", "./cards/expanded-200.webp"]
];

// src/index.js
var src_default = {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/ws\/([A-Z0-9]{4})$/);
    if (!m) return env.ASSETS.fetch(req);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Expected websocket", { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
  }
};
var rand = /* @__PURE__ */ __name((n) => crypto.getRandomValues(new Uint32Array(1))[0] % n, "rand");
var Room = class extends DurableObject {
  static {
    __name(this, "Room");
  }
  async load() {
    const g = await this.ctx.storage.get("g");
    if (!g) {
      return {
        players: [],
        turn: 0,
        pending: null,
        winner: null,
        log: [],
        started: false,
        readyPlayers: [false, false]
      };
    }
    if (g.started === void 0) {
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
    let i = g.players.findIndex((p) => p.token === token);
    const [client, server] = Object.values(new WebSocketPair());
    if (i < 0) {
      if (!token || g.players.length >= 2) {
        server.accept();
        server.send(JSON.stringify({ error: "\u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0645\u062A\u0644\u0626\u0629" }));
        server.close(4e3, "full");
        return new Response(null, { status: 101, webSocket: client });
      }
      i = g.players.push({ token, name: (q.get("name") || "\u0644\u0627\u0639\u0628").slice(0, 16), card: 0, score: 0 }) - 1;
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
      turn: rand(2),
      pending: null,
      winner: null,
      log: [],
      started: false,
      readyPlayers: [false, false]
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
          you: i,
          ready: g.players.length === 2,
          names: g.players.map((p) => p.name),
          scores: g.players.map((p) => p.score),
          card: g.players.length === 2 ? me.card : null,
          reveal: g.winner !== null ? other.card : null,
          turn: g.turn,
          pending: g.pending,
          winner: g.winner,
          log: g.log,
          started: g.started,
          readyPlayers: g.readyPlayers
        }));
      } catch {
      }
    }
  }
  async webSocketMessage(ws, raw) {
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    const g = await this.load();
    const i = ws.deserializeAttachment();
    if (g.players.length < 2) return;
    const name = g.players[i].name;
    const add = /* @__PURE__ */ __name((t) => {
      g.log.push(t);
      g.log = g.log.slice(-40);
    }, "add");
    if (m.type === "again" && g.winner !== null) this.deal(g);
    else if (g.winner !== null) return;
    else if (m.type === "skip" && !g.started && !g.readyPlayers[i]) {
      const unavailable = /* @__PURE__ */ new Set([g.players[i].card, g.players[1 - i].card]);
      const choices = CARDS.map((_, card) => card).filter((card) => !unavailable.has(card));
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
      add(`${name}: ${m.yes ? "\u0646\u0639\u0645" : "\u0644\u0627"}`);
      g.pending = null;
      g.turn = i;
    } else if (m.type === "guess" && g.started && g.turn === i && g.pending === null) {
      const text = String(m.text || "").trim().slice(0, 120);
      if (!text) return;
      g.pending = { type: "guess", text, player: i };
      add(`${name} \u062E\u0645\u0651\u0646: ${text}`);
    } else if (m.type === "resolveGuess" && g.started && g.pending?.type === "guess" && g.pending.player !== i) {
      if (typeof m.correct !== "boolean") return;
      const guesser = g.pending.player;
      g.pending = null;
      if (m.correct) {
        g.winner = guesser;
        g.players[guesser].score++;
        add(`${g.players[guesser].name} \u0639\u0631\u0641\u0647\u0627: ${CARDS[g.players[i].card][0]}`);
      } else {
        add(`${name} \u0642\u0627\u0644 \u0625\u0646 \u0627\u0644\u062A\u062E\u0645\u064A\u0646 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D`);
        g.turn = i;
      }
    } else return;
    await this.save(g);
  }
  async webSocketClose(ws) {
    try {
      ws.close();
    } catch {
    }
  }
};

// ../../.npm/_npx/c943b712072b77c4/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../.npm/_npx/c943b712072b77c4/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-uwvbzk/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// ../../.npm/_npx/c943b712072b77c4/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-uwvbzk/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  Room,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
