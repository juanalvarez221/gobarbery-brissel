export function getCancelWindowHours(): number {
  return Number(process.env.CANCEL_WINDOW_HOURS ?? 24);
}

export function getPenaltyPercentage(): number {
  return Number(process.env.PENALTY_PERCENTAGE ?? 50);
}
