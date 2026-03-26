import { TAlert } from "../../types/home";

export const formatTimestamp = (timestamp: Date): string => {
  const day = timestamp.getDate();
  const month = timestamp.getMonth() + 1;
  const year = timestamp.getFullYear();

  let hours = timestamp.getHours();
  const mins = timestamp.getMinutes();
  const meridiem = hours < 12 ? "AM" : "PM";

  hours = hours % 12 || 12;

  const dd = day < 10 ? `0${day}` : `${day}`;
  const mm = month < 10 ? `0${month}` : `${month}`;
  const mi = mins < 10 ? `0${mins}` : `${mins}`;

  return `${dd}-${mm}-${year}-${hours}:${mi}${meridiem}`;
};

export const getAlertsSummary = (
  alerts: TAlert[]
): {
  noHelmet: number;
  noVest: number;
  bareArms: number;
} => {
  const summary = {
    noHelmet: 0,
    noVest: 0,
    bareArms: 0,
  };

  alerts.map((alert) => {
    if (["noHelmet", "noVest", "bareArms"].includes(alert.type)) {
      summary[alert.type as "noHelmet" | "noVest" | "bareArms"] += 1;
    }
  });

  return summary;
};
