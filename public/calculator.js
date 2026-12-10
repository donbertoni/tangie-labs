export const defaults = Object.freeze({ rooms: 20, dailyRate: 500, occupancy: 70, days: 90, otaShare: 60, commission: 15, unanswered: 120, conversion: 10, nights: 3 });

const limits = { rooms: [1, 1000], dailyRate: [1, 100000], occupancy: [0, 100], days: [1, 366], otaShare: [0, 100], commission: [0, 100], unanswered: [0, 100000], conversion: [0, 100], nights: [1, 366] };

export function calculate(values) {
  const v = {};
  for (const [key, [min, max]] of Object.entries(limits)) {
    const raw = values[key];
    const n = Number(raw);
    if (raw === '' || raw == null || !Number.isFinite(n) || n < min || n > max) throw new RangeError(`Valor inválido: ${key}`);
    if (['rooms', 'days', 'unanswered', 'nights'].includes(key) && !Number.isInteger(n)) throw new RangeError(`Use um número inteiro: ${key}`);
    v[key] = n;
  }
  const occupiedNights = v.rooms * v.days * v.occupancy / 100;
  const revenue = occupiedNights * v.dailyRate;
  const otaRevenue = revenue * v.otaShare / 100;
  const commissions = otaRevenue * v.commission / 100;
  const availableNights = Math.max(0, v.rooms * v.days - occupiedNights);
  const requestedNights = v.unanswered * v.conversion / 100 * v.nights;
  const potentialNights = Math.min(availableNights, requestedNights);
  return { revenue, otaRevenue, commissions, directSavings: commissions * 0.1, potentialRevenue: potentialNights * v.dailyRate, capacityLimited: requestedNights > availableNights, period: v.days, values: v };
}

export const money = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
