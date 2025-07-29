import { ModelMessage } from 'ai';
import * as readline from 'node:readline/promises';
import { ChatAgent } from './types';

export class InteractiveChat {
    private agent: ChatAgent;
    private terminal: readline.Interface;
    private messages: ModelMessage[] = [];

    constructor(agent: ChatAgent) {
        this.agent = agent;
        this.terminal = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });
    }

    async start(): Promise<void> {
        console.log(`🤖 Chatting with ${this.agent.name}`);
        console.log(`📝 ${this.agent.description}\n`);

        while (true) {
            const userInput = await this.terminal.question('You: ');

            this.messages.push({ role: 'user', content: userInput });

            const response = await this.agent.execute(userInput, this.messages);

            console.log(`\n${this.agent.name}: ${response}\n`);

            this.messages.push({ role: 'assistant', content: response });
        }
    }
} 