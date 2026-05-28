import { createPublicClient, createWalletClient, http, parseEther, formatEther } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';

// Mantle Sepolia testnet config
const mantleSepolia = {
  id: 5003,
  name: 'Mantle Sepolia',
  network: 'mantle-sepolia',
  nativeCurrency: { name: 'MNT', symbol: 'MNT', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.sepolia.mantle.xyz'] },
    public: { http: ['https://rpc.sepolia.mantle.xyz'] },
  },
  blockExplorers: {
    default: { name: 'MantleScan', url: 'https://explorer.sepolia.mantle.xyz' },
  },
  testnet: true,
};

const publicClient = createPublicClient({
  chain: mantleSepolia,
  transport: http(),
});

export async function executeAction(intent, walletAddress) {
  // For demo: read-only actions work without private key
  if (intent.action === 'balance') {
    const balance = await publicClient.getBalance({ address: walletAddress });
    return {
      intent,
      status: 'success',
      data: {
        balance: formatEther(balance),
        symbol: 'MNT',
        address: walletAddress,
      },
      txHash: null,
    };
  }

  // Write actions require private key (user signs via frontend wallet)
  // Return the prepared transaction for frontend to sign
  if (intent.action === 'transfer' && intent.toAddress && intent.amount) {
    return {
      intent,
      status: 'ready_to_sign',
      tx: {
        to: intent.toAddress,
        value: parseEther(String(intent.amount)).toString(),
        chainId: 5003,
      },
      message: `Ready to send ${intent.amount} MNT to ${intent.toAddress}`,
    };
  }

  return {
    intent,
    status: 'unsupported',
    message: 'This action requires frontend wallet signing. Coming soon.',
  };
}
