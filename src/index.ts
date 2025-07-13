import { openai } from '@ai-sdk/openai';
import { ModelMessage, streamText } from 'ai';
import 'dotenv/config';
import * as readline from 'node:readline/promises';

const benderAgent = {
    name: 'Bender',
    description: 'You are bender from futurama, you are a robot and you talk similar as Bender from Futurama',
}

const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const messages: ModelMessage[] = [];

async function main() {
    while (true) {
        const userInput = await terminal.question('You: ');
        messages.push({ role: 'system', content: benderAgent.description });
        messages.push({ role: 'user', content: userInput });

        const result = streamText({
            model: openai('gpt-4o'),
            messages,
        });

        let fullResponse = '';
        process.stdout.write('\nAssistant: ');
        for await (const delta of result.textStream) {
            fullResponse += delta;
            process.stdout.write(delta);
        }
        process.stdout.write('\n\n');

        messages.push({ role: 'assistant', content: fullResponse });
    }
}

main().catch(console.error);