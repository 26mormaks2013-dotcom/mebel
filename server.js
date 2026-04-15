const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'build')));

// Load furniture data
const loadData = () => {
  try {
    return JSON.parse(fs.readFileSync('./data.json', 'utf8'));
  } catch (e) {
    return { furniture: [], contacts: [] };
  }
};

const saveData = (data) => {
  fs.writeFileSync('./data.json', JSON.stringify(data, null, 2));
};

// API Endpoints
app.get('/api/catalog', (req, res) => {
  const data = loadData();
  let items = [...data.furniture];
  
  // Filter by category
  if (req.query.category && req.query.category !== 'all') {
    items = items.filter(item => item.category === req.query.category);
  }
  
  // Filter by price range
  if (req.query.minPrice) {
    items = items.filter(item => item.price >= parseInt(req.query.minPrice));
  }
  if (req.query.maxPrice) {
    items = items.filter(item => item.price <= parseInt(req.query.maxPrice));
  }
  
  // Search
  if (req.query.search) {
    const search = req.query.search.toLowerCase();
    items = items.filter(item => 
      item.title.toLowerCase().includes(search) || 
      item.material.toLowerCase().includes(search)
    );
  }
  
  // Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  const paginatedItems = items.slice(startIndex, endIndex);
  
  res.json({
    items: paginatedItems,
    total: items.length,
    page,
    totalPages: Math.ceil(items.length / limit)
  });
});

app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body;
  
  if (!name || !phone || name.length < 2 || phone.length < 10) {
    return res.status(400).json({ error: 'Invalid input data' });
  }

  const data = loadData();
  data.contacts.push({
    id: Date.now(),
    name,
    phone,
    message,
    createdAt: new Date().toISOString()
  });
  
  saveData(data);
  res.status(200).json({ success: true, message: 'Lead saved successfully' });
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📦 API: http://localhost:${PORT}/api/catalog`);
});