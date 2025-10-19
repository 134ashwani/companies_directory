const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors({ origin: true })); // Allow all origins or specify Netlify URL later
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const companySchema = new mongoose.Schema({
  id: Number,
  name: String,
  location: String,
  industry: String,
});

const Company = mongoose.model('Company', companySchema);

app.get('/api/companies', async (req, res) => {
  try {
    const companies = await Company.find();
    res.json(companies);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.post('/api/companies', async (req, res) => {
  try {
    const companies = Array.isArray(req.body) ? req.body : [req.body];
    const inserted = await Company.insertMany(companies, { ordered: false });
    res.status(201).json({ message: 'Companies inserted', inserted });
  } catch (err) {
    res.status(400).json({ message: 'Error inserting companies', error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));