import openrouter from "../openrouterClient.js";

export const generateCourse = async (req, res) => {
  const { skill } = req.body;

  if (!skill) {
    return res.status(400).json({ error: "Skill is required" });
  }

  const systemPrompt = `
You are an expert course designer.
Return ONLY valid JSON (no code blocks).
For each lesson, include:
- "title"
- "summary"
- "youtube": a relevant YouTube video URL (must be a real-looking link)
- "tasks": 2-3 activities

JSON STRUCTURE:
{
  "skill": "",
  "modules": [
    {
      "name": "",
      "lessons": [
        {
          "title": "",
          "summary": "",
          "youtube": "",
          "tasks": []
        }
      ],
      "project": ""
    }
  ]
}
Do NOT wrap the output in backticks.
`;


  const userPrompt = `Skill: ${skill}`;

  try {
    const response = await openrouter.post("/chat/completions", {
      model: "openrouter/sherlock-dash-alpha",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    let aiMessage = response.data?.choices?.[0]?.message?.content || "";

    // 🚀 Fix: remove backticks + code fences
    aiMessage = aiMessage.replace(/```json|```/g, "").trim();

    return res.json(JSON.parse(aiMessage));

  } catch (error) {
    console.error(error.response?.data || error.message);
    return res.status(500).json({
      error: "Failed to generate course",
      details: error.response?.data || error.message
    });
  }
};
