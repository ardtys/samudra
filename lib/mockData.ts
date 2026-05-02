import type { Actor } from "@/types/story";

export const actors: Record<string, Actor> = {
  shipper: {
    name: "PT Bio Farma",
    role: "Shipper",
    description: "State-owned pharmaceutical, Bandung",
    walletAddress: "0x4a7f9b2c8e3d1a5f6b7c9d8e2f1a3b4c5d6e7f8a",
  },
  carrier: {
    name: "Samudra Nusantara Lines",
    role: "Carrier",
    description: "Container vessel MV Bahari",
    walletAddress: "0x9c2e4f8a1b3d5e7c9a2b4d6f8e1c3a5b7d9e2f4c",
  },
  consignee: {
    name: "Dinas Kesehatan Sulsel",
    role: "Consignee",
    description: "Provincial Health Office, Makassar",
    walletAddress: "0x2f8c4a6b1d3e5f7a9c2b4d6e8f1a3c5b7d9e2f4a",
  },
  insurer: {
    name: "Asuransi Jasindo",
    role: "Parametric Insurer",
    description: "Smart contract counterparty",
    walletAddress: "0x6b9d3e5f7a1c4e2b8d6f9a3c5e7b2d4f6a8c1e3b",
  },
};

export const shipment = {
  ebLTokenId: 4892014,
  containerId: "BIOF 4892014",
  cargoDescription: "12,000 doses temperature-controlled vaccine",
  declaredValue: 280000,
  currency: "USD",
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
  ebLHash:
    "0x7a3f8c4e2b9d1f6a8c3e5b7d2f4a6c8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f4c4e2",
  issuedBlock: 4829103,
};

// Pre-generated deterministic hashes; never randomized at render time.
export const txHashes = {
  ebLMint: "0x7a3f8c4e2b9d1f6a8c3e5b7d2f4a6c8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f4c",
  sealId: "0x9f3a4d2e8c1b6f7a5e3b9d2c4f8a1e7b3d5c9f2a4e8b6d1c3f5a7e9b2d4c6f8d1c",
  geofence: "0x4f2e6c1a8d3b9f5e7c2b4d6f1a8e3c5b9d2f4a6c8e1b3d5f7a9c4e2b8d6f1ab9",
  tempExcursion:
    "0x8a91c4e2b9d1f6a8c3e5b7d2f4a6c8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f3f0d",
  tamper:
    "0xe4c2f8a1b3d5e7c9a2b4d6f8e1c3a5b7d9e2f4c6a8e1b3d5f7a9c4e2b8d68b73",
  insurancePayout:
    "0x1c8d4a7f9b2c8e3d1a5f6b7c9d8e2f1a3b4c5d6e7f8a9c2e4f8a1b3d5e74e92",
  deliveryHold:
    "0x3a5f7e9c2b4d6f8e1a3c5b7d9e2f4c6a8e1b3d5f7a9c4e2b8d6f1a3c5e7bcd11",
  consigneeAlert:
    "0x5e7b9d2f4a6c8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f4c6a8e1b3d5f7a9c4abc",
  forensicArchive:
    "0x7c9a2b4d6e8f1a3c5b7d9e2f4c6a8e1b3d5f7a9c4e2b8d6f1a3c5e7b9d2f4eef",
  block: 4829401,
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
