import test from "node:test";
import assert from "node:assert/strict";
import { isAuthEnabled } from "../lib/auth-mode.ts";

test("sign-in is off unless AUTH_ENABLED is true", () => {
  assert.equal(isAuthEnabled({}), false);
  assert.equal(isAuthEnabled({ AUTH_ENABLED: "" }), false);
  assert.equal(isAuthEnabled({ AUTH_ENABLED: "false" }), false);
  assert.equal(isAuthEnabled({ AUTH_ENABLED: "1" }), false);
  assert.equal(isAuthEnabled({ AUTH_ENABLED: "true" }), true);
  assert.equal(isAuthEnabled({ AUTH_ENABLED: " TRUE " }), true);
});
