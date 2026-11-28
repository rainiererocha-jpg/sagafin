// node --test scripts/trading-agent/janelas.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { slotPorMinuto } from "./janelas.mjs";

const m = (h, mi) => h * 60 + mi;

test("janelas normais seguem iguais", () => {
  assert.equal(slotPorMinuto(m(9, 20)), "pre_open");
  assert.equal(slotPorMinuto(m(11, 20)), "mid_morning");
  assert.equal(slotPorMinuto(m(14, 20)), "mid_afternoon");
  assert.equal(slotPorMinuto(m(16, 20)), "post_close");
});

test("run atrasado do GitHub (17:02 a 20:41 ET) ainda cai no pós-fechamento", () => {
  for (const [h, mi] of [[17, 2], [17, 43], [18, 29], [20, 41]]) assert.equal(slotPorMinuto(m(h, mi)), "post_close", `${h}:${mi}`);
});

test("fora do pregão continua sem slot", () => {
  assert.equal(slotPorMinuto(m(3, 0)), null);
  assert.equal(slotPorMinuto(m(12, 30)), null);
  assert.equal(slotPorMinuto(m(16, 0)), null);
});
