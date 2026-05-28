import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { parseIntent } from './intent.js';
import { executeAction } from './executor.js';

const app = express();
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Parse + execute intent
app.post('/api/intent', async (req, res) => {
  const { message, walletAddress } = req.body;
  if (!message) return res.status(400).json({ error: 'message is required' });

  try {
    // Step 1: Parse natural language intent
    const intent = await parseIntent(message);

    // Step 2: Execute on-chain (if wallet provided)
    let result = { intent, txHash: null, status: 'parsed' };
    if (walletAddress && intent.action !== 'unknown') {
      result = await executeAction(intent, walletAddress);
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
