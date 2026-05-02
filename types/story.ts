export type ActId =
  | "introduction"
  | "departure"
  | "gps-anomaly"
  | "temperature"
  | "seal"
  | "response"
  | "impact";

export type Act = {
  id: ActId;
  title: string;
  duration: number; // ms
};

export type SensorStatus = "normal" | "warning" | "critical";

export type SensorState = {
  hour: number;
  gps: {
    lat: number;
    lng: number;
    onRoute: boolean;
    deviationNm: number;
    status: SensorStatus;
  };
  temperature: {
    value: number;
    status: SensorStatus;
    cumulativeBreachMin: number;
  };
  seal: {
    intact: boolean;
    status: SensorStatus;
    brokenAt: string | null;
  };
};

export type BlockchainEvent = {
  id: string;
  timestamp: string;
  type: string;
  severity: "info" | "low" | "high" | "critical";
  details: string[];
  txHash: string;
  block?: number;
};

export type Actor = {
  name: string;
  role: string;
  description: string;
  walletAddress: string;
};
