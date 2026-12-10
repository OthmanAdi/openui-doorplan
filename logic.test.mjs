import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import { routes, usableRoute } from "./logic.js";
test("match each saved model route to party needs", () => {
  for (const [id, n, distance] of [
    ["short", 1, 35],
    ["together", 2, 95],
  ]) {
    const capture = JSON.parse(
      fs.readFileSync(new URL("./captures/" + id + ".json", import.meta.url)),
    );
    const key = usableRoute(n);
    assert.equal(routes[key].metres, distance);
    assert.ok(routes[key].companions >= n);
    assert.match(capture.response, new RegExp('RouteCard\\("' + key + '"'));
    assert.ok(capture.generatedAt);
  }
  assert.equal(usableRoute(3), undefined);
});
