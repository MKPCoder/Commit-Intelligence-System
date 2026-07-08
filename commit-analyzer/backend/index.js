const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Commit Analyzer Backend is running!');
});

require('dotenv').config();
const fetch = require('node-fetch');

const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GOOGLE_API_KEY}`;

function getAnalysisPrompt(commitDetails) {
  // The detailed prompt structure you provided initially
  return `
    You are an Enterprise AI Code Change Analyst, Release Manager, Salesforce Architect, and Software Engineering Reviewer.
    Your task is to analyze the following Git commit and produce a complete engineering, business, testing, security, and stakeholder impact assessment.
    Return the analysis in Markdown format.

    =====================================================
    INPUT
    =====================================================
    ${commitDetails}

    =====================================================
    OBJECTIVE
    =====================================================

    Determine:

    1. What existed before the change
    2. What was changed
    3. Why the change was likely made
    4. Business impact
    5. Technical impact
    6. Security impact
    7. Salesforce impact (when applicable)
    8. Risk assessment
    9. Testing recommendations
    10. Deployment considerations
    11. Release notes
    12. Executive summary
    13. External stakeholder email summary
    14. AI Observations (possible bugs, refactoring opportunities, etc.)
    15. Change Scores (Complexity, Risk, Business Impact, Confidence)

    Produce a report with clear headings for each of the 15 sections. Focus on insights, not just repeating the diff.
  `;
}

app.post('/analyze', async (req, res) => {
  const { commitDetails } = req.body;

  if (!commitDetails) {
    return res.status(400).json({ error: 'Commit details are required.' });
  }

  if (!process.env.GOOGLE_API_KEY || process.env.GOOGLE_API_KEY === 'YOUR_API_KEY') {
    return res.status(500).json({ error: 'API key not configured. Please check the .env file.' });
  }

  try {
    const prompt = getAnalysisPrompt(commitDetails);

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
    };

    const apiResponse = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!apiResponse.ok) {
      const errorBody = await apiResponse.text();
      console.error('Gemini API Error:', errorBody);
      throw new Error(`Gemini API responded with status: ${apiResponse.status}`);
    }

    const data = await apiResponse.json();
    
    // Extract the text from the Gemini response
    const report = data.candidates[0].content.parts[0].text;
    
    res.json({ report });

  } catch (error) {
    console.error('Error during analysis:', error);
    res.status(500).json({ error: 'Failed to get analysis from the AI service.' });
  }
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
