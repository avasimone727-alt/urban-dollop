import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post('/api/chat', (req, res) => {
  const { messages } = req.body;
  let fakeResponse = `Streaming response to: ${messages[0].content}`;

  res.write(fakeResponse);
});

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));