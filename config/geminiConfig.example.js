//  geminiConfig.js 
module.exports = {
  provider: 'gemini',
  apiKey: process.env.GEMINI_API_KEY || '',
  model: 'gpt-4o-mini',
  timeoutMs: 20000,
};
