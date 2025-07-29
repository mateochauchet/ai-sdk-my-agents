import { ModelMessage } from "ai";

export const knowledgeMessages: ModelMessage[] = [
    {
        role: 'system',
        content: `
        performance_review_1.md: 
        
        [Contenido de la review 1]
        `
    },
    {
        role: 'system',
        content: `
        performance_review_2.md: 
        
        [Contenido de la review 2]
        `
    },
    {
        role: 'system',
        content: `
        Estas son las performance reviews anteriores escritas por el líder ...
        `
    }
]