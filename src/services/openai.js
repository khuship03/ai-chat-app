// src/services/openai.js
// Wraps the OpenAI SDK so the rest of the app never touches the API key directly.

import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey) {
  console.warn(
  );
}

const client = new OpenAI({
  apiKey: apiKey || '',
  dangerouslyAllowBrowser: true, // Required for client-side usage
});

/**
 * Send a conversation history to OpenAI and return the assistant reply.
 * @param {Array<{role: string, content: string}>} messages
 * @param {string} model
 * @returns {Promise<string>}
 */
export async function sendMessage(messages, model = 'gpt-4o-mini') {
  if (!apiKey) {
    throw new Error('API key missing. Please add VITE_OPENAI_API_KEY to your .env file.');
  }

  const completion = await client.chat.completions.create({
    model,
    messages,
    temperature: 0.7,
    max_tokens: 1024,
  });

  return completion.choices[0]?.message?.content ?? '';
}
