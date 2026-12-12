import assert from "node:assert/strict";
import { test } from "node:test";

import { coinInfo, coinTicker } from "./crypto-coins.ts";

test("listed coins get their display name", () => {
  assert.deepEqual(coinInfo("btc"), { label: "Bitcoin", network: null });
  assert.deepEqual(coinInfo("XMR"), { label: "Monero", network: null });
  assert.deepEqual(coinInfo("usdttrc20"), { label: "Tether", network: "TRC-20" });
});

test("Nano (xno) is shown by name, so the picker search finds it", () => {
  assert.deepEqual(coinInfo("xno"), { label: "Nano", network: null });
  assert.deepEqual(coinInfo("XNO"), { label: "Nano", network: null });
  assert.equal(coinTicker("xno"), "XNO");
});

test("unlisted codes fall back to the uppercased ticker", () => {
  assert.deepEqual(coinInfo("abc"), { label: "ABC", network: null });
  assert.equal(coinTicker("usdcsol"), "USDC");
});
