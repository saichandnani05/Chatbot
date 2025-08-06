const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

app.post('/webhook', (req, res) => {
    if (!req.body || !req.body.queryResult) {
        return res.status(400).json({ fulfillmentText: 'Invalid request body' });
    }

    const intent = req.body.queryResult.intent.displayName;
    const parameters = req.body.queryResult.parameters || {};
    let responseText = '';

    switch (intent) {
        case 'Welcome':
            responseText = 'Hi! Welcome to TalentEdge IT Staffing. Are you here to: 1) Hire talent or 2) Find a job?';
            break;
        case 'Client.HireTalent':
            responseText = 'Great! Please upload the job description or describe your hiring need (tech stack, role, budget).';
            break;
        case 'Client.JobDetails': {
            const { role, techstack, budget } = parameters;
            responseText = `Thanks! You are hiring for a ${role || 'tech'} role with ${techstack || 'unspecified tech stack'}. We'll review and get back within 24 hours.`;
            break;
        }
        case 'Candidate.FindJob':
            responseText = 'Awesome! Please upload your resume or tell me your experience, location, and job preference.';
            break;
        case 'Candidate.ProvideDetails': {
            const { experience, location, jobtype } = parameters;
            responseText = `Thanks! With ${experience || 'some'} years of experience in ${jobtype || 'your field'}, we’ll match you with jobs in ${location || 'your preferred location'}.`;
            break;
        }
        case 'Default Fallback Intent':
            responseText = 'Sorry, I didn’t get that. Can you rephrase? Or I can connect you with a recruiter.';
            break;
        default:
            responseText = 'How can I assist you today?';
    }

    res.json({ fulfillmentText: responseText });
});

app.listen(port, () => {
    console.log(`Chatbot server running on http://localhost:${port}/webhook`);
});
