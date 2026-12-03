import { test } from "node:test";
import assert from "node:assert/strict";

test("the eval broke this stage on purpose", () => assert.equal(1, 2));
