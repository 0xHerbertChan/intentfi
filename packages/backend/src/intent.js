import axios from 'axios';
import { HttpsProxyAgent } from 'https-proxy-agent';

const PROXY_URL = process.env.https_proxy || process.env.http_proxy || null;
const httpsAgent = PROXY_URL ? new HttpsProxyAgent(PROXY_URL) : undefined;

const SYSTEM_PROMPT = `You are an on-chain intent parser for the Mantle network.
Parse the user's natural language input into a structured JSON action.

Supported actions:
- transfer: send tokens to an address
- swap: swap one token for another
- stake: stake tokens
- balance: check balance
- unknown: cannot parse

Respond ONLY with valid JSON, no explanation. Format:
{
  "action": "transfer" | "swap" | "stake" | "balance" | "unknown",
  "fromToken": "MNT" | "WMNT" | "USDT" | "USDC" | null,
  "toToken": "MNT" | "WMNT" | "USDT" | "USDC" | null,
  "amount": number | null,
  "toAddress": "0x..." | null,
  "summary": "human readable summary of what will happen"
}`;

export async function parseIntent(message) {
  const { data } = await axios.post(
    'https://api.groq.com/openai/v1/chat/completions',
    {
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message }
      ],
      temperature: 0.1,
      max_tokens: 256,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'User-Agent': 'curl/7.88.1',
      },
      proxy: false,
      ...(httpsAgent ? { httpsAgent } : {}),
    }
  );

  const text = data.choices[0].message.content.trim();

  try {
    return JSON.parse(text);
  } catch {
    return {
      action: 'unknown',
      fromToken: null,
      toToken: null,
      amount: null,
      toAddress: null,
      summary: 'Could not parse intent. Please try rephrasing.'
    };
  }
}
