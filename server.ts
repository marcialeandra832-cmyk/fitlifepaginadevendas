import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize GoogleGenAI SDK
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// API Route: Generate weekly nutrition plan based on profile
app.post('/api/generate-plan', async (req: Request, res: Response) => {
  try {
    if (!ai) {
      return res.status(403).json({
        error: 'Chave do Gemini API não configurada no servidor. Por favor, adicione GEMINI_API_KEY no painel Secrets.',
      });
    }

    const { profile } = req.body;
    if (!profile) {
      return res.status(400).json({ error: 'Perfil do usuário ausente.' });
    }

    const systemPrompt = `Você é um Nutricionista IA especialista de altíssimo nível.
Gere um planejamento alimentar semanal completo de SEGUNDA A DOMINGO (dias: Segunda, Terça, Quarta, Quinta, Sexta, Sábado, Domingo).
Para cada dia da semana, sugira exatamente 4 refeições nas categorias chaves:
- 'cafe' (Café da Manhã)
- 'almoco' (Almoço)
- 'lanche' (Lanche da Tarde)
- 'jantar' (Jantar)

O usuário possui o seguinte perfil biológico e meta:
- Nome: ${profile.name}
- Idade: ${profile.age} anos
- Peso: ${profile.weight} kg
- Altura: ${profile.height} cm
- Nível de Atividade: ${profile.activityLevel} (valores possíveis: sedentario, moderado, ativo, muito_ativo)
- Objetivo: ${profile.goal} (valores possíveis: perda, hipertrofia, manutencao)
- Gasto Energético Diário Definido (TDEE): ${Math.round(profile.tdee)} kcal
- Taxa Metabólica Basal (BMR): ${Math.round(profile.bmr)} kcal

IMPORTANTE:
- Recomende receitas com ingredientes saudáveis, comuns no Brasil e fáceis de preparar, focando no objetivo de ${profile.goal}.
- Os macros e calorias estimados de cada refeição devem ser adequados tanto individualmente quanto na soma diária aproximada de ${Math.round(profile.tdee)} kcal (com base no objetivo do usuário).
- Formate a resposta RIGOROSAMENTE conforme o esquema JSON solicitado. Não adicione texto ou markdown fora do formato JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: 'Gere o plano de refeições semanal compatível com o perfil solicitado.',
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          description: 'Planejamento semanal de refeições',
          properties: {
            Segunda: { type: Type.OBJECT, properties: getDaySchemaProperties() },
            Terça: { type: Type.OBJECT, properties: getDaySchemaProperties() },
            Quarta: { type: Type.OBJECT, properties: getDaySchemaProperties() },
            Quinta: { type: Type.OBJECT, properties: getDaySchemaProperties() },
            Sexta: { type: Type.OBJECT, properties: getDaySchemaProperties() },
            Sábado: { type: Type.OBJECT, properties: getDaySchemaProperties() },
            Domingo: { type: Type.OBJECT, properties: getDaySchemaProperties() },
          },
          required: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
        },
      },
    });

    const textOutput = response.text || '';
    const cleanJson = JSON.parse(textOutput.trim());
    return res.json(cleanJson);
  } catch (err: any) {
    console.error('Erro ao gerar plano via Gemini:', err);
    res.status(500).json({
      error: 'Erro interno ao processar a geração com Inteligência Artificial. ' + (err.message || ''),
    });
  }
});

// Helper model for meal JSON properties representation
function getDaySchemaProperties() {
  const mealFields = {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      name: { type: Type.STRING, description: 'Nome descritivo e apetitoso da refeição em português' },
      calories: { type: Type.INTEGER, description: 'Calorias aproximadas em kcal' },
      protein: { type: Type.INTEGER, description: 'Proteínas em gramas' },
      carbs: { type: Type.INTEGER, description: 'Carboidratos em gramas' },
      fat: { type: Type.INTEGER, description: 'Gorduras em gramas' },
      ingredients: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'Lista curta de ingredientes principais, por exemplo: "2 ovos cozidos", "1 banana"',
      },
    },
    required: ['id', 'name', 'calories', 'protein', 'carbs', 'fat', 'ingredients'],
  };

  return {
    cafe: mealFields,
    almoco: mealFields,
    lanche: mealFields,
    jantar: mealFields,
  };
}

// API Route: Generate a single recipe suggest
app.post('/api/generate-recipe', async (req: Request, res: Response) => {
  try {
    if (!ai) {
      return res.status(403).json({
        error: 'Chave do Gemini API não configurada no servidor. Por favor, adicione GEMINI_API_KEY no painel Secrets.',
      });
    }

    const { diet, prompt, caloriesGoal } = req.body;

    const systemPrompt = `Você é um chef e nutricionista de alta gastronomia funcional.
Gere uma receita exclusiva que respeite o seguinte filtro de dieta: ${diet || 'todos'}
Contexto adicional do usuário: "${prompt || 'Qualquer receita nutritiva rápida'}"
Meta calórica sugerida: ${caloriesGoal || 450} kcal.

Instruções da receita:
- Dietas permitidas do filtro: low_carb (baixo carboidrato), vegetariana (sem carne), vegana (sem produtos animais), sem_gluten (sem trigo/aveia tradicional), sem_lactose (sem derivados de leite).
- Use ingredientes convencionais e práticos.
- Descreva o modo de preparo em passos claros e cordiais em português brazuca.
- Retorne rigorosamente no esquema JSON solicitado.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: 'Sugira uma nova receita completa com base nas restrições.',
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: 'Nome da receita' },
            dietType: { type: Type.STRING, description: 'Tipo da dieta (low_carb, vegetariana, vegana, sem_gluten, sem_lactose, etc.)' },
            calories: { type: Type.INTEGER, description: 'Calorias totais em kcal' },
            protein: { type: Type.INTEGER, description: 'Proteínas totais em g' },
            carbs: { type: Type.INTEGER, description: 'Carboidratos totais em g' },
            fat: { type: Type.INTEGER, description: 'Gorduras totais em g' },
            ingredients: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Ingredientes com quantidades, ex: "150g de filé de frango", "1 colher de azeite"',
            },
            instructions: { type: Type.STRING, description: 'Passo a passo numerado de como preparar o prato de forma simples' },
          },
          required: ['name', 'dietType', 'calories', 'protein', 'carbs', 'fat', 'ingredients', 'instructions'],
        },
      },
    });

    const textOutput = response.text || '';
    const cleanJson = JSON.parse(textOutput.trim());
    return res.json(cleanJson);
  } catch (err: any) {
    console.error('Erro ao gerar receita via Gemini:', err);
    res.status(500).json({
      error: 'Erro ao gerar receita por IA: ' + (err.message || ''),
    });
  }
});

// Configure Vite or Static Assets serving based on environment
async function init() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FitLife Planner Server] Running on http://localhost:${PORT}`);
  });
}

init();
