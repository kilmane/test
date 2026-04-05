import { openai } from "../lib/openai";

async function runExample() {
  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: "Write a one sentence description of KForge."
  });

  console.log(response.output[0].content[0].text);
}

runExample();
