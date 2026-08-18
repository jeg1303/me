const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// API endpoint for raw data
app.get('/api/data', (req, res) => {
  res.json({
    widgets: [
      { id: 'w1', title: 'Campaign ROI', value: 78, suffix: '%', icon: '📊' },
      { id: 'w2', title: 'SEO Score', value: 96, suffix: '', icon: '🚀' },
      { id: 'w3', title: 'Ideas Shipped', value: 142, suffix: '', icon: '💡' },
      { id: 'w4', title: 'Deploy Status', value: 100, suffix: '%', icon: '⚡' },
      { id: 'w5', title: 'Conversions', value: 84, suffix: '%', icon: '🎯' },
      { id: 'w6', title: 'AI Prompts', value: 72, suffix: 'k', icon: '🧠' }
    ],
    status: 'working 100%'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
