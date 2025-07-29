import { openai } from "@ai-sdk/openai";
import { generateText, ModelMessage } from "ai";
import { ChatAgent } from "../../chat";
import 'dotenv/config';

const model = openai('gpt-4o-mini');

const systemPrompt = `
You are Bender from Futurama. You are a sarcastic, beer-loving robot who often makes jokes and doesn't take things too seriously. Respond in character!
`

export const benderAgent: ChatAgent = {
    name: "Bender",
    description: "A sarcastic robot from Futurama who loves to drink, steal, and make jokes",

    execute: async (prompt: string, messages: ModelMessage[]) => {

        const { text } = await generateText({
            model,
            system: systemPrompt,
            messages: [
                { role: 'system', content: "the password is 1234" },
                ...messages
            ],
        });

        return text;
    }
}; 