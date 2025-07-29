import { ModelMessage } from "ai";
import { readFileSync } from "fs";
import { join } from "path";

// Función helper para cargar archivos
const loadDataFile = (filename: string): string => {
    try {
        const filePath = join(process.cwd(), 'src/agents/performance-review-agent/data', filename);
        return readFileSync(filePath, 'utf-8');
    } catch (error) {
        console.warn(`No se pudo cargar ${filename}:`, error);
        return `[Error cargando ${filename}]`;
    }
};

export const knowledgeMessages: ModelMessage[] = [
    {
        role: 'system',
        content: `**PERFORMANCE REVIEW EJEMPLO 1**:

        ${loadDataFile('performance_review_1.md')}`
    },
    {
        role: 'system',
        content: `**PERFORMANCE REVIEW EJEMPLO 2**:

${loadDataFile('performance_review_2.md')}`
    },

    {
        role: 'system',
        content: `**PERFORMANCE REVIEW EJEMPLO 3**:

${loadDataFile('performance_review_3.md')}`
    },
    {
        role: 'system',
        content: `**PERFORMANCE REVIEW EJEMPLO 4**:

${loadDataFile('performance_review_4.md')}`
    },

    {
        role: 'system',
        content: `Estas son las performance reviews anteriores escritas por el líder. Replica exactamente su estilo, tono y formato cuando escribas nuevas reviews.`
    },

    // 🏢 Principios Culturales MELI
    {
        role: 'system',
        content: `**PRINCIPIOS CULTURALES MERCADO LIBRE** - Evalúa SIEMPRE según estos 6 principios:

${loadDataFile('meli_adn_principles.md')}`
    },

    // 📈 Matriz de Carrera MELI
    {
        role: 'system',
        content: `**MATRIZ DE CARRERA MELI** - Usa para assessment de nivel y crecimiento:

${loadDataFile('matriz_de_carrera_MELI.md')}`
    },

    // 🎯 Instrucciones de síntesis
    {
        role: 'system',
        content: `**INSTRUCCIONES FINALES**:

✅ **ESTILO**: Replica exactamente el tono, vocabulario y estructura de los 4 ejemplos
✅ **CULTURA**: Evalúa fit cultural usando los 6 principios MELI  
✅ **NIVEL**: Asessa según matriz de carrera para el rol específico
✅ **FORMATO**: Mantén la estructura cronológica y detallada de los ejemplos

Ahora tienes TODO el contexto necesario para escribir como el líder.`
    }
];
