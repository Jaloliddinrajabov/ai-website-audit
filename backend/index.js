const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Helper function to generate mock audit data
const generateMockAudit = (url) => {
  return new Promise((resolve) => {
    // Simulate processing time
    setTimeout(() => {
      resolve({
        url: url,
        timestamp: new Date().toISOString(),
        scores: {
          seo: Math.floor(Math.random() * 20) + 75, // 75-94
          performance: Math.floor(Math.random() * 30) + 60, // 60-89
          accessibility: Math.floor(Math.random() * 15) + 80, // 80-94
          ux: Math.floor(Math.random() * 20) + 70, // 70-89
        },
        recommendations: [
          {
            type: 'Performance',
            title: 'Optimize Image Sizes',
            description: 'Several images are loading as uncompressed JPEGs. Converting them to WebP can save up to 40% bandwidth.',
            impact: 'High'
          },
          {
            type: 'SEO',
            title: 'Add Meta Descriptions',
            description: '3 pages are missing meta descriptions, which hurts your click-through rate from search engines.',
            impact: 'Medium'
          },
          {
            type: 'Accessibility',
            title: 'Improve Color Contrast',
            description: 'The contrast ratio of your primary button text to background is 3.1:1, which falls below WCAG AA standards (4.5:1).',
            impact: 'High'
          },
          {
            type: 'UX',
            title: 'Reduce Input Fields',
            description: 'Your contact form has 7 fields. Reducing this to 4 fields can increase conversion rates by 120%.',
            impact: 'Medium'
          }
        ],
        chartData: [
          { name: 'Initial Load', value: Math.floor(Math.random() * 500) + 200 },
          { name: 'Content Rendering', value: Math.floor(Math.random() * 800) + 600 },
          { name: 'Interactive', value: Math.floor(Math.random() * 1000) + 1200 },
          { name: 'Fully Loaded', value: Math.floor(Math.random() * 1500) + 2000 }
        ]
      });
    }, 2500); // 2.5s mock delay
  });
};

app.post('/api/audit', async (req, res) => {
  const { url } = req.body;
  if (!url || !url.startsWith('http')) {
    return res.status(400).json({ error: 'Valid URL is required (must include http/https)' });
  }

  try {
    const auditData = await generateMockAudit(url);
    res.json(auditData);
  } catch (error) {
    console.error('Audit Error:', error);
    res.status(500).json({ error: 'Failed to perform audit' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
