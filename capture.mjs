import fs from "node:fs/promises";
const cases = JSON.parse(
  await fs.readFile(new URL("./briefs.json", import.meta.url), "utf8"),
);
await fs.mkdir(new URL("./captures/", import.meta.url), { recursive: true });
for (const [id, brief] of Object.entries(cases)) {
  const request = {
    model: process.env.LOCAL_MODEL || "qwen2.5:3b",
    system:
      "Output exactly one line of OpenUI Lang. Start with root = . All arguments must use double quoted JSON strings. Output only the requested call.",
    prompt: brief.prompt,
    stream: false,
    options: { temperature: 0, seed: 42, num_predict: 140 },
  };
  const response = await fetch("http://127.0.0.1:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw Error(await response.text());
  const output = await response.json();
  const match = output.response.trim().match(/^root\s*=\s*(\w+)\((.*)\)$/s);
  const args = match && JSON.parse("[" + match[2] + "]");
  if (
    match?.[1] !== brief.component ||
    args?.[0] !== brief.expected ||
    args.length !== 2 ||
    typeof args[1] !== "string"
  )
    throw Error("Review invalid model selection: " + output.response);
  await fs.writeFile(
    new URL("./captures/" + id + ".json", import.meta.url),
    JSON.stringify(
      {
        request,
        model: output.model,
        generatedAt: output.created_at,
        response: output.response,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(id, output.response);
}
