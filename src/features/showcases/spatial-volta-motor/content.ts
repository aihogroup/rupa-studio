export const variants = [
  { id: "standar", name: "Volta S", battery: 60, efficiency: 6.6, dcPeak: 120, price: 589_000_000, zeroTo100: 7.9 },
  { id: "jauh", name: "Volta LR", battery: 82, efficiency: 6.4, dcPeak: 170, price: 729_000_000, zeroTo100: 6.4 },
  { id: "performa", name: "Volta P", battery: 82, efficiency: 5.6, dcPeak: 170, price: 849_000_000, zeroTo100: 3.9 },
] as const;

export type VariantId = (typeof variants)[number]["id"];

export const styles = [
  { id: "eco", label: "Eco", factor: 1.12 },
  { id: "normal", label: "Normal", factor: 1 },
  { id: "sport", label: "Sport", factor: 0.82 },
] as const;

export type DriveStyle = (typeof styles)[number]["id"];

/**
 * Estimated range (km): battery kWh × km/kWh × style factor × AC penalty ×
 * temperature penalty. Pure so it can be unit-tested.
 */
export function estimateRange(battery: number, efficiency: number, styleFactor: number, ac: boolean, tempC: number) {
  const acFactor = ac ? 0.93 : 1;
  const tempFactor = tempC > 32 ? 0.95 : 1;
  return Math.round(battery * efficiency * styleFactor * acFactor * tempFactor);
}

/** Minutes to charge 10→80% at DC with a simple taper model. */
export function chargeMinutes(battery: number, dcPeak: number) {
  const energy = battery * 0.7;
  const avgPower = dcPeak * 0.72;
  return Math.round((energy / avgPower) * 60);
}

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
