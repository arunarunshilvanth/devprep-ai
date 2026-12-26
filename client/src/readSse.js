// Network chunks can split UTF-8 characters or SSE messages.
export async function readSse(response, onText = () => {}) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "AI request failed. Please try again.");
  }
  if (!response.body) throw new Error("No AI response received.");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let full = "";
  let complete = false;

  function consume() {
    let separator;
    while ((separator = buffer.indexOf("\n\n")) !== -1) {
      const event = buffer.slice(0, separator);
      buffer = buffer.slice(separator + 2);
      const data = event.split("\n")
        .filter(line => line.startsWith("data:"))
        .map(line => line.slice(5).replace(/^ /, ""))
        .join("\n");
      if (data === "[DONE]") {
        complete = true;
        return;
      }
      if (data) {
        full += data;
        onText(data);
      }
    }
  }

  try {
    while (!complete) {
      const { done, value } = await reader.read();
      if (done) {
        buffer += decoder.decode();
        consume();
        break;
      }
      buffer += decoder.decode(value, { stream: true });
      consume();
    }
    if (!complete || !full.trim()) throw new Error("AI response interrupted. Please try again.");
    return full;
  } finally {
    if (complete) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
