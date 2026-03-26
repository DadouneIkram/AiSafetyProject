export type TAlert = {
  type:
    | "noHelmet"
    | "noVest"
    | "bareArms"
    | "person"
    | "gloves"
    | "helmet"
    | "vest"
    | "shoes";
  coordinates: { xmin: number; ymin: number; xmax: number; ymax: number };
};

export type TCamera = {
  id: string;
  name: string;
  type: string;
  username: string;
  password: string;
  url: string;
  resolution: number;
  rtspUrl: string;
};

export type TCameraStream = {
  name: string;
  ip: string;
  timestamp: Date;
  video: string;
  alerts: TAlert[];
};

export type TWorker = {
  id: string;
  fullName: string;
  startDate: string;
  phoneNumber: string;
  workArea: string;
  role: string;
  schedule: string;
};