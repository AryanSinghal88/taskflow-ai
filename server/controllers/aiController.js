const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' }); 

const getTaskSuggestions = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const prompt = `You are a productivity assistant. A user wants to create a task called: "${title}"

Analyze this task and respond with ONLY a valid JSON object (no extra text, no markdown, no backticks) in this exact format:
{
  "priority": "low" or "medium" or "high" or "urgent",
  "estimatedDays": <number>,
  "suggestedDeadline": "<e.g. 'in 3 days' or 'in 2 weeks'>",
  "breakdown": ["subtask 1", "subtask 2", "subtask 3"],
  "relatedTasks": ["related task 1", "related task 2"],
  "category": "work" or "personal" or "shopping" or "health" or "other",
  "tags": ["tag1", "tag2"],
  "reasoning": "<one sentence explaining your suggestions>"
}

Be practical and specific. Base suggestions on the nature of the task.`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    const cleanedText = responseText
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    const suggestion = JSON.parse(cleanedText);

    res.json({ success: true, data: suggestion });

  } catch (error) {
    console.error('AI suggestion error:', error);

    if (error instanceof SyntaxError) {
      return res.status(500).json({
        message: 'AI returned invalid response, please try again'
      });
    }

    res.status(500).json({ message: 'Failed to get AI suggestions' });
  }
};

const getGoalTasks = async (req, res) => {
  try {
    const { goal } = req.body;

    if (!goal) {
      return res.status(400).json({ message: 'Goal is required' });
    }

    const prompt = `You are a productivity assistant. A user has this goal: "${goal}"

Break this goal into actionable tasks. Respond with ONLY a valid JSON object (no extra text, no markdown, no backticks):
{
  "goalSummary": "<brief analysis of the goal>",
  "timeframe": "<realistic timeframe e.g. '4-6 weeks'>",
  "tasks": [
    {
      "title": "<task title>",
      "priority": "low" or "medium" or "high" or "urgent",
      "category": "work" or "personal" or "shopping" or "health" or "other",
      "estimatedDays": <number>,
      "why": "<one sentence - why this task matters for the goal>"
    }
  ]
}

Provide 5-7 specific, actionable tasks. Order them logically (what to do first).`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    const cleanedText = responseText
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    const suggestion = JSON.parse(cleanedText);

    res.json({ success: true, data: suggestion });

  } catch (error) {
    console.error('Goal tasks error:', error);

    if (error instanceof SyntaxError) {
      return res.status(500).json({
        message: 'AI returned invalid response, please try again'
      });
    }

    res.status(500).json({ message: 'Failed to get goal suggestions' });
  }
};

module.exports = { getTaskSuggestions, getGoalTasks };