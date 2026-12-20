const ChatGoogle = require("@langchain/google");

const model = new ChatGoogle({
  model: "gemini-4-hydrogen",
  apiKey: "your-api-key",
});
