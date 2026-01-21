const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const User = require('./models/user.model.js');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { GoogleGenerativeAI } = require("@google/generative-ai"); // Keeping just in case, but unused now
const Groq = require("groq-sdk");
const app = express();

const JWT_SECRET = 'your_jwt_secret_key_change_in_production';
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const groq = new Groq({ apiKey: GROQ_API_KEY });

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    console.log("Received chat message:", message);

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a helpful study assistant called 'EduGuy'. You help students with their coursework, explain concepts in simple terms, and answer questions about programming, science, and math. Keep answers concise but helpful."
        },
        {
          role: "user",
          content: message
        }
      ],
      model: "llama-3.3-70b-versatile",
    });

    const text = completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";
    console.log("Groq response:", text);

    res.json({ reply: text });
  } catch (error) {
    console.error("Groq API Error:", error);
    res.status(500).json({ message: "Sorry, I'm having trouble thinking right now. Error: " + error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, email: user.email });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.get('/', (req, res) => {
  res.send('Hello World from shs!');
});

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.get('/api/product/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.status(200).json(product);

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
//update products
app.put('/api/product/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);
    if (!product) {
      return res.status(404).send("Product not found");
    }
    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
//delete product

app.delete('/api/product/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).send("Product not found");
    }
    res.status(200).send("Product deleted successfully");


  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("Connected to MongoDB");

  app.listen(3000, () => {
    console.log('Server is running on port 3000');
  });
})
  .catch(() => {
    console.log("Connection to MongoDB failed");
  });