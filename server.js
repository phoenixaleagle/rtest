const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB ချိတ်ခြင်း (Render မှာ တင်တဲ့အခါ Environment Variable သုံးရမယ်)
mongoose.connect('mongodb+srv://oneomb:ylh43181864cmk@oneomb.qznbskg.mongodb.net/rtest?appName=oneomb';

// Database ပုံစံ (Schema) သတ်မှတ်ခြင်း
const MessageSchema = new mongoose.Schema({
  user: String,
  text: String,
  timestamp: { type: Date, default: Date.now }
});
const Message = mongoose.model('Message', MessageSchema);

// API လမ်းကြောင်းများ
app.get('/messages', async (req, res) => {
  const messages = await Message.find().sort({ timestamp: 1 });
  res.json(messages);
});

app.post('/messages', async (req, res) => {
  const newMessage = new Message(req.body);
  await newMessage.save();
  res.json(newMessage);
});

app.listen(5000, () => console.log('Server running on port 5000'));
