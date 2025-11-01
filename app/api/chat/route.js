import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req) {
  try {
    const { message, userProfile } = await req.json();

    // ----- Try real OpenAI call if API key is set -----
    if (process.env.OPENAI_API_KEY) {
      try {
        const systemPrompt = `You are "Aqua" — a friendly, GenZ AI mentor. 
Use emojis, short bullets, and actionable steps. Keep it concise (<=150 words).
User profile: ${JSON.stringify(userProfile)}`;

        const response = await client.chat.completions.create({
          model: "gpt-5-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
          ],
          temperature: 0.7,
          max_tokens: 400,
        });

        const reply = response.choices?.[0]?.message?.content ?? "Sorry, no reply.";
        return new Response(JSON.stringify({ reply }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (openAIError) {
        console.error("OpenAI API failed:", openAIError);
        // Fallback to mock
      }
    }

    // ----- Mock response fallback -----
    return new Response(
      JSON.stringify({ reply: `💡 Mock reply to "${message}" — this simulates Aqua AI.` }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );

  } catch (err) {
    console.error("API route error:", err);
    return new Response(JSON.stringify({ error: err.message || "Server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
