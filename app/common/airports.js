// Offline airport library: OurAirports open data (public domain),
// filtered to scheduled-service airports with IATA codes (3,244 entries).
// Rows: [iata, city, name, country, lat, lon]
import rows from './airports.json'
export const AIRPORTS = rows.map(r => ({ iata:r[0], city:r[1], name:r[2], country:r[3], lat:r[4], lon:r[5] }))
export function searchAirports(q) {
  const s = (q || '').trim().toLowerCase()
  if (!s) return AIRPORTS.filter(a => ['JFK','LAX','LHR','ORD','ATL','SFO','MIA','DFW'].includes(a.iata))
  return AIRPORTS.filter(a => a.iata.toLowerCase().startsWith(s) ||
    a.city.toLowerCase().includes(s) || a.name.toLowerCase().includes(s)).slice(0, 30)
}
