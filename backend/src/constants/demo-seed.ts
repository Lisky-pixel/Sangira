import { NGO_SECTOR } from './enums.js'

/** Shared password for all demo accounts — printed by `npm run seed:demo`. */
export const DEMO_SEED_PASSWORD = '@Password123' as const

export const DEMO_ADMIN = {
  email: 'demo-admin@sangira.app',
  name: 'Demo Administrator',
} as const

export const DEMO_DONOR = {
  email: 'demo-donor@sangira.app',
  organisationName: 'Demo Kitchen Kigali',
  contactName: 'Jean Mukamana',
  phone: '+250788100001',
  pickupAddress: 'Kigali City Tower, KN 2 Ave, Kigali, Rwanda',
} as const

export const DEMO_NGO = {
  email: 'demo-ngo@sangira.app',
  organisationName: 'Demo Hope Centre',
  contactName: 'Marie Uwase',
  phone: '+250788100002',
  registrationNumber: 'DEMO-NGO-001',
  dailyCapacity: 75,
  serviceAddress: 'Kigali Convention Centre, KG 2 Roundabout, Kigali, Rwanda',
  sector: NGO_SECTOR.COMMUNITY_CENTRE,
} as const
