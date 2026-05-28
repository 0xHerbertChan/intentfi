import { createPublicClient, createWalletClient, http, parseEther, formatEther, encodeFunctionData } from 'viem';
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

const WMNT_ADDRESS = '0x78c1b0C915c4FAA5FffA6CAbf0219DA63d7f4cb8';
const WMNT_ABI = [
  { name: 'deposit', type: 'function', stateMutability: 'payable', inputs: [], outputs: [] },
  { name: 'withdraw', type: 'function', stateMutability: 'nonpayable', inputs: [{ name: 'wad', type: 'uint256' }], outputs: [] },
];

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

  // Swap: MNT → WMNT (wrap)
  if (intent.action === 'swap' && intent.fromToken === 'MNT' && intent.toToken === 'WMNT' && intent.amount) {
    return {
      intent,
      status: 'ready_to_sign',
      tx: {
        to: WMNT_ADDRESS,
        value: parseEther(String(intent.amount)).toString(),
        data: '0xd0e30db0',
        chainId: 5003,
      },
      message: `Ready to wrap ${intent.amount} MNT → WMNT`,
    };
  }

  // Swap: WMNT → MNT (unwrap)
  if (intent.action === 'swap' && intent.fromToken === 'WMNT' && intent.toToken === 'MNT' && intent.amount) {
    const data = encodeFunctionData({
      abi: WMNT_ABI,
      functionName: 'withdraw',
      args: [parseEther(String(intent.amount))],
    });
    return {
      intent,
      status: 'ready_to_sign',
      tx: {
        to: WMNT_ADDRESS,
        value: '0',
        data,
        chainId: 5003,
      },
      message: `Ready to unwrap ${intent.amount} WMNT → MNT`,
    };
  }

  return {
    intent,
    status: 'unsupported',
    message: 'This action requires frontend wallet signing. Coming soon.',
  };
}
