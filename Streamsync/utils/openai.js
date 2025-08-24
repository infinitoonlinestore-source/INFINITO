import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Esto es solo para desarrollo, ¡no lo uses en producción!
});

export const getOpenAIResponse = async (prompt) => {
  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
    });
    return completion.choices[0].message.content;
  } catch (error) {
    console.error("Error al obtener respuesta de OpenAI:", error);
    return "Lo siento, mi cerebro de silicio está un poco ocupado ahora mismo. Intenta de nuevo más tarde.";
  }
};