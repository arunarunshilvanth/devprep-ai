import test from "node:test";
import assert from "node:assert/strict";
import { readSse } from "../src/readSse.js";

const stream = text => new Response(new ReadableStream({
  start(controller) {
    const bytes = new TextEncoder().encode(text);
    for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
    controller.close();
  }
}));

test("reassembles events, whitespace and UTF-8 across fragmented network chunks", async () => {
  const chunks = [];
  const result = await readSse(stream("data: Explain React 🧠\n\ndata: \ndata:  hooks?\n\ndata: [DONE]\n\n"), text => chunks.push(text));
  assert.equal(result, "Explain React 🧠\n hooks?");
  assert.equal(chunks.join(""), result);
});
test("rejects an interrupted stream", async () => {
  await assert.rejects(readSse(stream("data: incomplete\n\n")), /interrupted/);
});
test("reports API error instead of interpreting it as a question", async () => {
  await assert.rejects(readSse(new Response(JSON.stringify({message:"Unavailable"}),{status:502})), /Unavailable/);
});
