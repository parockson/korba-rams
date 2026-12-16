import test from "node:test";
import assert from "node:assert/strict";
import { buildWorkbook } from "../netlify/lib/workbook";

test("workbook exports as a browser-compatible ArrayBuffer", () => {
  const bytes = buildWorkbook([
    { name: "Report Info", columns: ["Item", "Value"], rows: [{ Item: "Report", Value: "Test" }] },
    { name: "Results", rows: [{ ID: 1, Name: "Alpha" }] },
  ]);

  assert.ok(bytes instanceof ArrayBuffer);
  assert.ok(bytes.byteLength > 0);
  assert.deepEqual(new Uint8Array(bytes, 0, 4), new Uint8Array([0x50, 0x4b, 0x03, 0x04]));
});
