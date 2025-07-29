import { ModelMessage } from 'ai';

// Interface que deben implementar todos los agentes
export interface ChatAgent {
    name: string;
    description: string;
    execute(prompt: string, messages: ModelMessage[]): Promise<string>;
}

// Configuración opcional para el chat
export interface ChatConfig {
    welcomeMessage?: string;
    exitMessage?: string;
    showCommands?: boolean;
}

// Comandos disponibles en el chat
export type ChatCommand = '/help' | '/clear' | '/exit' | '/agent'; 