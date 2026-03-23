// ============================================
// EchoLearn — Centralized AI Service (Gemini)
// ============================================

import { state } from '../state.js';

// Configuration
const CONFIG = {
  MODELS: ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-flash-lite'],
  API_VERSION: 'v1',
  BASE_URL: 'https://generativelanguage.googleapis.com',
  DEFAULT_TEMP: 0.7,
  MAX_TOKENS: 4096
};

/**
 * Core function to call Gemini API
 */
async function callGemini(prompt, isJson = false) {
  const apiKey = state.getApiKey();
  
  if (!apiKey) throw new Error("Missing API Key. Please add it in your Dashboard.");
  if (apiKey.startsWith('ghp_')) throw new Error("GitHub token detected (ghp_...). You need a Gemini API key (AIza...).");

  let lastError = null;

  // Try multiple models in case of 404
  for (const modelName of CONFIG.MODELS) {
    const url = `${CONFIG.BASE_URL}/${CONFIG.API_VERSION}/models/${modelName}:generateContent?key=${apiKey}`;
    
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: CONFIG.DEFAULT_TEMP,
        maxOutputTokens: CONFIG.MAX_TOKENS
      }
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
      }

      const errorData = await response.json().catch(() => ({}));
      const msg = errorData.error?.message || `Status: ${response.status}`;
      
      if (response.status === 404 || response.status === 400) {
        console.warn(`${response.status} from ${modelName}, trying next...`);
        lastError = `${response.status}: ${msg}`;
        continue; // Try next model
      }

      if (response.status === 429) {
        throw new Error("Quota exceeded. Please wait a minute or check your Gemini API billing/limits.");
      }

      throw new Error(msg);
    } catch (error) {
      if (error.message.includes('404') || error.message.includes('400')) continue;
      throw error;
    }
  }

  throw new Error(`AI Connection Failed. Last model error: ${lastError}`);
}

/**
 * Generate practice/test questions
 */
export async function generateTestQuestions(languageName, topics, count = 5) {
  const prompt = `Generate exactly ${count} multiple-choice questions for ${languageName}. 
Topics: ${topics.join(', ')}.

IMPORTANT: 
1. DO NOT include any internal thoughts, reasoning, or "thinking" tokens.
2. Return ONLY a raw JSON array.
3. No markdown blocks, no "json" label. 

Required format:
[
  {
    "question": "Text",
    "options": ["A", "B", "C", "D"],
    "correct": 0,
    "explanation": "Brief reason"
  }
]`;

  try {
    const text = await callGemini(prompt, true);
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error("Invalid JSON format from AI");
    
    return JSON.parse(jsonMatch[0]).slice(0, count);
  } catch (error) {
    console.error('AI Test Generation Failed:', error.message);
    console.warn('Fallback to local questions due to AI error:', error.message);
    return null;
  }
}

/**
 * AI Tutor logic (Hint, Check, Answer)
 */
export async function getAITutorResponse(options) {
  const { language, question, solution, userCode, type, userQuery } = options;
  
  const systemContext = `Role: Encouraging Coding Tutor. 
Lang: ${language}
Task: ${question}
Goal: ${solution}`;

  let prompt = "";
  if (type === 'hint') {
    prompt = `${systemContext}\nUser is stuck. Give a 1-2 sentence hint. NO CODE.`;
  } else if (type === 'check') {
    prompt = `${systemContext}\nUser Code:\n${userCode}\nCheck for bugs or missing logic. Point them out. NO FIXED CODE.`;
  } else if (type === 'answer') {
    prompt = `${systemContext}\nShow the full, complete solution code inside a triple backtick block (\`\`\`). Explain how it works. Contrast with user code if provided:\n${userCode}\nIMPORTANT: ALWAYS use triple backticks \`\`\` for the code block.`;
  } else if (type === 'chat') {
    prompt = `${systemContext}\nUser Code:\n${userCode}\nUser Question: ${userQuery}\n
Answer the user's question clearly. If they ask for code, guide them first. If they ask about their specific error, explain why it happened. ALWAYS use triple backticks \`\`\` for any code snippets you provide.`;
  }

  try {
    return await callGemini(prompt, false);
  } catch (error) {
    return `Tutor unavailable: ${error.message}`;
  }
}
