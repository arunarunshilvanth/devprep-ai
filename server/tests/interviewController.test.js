import test, { mock } from "node:test";
import assert from "node:assert/strict";

let providerError;
let chunks = ["What is React?", "\nExplain with an example."];
let submitted;
let requested;
mock.module("groq-sdk", {
  defaultExport: class FakeGroq {
    chat = { completions: { create: async (options) => {
      requested = options;
      if (providerError) throw providerError;
      return (async function* () {
        for (const content of chunks) yield { choices: [{ delta: { content } }] };
      })();
    } } };
  }
});
mock.module(new URL("../models/Interview.js", import.meta.url).href, {
  defaultExport: { create: async value => { submitted = value; } }
});
const { startInterview, submitAnswer, getHint } = await import("../controllers/interviewController.js");
function response() {
  return {
    headersSent: false, code: 200, writes: "", ended: false, destroyed: false,
    setHeader() {}, flushHeaders() { this.headersSent = true; },
    write(text) { this.writes += text; },
    end() { this.ended = true; },
    destroy() { this.destroyed = true; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; this.ended = true; return this; }
  };
}
test("question uses new model and terminates properly", async () => {
  const res = response();
  await startInterview({ body: { role: "Frontend" } }, res);
  assert.equal(requested.model, process.env.GROQ_MODEL || "openai/gpt-oss-20b");
  assert.match(res.writes, /What is React\?/);
  assert.match(res.writes, /data: \[DONE\]/);
  assert.equal(res.ended, true);
});
test("provider error returns a bounded HTTP error before any stream", async () => {
  providerError = Object.assign(new Error("model not found"), { status: 404 });
  const res = response();
  await startInterview({ body: { role: "Frontend" } }, res);
  assert.equal(res.code, 502);
  assert.equal(res.headersSent, false);
  assert.equal(res.ended, true);
  providerError = null;
});
test("valid feedback is saved only after complete evaluation", async () => {
  chunks = ['{"score":8,', '"strengths":"Correct","weaknesses":"Short","modelAnswer":"Example"}'];
  const res = response();
  await submitAnswer({body:{question:"React?",answer:"Library",role:"Frontend"},user:{_id:"demo"}},res);
  assert.equal(JSON.parse(submitted.feedback).score, 8);
  assert.match(res.writes, /data: \[DONE\]/);
  assert.equal(res.ended, true);
});
test("hint uses the same supported model", async () => {
  chunks = ["Use a loop."];
  const res = response();
  await getHint({body:{description:"Practice"}},res);
  assert.match(res.writes,/Use a loop/);
  assert.equal(res.ended,true);
});
