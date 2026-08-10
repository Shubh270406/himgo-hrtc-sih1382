import { store } from '../data/store';
import { SustainabilityMetrics } from '../types';

export function calculateSustainabilityMetrics(): SustainabilityMetrics {
  const buses = store.getAllBuses();

  let electricCount = 0;
  let cngCount = 0;
  let dieselCount = 0;
  let bs6Count = 0;
  let bs4Count = 0;

  buses.forEach((bus) => {
    if (bus.fuelType === 'Electric') electricCount++;
    else if (bus.fuelType === 'CNG') cngCount++;
    else dieselCount++;

    if (bus.emissionStandard === 'Zero-Emission EV' || bus.emissionStandard === 'BS-VI') {
      bs6Count++;
    } else {
      bs4Count++;
    }
  });

  const total = buses.length || 1;
  const cleanFuelPct = Math.round(((electricCount + cngCount) / total) * 100);

  // CO2 savings estimate: ~45 tons CO2 saved per year per electric bus + ~15 tons per CNG bus
  const co2SavedTons = electricCount * 45 + cngCount * 15;

  return {
    totalBuses: total,
    electricBuses: electricCount,
    cngBuses: cngCount,
    dieselBuses: dieselCount,
    bs6Buses: bs6Count,
    bs4Buses: bs4Count,
    cleanFuelPercentage: cleanFuelPct,
    co2SavedTonsPerYear: co2SavedTons,
    depotBreakdown: [
      { depotName: 'Shimla ISBT Depot', total: 8, electric: 4, cng: 2, diesel: 2 },
      { depotName: 'Dharamshala Depot', total: 6, electric: 2, cng: 1, diesel: 3 },
      { depotName: 'Mandi Central Depot', total: 4, electric: 1, cng: 1, diesel: 2 },
      { depotName: 'Solan Depot', total: 2, electric: 0, cng: 1, diesel: 1 },
    ],
  };
}
