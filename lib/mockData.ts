import type { Actor } from "@/types/story";

// All on-chain identifiers below are realistic Solana base58 strings:
//   - Wallet pubkeys / mint addresses: 44 chars
//   - Transaction signatures (ed25519): ~88 chars
// Values are pre-generated and deterministic so the demo runs identically on
// every load.
export const actors: Record<string, Actor> = {
  shipper: {
    name: "PT Bio Farma",
    role: "Shipper",
    description: "State-owned pharmaceutical, Bandung",
    walletAddress: "BioFmaSpVk8x2k5R3qH9p7Y4nT6mL3wB8aE5cF1d2A",
  },
  carrier: {
    name: "Samudra Nusantara Lines",
    role: "Carrier",
    description: "Container vessel MV Bahari",
    walletAddress: "BahaR1nLnsQzHjvK3wG7xP9aF4mT8eW2dS6cN5fY1Bp",
  },
  consignee: {
    name: "Dinas Kesehatan Sulsel",
    role: "Consignee",
    description: "Provincial Health Office, Makassar",
    walletAddress: "DinKesSu1Rk5xT9aM3bH8jL2nP6vQ4dF7cE1wY9oU3z",
  },
  insurer: {
    name: "Asuransi Jasindo",
    role: "Parametric Insurer",
    description: "Solana program counterparty",
    walletAddress: "JasNdo7vK2sJ8wY3dF1bN9gL4eW6cZ5xE2iH8oU3rPm",
  },
};

export const shipment = {
  ebLTokenId: 4892014,
  containerId: "BIOF 4892014",
  cargoDescription: "12,000 doses temperature-controlled vaccine",
  declaredValue: 280000,
  // Intl.NumberFormat needs an ISO 4217 code; on Solana the actual unit is
  // USDC (the Circle SPL token), formatted with the USD symbol.
  currency: "USD",
  currencyLabel: "USDC",
  origin: {
    name: "Tanjung Perak",
    city: "Surabaya",
    lat: -7.2074,
    lng: 112.7378,
  },
  destination: {
    name: "Makassar New Port",
    city: "Makassar",
    lat: -5.1054,
    lng: 119.4068,
  },
  voyageHours: 36,
  tempRangeMin: 2,
  tempRangeMax: 8,
  // Mint address for the eBL Metaplex NFT (44-char base58 pubkey).
  ebLMint: "eBL4892Rxk7hM2sJ8wY3dF1bN9gL4eW6cZ5xE2iH8oU",
  // Slot at issuance (Solana slot ~ block height equivalent).
  issuedSlot: 329_482_103,
  // Samudra program ID (44-char base58 pubkey).
  programId: "Samdr8mK2sJ8wY3dF1bN7gL4eW6cZ5xE2iH8oU3vRkA",
};

// Pre-generated deterministic transaction signatures (88-char base58, the
// canonical Solana sig format).
export const txHashes = {
  ebLMint:
    "5VfYcN8X3Kp9mL2fH4eB7gA9iP3oU8rXmJ7cR8tQ4xHzE5wD7gPbX9aF2sM6vK4nL3hR8tQ5jY7eB1iP6sM9vK4xN7zE5pD3wG8aF1tH",
  sealId: "Sea1k7mK2sJ8wY3dF1bN9gL4eW6cZ5xE2iH8oU3vRkA",
  geofence:
    "4f2e6c1a8d3b9f5e7c2b4d6f1a8e3c5b9d2f4a6c8e1b3d5f7a9c4e2b8d6f1aB9pK3rT8mV5nL2cF7sJ4hG6yQ9wU3xZ1pE7tD8oS5iP",
  tempExcursion:
    "8a91c4e2b9d1f6a8c3e5b7d2f4a6c8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f3F0dPnRxqMzVk7tGr8H2yXaCv1dN9eL6sJ7bP3iU5oM",
  tamper:
    "e4c2f8a1b3d5e7c9a2b4d6f8e1c3a5b7d9e2f4c6a8e1b3d5f7a9c4e2b8d68B73wF1jR4nP9rT6sJ8aT5cF1bN7gL4eW6dX9yE2iPxL",
  insurancePayout:
    "1c8d4a7f9b2c8e3d1a5f6b7c9d8e2f1a3b4c5d6e7f8a9c2e4f8a1b3d5e74E92wG7tQ5jY8eB1iP6sM9vK4xN7zE5pD3aH4yX2cV1bN",
  deliveryHold:
    "3a5f7e9c2b4d6f8e1a3c5b7d9e2f4c6a8e1b3d5f7a9c4e2b8d6f1a3c5e7BcD11pZk5xT9aM3bH8jL2nP6vQ4dF7cE1wY9oU3zJsR2v",
  consigneeAlert:
    "5e7b9d2f4a6c8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f4c6a8e1b3d5f7a9c4ABcK7vM3sJ8wY3dF1bN9gL4eW6cZ5xE2iH8oU3rPm6t",
  forensicArchive:
    "7c9a2b4d6e8f1a3c5b7d9e2f4c6a8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f4EeFnZpL5kY9rW8tQ3vJ7cM2nF6jH4sR8eD1pX5oU3iA",
  // Slot at the moment Samudra confirms tamper (~current Solana mainnet slot).
  slot: 329_487_401,
};

// Planned route waypoints (lng, lat)
export const plannedRoute: [number, number][] = [
  [112.7378, -7.2074], // Tanjung Perak (Surabaya)
  [113.5, -7.0], // Madura Strait
  [115.0, -6.7], // North Bali Sea
  [117.0, -6.2], // Makassar Strait approach
  [119.4068, -5.1054], // Makassar New Port
];

// Actual deviation path waypoints (lng, lat)
export const deviationRoute: [number, number][] = [
  [112.7378, -7.2074],
  [113.5, -7.0],
  [115.0, -6.7],
  [116.4, -6.8], // deviation begins
  [117.2, -7.1], // continues south
  [118.0, -6.5], // partial recovery toward dest
  [119.4068, -5.1054],
];
