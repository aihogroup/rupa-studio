/** PLN household tariff (approx., Rp/kWh) and Indonesian solar yield assumptions. */
export const TARIFF = 1_445;
export const YIELD_PER_KWP_MONTH = 120; // kWh per kWp per month (≈4 peak sun hours)
export const COST_PER_KWP = 13_500_000;
export const M2_PER_KWP = 5.5;
export const CO2_PER_KWH = 0.87; // kg CO₂ per kWh grid electricity

/**
 * Pure sizing: cover `share` of the bill, limited by usable roof area.
 * Returns system size, monthly savings, payback years and yearly CO₂ avoided.
 */
export function solarPlan(monthlyBill: number, roofM2: number, share: number) {
  const kwhMonth = monthlyBill / TARIFF;
  const wantedKwp = (kwhMonth * share) / YIELD_PER_KWP_MONTH;
  const maxKwp = roofM2 / M2_PER_KWP;
  const kwp = Math.max(0.5, Math.floor(Math.min(wantedKwp, maxKwp) * 2) / 2); // never exceed the roof
  const producedMonth = kwp * YIELD_PER_KWP_MONTH;
  const savingMonth = Math.min(monthlyBill, producedMonth * TARIFF);
  const cost = kwp * COST_PER_KWP;
  return {
    kwp,
    panels: Math.ceil((kwp * 1000) / 550),
    savingMonth: Math.round(savingMonth),
    cost,
    payback: savingMonth > 0 ? cost / (savingMonth * 12) : Infinity,
    co2Year: Math.round(producedMonth * 12 * CO2_PER_KWH),
    roofLimited: wantedKwp > maxKwp,
  };
}

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
