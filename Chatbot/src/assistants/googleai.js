import { GoogleGenAI } from "@google/genai";

const googleai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOGGLE_AI_API_KEY,
});

export class Assistant {
  constructor(model = "gemini-2.5-flash") {
    this.chat = googleai.chats.create({
      model,
      history: [],
    });
  }

  async send(content) {
    try {
      const result = await this.chat.sendMessage({ message: content });
      return result.text;
    } catch (error) {
      console.error("Gemini error:", error);
      throw new Error("Assistant failed to respond.");
    }
  }

  async *chatStream(content) {
    try {
      const result = await this.chat.sendMessageStream(content);

      for await (const chunk of result) yield chunk.text;
    } catch (error) {
      console.error("Gemini error:", error);
      throw new Error("Assistant failed to respond.");
    }
  }
}
