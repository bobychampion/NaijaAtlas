import { NigeriaState, GeopoliticalZone } from '@/types'

export const nigeriaStates: NigeriaState[] = [
  { code: 'AB', name: 'Abia', capital: 'Umuahia', zone: 'South East', population: 3727300 },
  { code: 'AD', name: 'Adamawa', capital: 'Yola', zone: 'North East', population: 4653100 },
  { code: 'AK', name: 'Akwa Ibom', capital: 'Uyo', zone: 'South South', population: 5529300 },
  { code: 'AN', name: 'Anambra', capital: 'Awka', zone: 'South East', population: 5572900 },
  { code: 'BA', name: 'Bauchi', capital: 'Bauchi', zone: 'North East', population: 6910400 },
  { code: 'BY', name: 'Bayelsa', capital: 'Yenagoa', zone: 'South South', population: 2378300 },
  { code: 'BE', name: 'Benue', capital: 'Makurdi', zone: 'North Central', population: 5817600 },
  { code: 'BO', name: 'Borno', capital: 'Maiduguri', zone: 'North East', population: 5970900 },
  { code: 'CR', name: 'Cross River', capital: 'Calabar', zone: 'South South', population: 3866300 },
  { code: 'DE', name: 'Delta', capital: 'Asaba', zone: 'South South', population: 5663400 },
  { code: 'EB', name: 'Ebonyi', capital: 'Abakaliki', zone: 'South East', population: 2880400 },
  { code: 'ED', name: 'Edo', capital: 'Benin City', zone: 'South South', population: 4235600 },
  { code: 'EK', name: 'Ekiti', capital: 'Ado-Ekiti', zone: 'South West', population: 3270800 },
  { code: 'EN', name: 'Enugu', capital: 'Enugu', zone: 'South East', population: 4411100 },
  { code: 'FC', name: 'FCT', capital: 'Abuja', zone: 'North Central', population: 3564100 },
  { code: 'GO', name: 'Gombe', capital: 'Gombe', zone: 'North East', population: 3256960 },
  { code: 'IM', name: 'Imo', capital: 'Owerri', zone: 'South East', population: 5408800 },
  { code: 'JI', name: 'Jigawa', capital: 'Dutse', zone: 'North West', population: 5828200 },
  { code: 'KD', name: 'Kaduna', capital: 'Kaduna', zone: 'North West', population: 8252400 },
  { code: 'KN', name: 'Kano', capital: 'Kano', zone: 'North West', population: 13076900 },
  { code: 'KT', name: 'Katsina', capital: 'Katsina', zone: 'North West', population: 7831300 },
  { code: 'KE', name: 'Kebbi', capital: 'Birnin Kebbi', zone: 'North West', population: 4440100 },
  { code: 'KO', name: 'Kogi', capital: 'Lokoja', zone: 'North Central', population: 4473500 },
  { code: 'KW', name: 'Kwara', capital: 'Ilorin', zone: 'North Central', population: 3192900 },
  { code: 'LA', name: 'Lagos', capital: 'Ikeja', zone: 'South West', population: 14862100 },
  { code: 'NA', name: 'Nasarawa', capital: 'Lafia', zone: 'North Central', population: 2523400 },
  { code: 'NI', name: 'Niger', capital: 'Minna', zone: 'North Central', population: 5556300 },
  { code: 'OG', name: 'Ogun', capital: 'Abeokuta', zone: 'South West', population: 5217700 },
  { code: 'ON', name: 'Ondo', capital: 'Akure', zone: 'South West', population: 4671700 },
  { code: 'OS', name: 'Osun', capital: 'Osogbo', zone: 'South West', population: 4705600 },
  { code: 'OY', name: 'Oyo', capital: 'Ibadan', zone: 'South West', population: 7840900 },
  { code: 'PL', name: 'Plateau', capital: 'Jos', zone: 'North Central', population: 4200400 },
  { code: 'RI', name: 'Rivers', capital: 'Port Harcourt', zone: 'South South', population: 7303900 },
  { code: 'SO', name: 'Sokoto', capital: 'Sokoto', zone: 'North West', population: 4998100 },
  { code: 'TA', name: 'Taraba', capital: 'Jalingo', zone: 'North East', population: 3066800 },
  { code: 'YO', name: 'Yobe', capital: 'Damaturu', zone: 'North East', population: 3294100 },
  { code: 'ZA', name: 'Zamfara', capital: 'Gusau', zone: 'North West', population: 4515400 },
]

export const geopoliticalZones: GeopoliticalZone[] = [
  'North Central',
  'North East',
  'North West',
  'South East',
  'South South',
  'South West',
]

export function getStateByCode(code: string): NigeriaState | undefined {
  return nigeriaStates.find(state => state.code === code)
}

export function getStatesByZone(zone: GeopoliticalZone): NigeriaState[] {
  return nigeriaStates.filter(state => state.zone === zone)
}

export function getTotalPopulation(): number {
  return nigeriaStates.reduce((sum, state) => sum + (state.population || 0), 0)
}
