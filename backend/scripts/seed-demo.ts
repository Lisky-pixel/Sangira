/**
 * Idempotent demo seed — admin, verified donor, and verified NGO for graders.
 *
 * Reads MONGODB_URI (and other backend env) from backend/.env via config.
 * Run against Atlas: set MONGODB_URI to the production cluster, then:
 *
 *   npm run seed:demo
 */
import mongoose from 'mongoose'
import { config } from '../src/config/env.js'
import {
  DEMO_ADMIN,
  DEMO_DONOR,
  DEMO_NGO,
  DEMO_SEED_PASSWORD,
} from '../src/constants/demo-seed.js'
import {
  ACCOUNT_STATUS,
  ROLES,
  VERIFICATION_STATUS,
} from '../src/constants/enums.js'
import { TRANSPORT_MODE } from '../src/constants/transport-mode.js'
import { Admin, Donor, Ngo, User } from '../src/models/user.js'
import { geocodeAddress } from '../src/services/geocoding/geocode-address.js'

type SeedOutcome = 'created' | 'skipped'

type DemoAccountSummary = {
  role: string
  email: string
  password: string
  outcome: SeedOutcome
  accountStatus: string
  verificationStatus?: string
}

async function buildGeoLocation(address: string) {
  const trimmed = address.trim()
  const geocoded = await geocodeAddress(trimmed)

  if (!geocoded) {
    return { address: trimmed }
  }

  return {
    type: 'Point' as const,
    coordinates: [geocoded.lng, geocoded.lat] as [number, number],
    address: trimmed,
  }
}

async function ensureDemoAdmin(): Promise<DemoAccountSummary> {
  const existing = await Admin.findOne({ email: DEMO_ADMIN.email })
    .select('email accountStatus')
    .lean()

  if (existing) {
    return {
      role: ROLES.ADMIN,
      email: existing.email,
      password: DEMO_SEED_PASSWORD,
      outcome: 'skipped',
      accountStatus: existing.accountStatus,
    }
  }

  const admin = await Admin.create({
    email: DEMO_ADMIN.email,
    passwordHash: DEMO_SEED_PASSWORD,
    role: ROLES.ADMIN,
    name: DEMO_ADMIN.name,
    accountStatus: ACCOUNT_STATUS.ACTIVE,
  })

  return {
    role: ROLES.ADMIN,
    email: admin.email,
    password: DEMO_SEED_PASSWORD,
    outcome: 'created',
    accountStatus: admin.accountStatus,
  }
}

async function ensureDemoDonor(): Promise<DemoAccountSummary> {
  const existing = await Donor.findOne({ email: DEMO_DONOR.email })
    .select('email accountStatus verification.status')
    .lean()

  if (existing) {
    return {
      role: ROLES.DONOR,
      email: existing.email,
      password: DEMO_SEED_PASSWORD,
      outcome: 'skipped',
      accountStatus: existing.accountStatus,
      verificationStatus: existing.verification?.status,
    }
  }

  const now = new Date()
  const pickupLocation = await buildGeoLocation(DEMO_DONOR.pickupAddress)

  const donor = await Donor.create({
    email: DEMO_DONOR.email,
    passwordHash: DEMO_SEED_PASSWORD,
    role: ROLES.DONOR,
    phone: DEMO_DONOR.phone,
    organisationName: DEMO_DONOR.organisationName,
    contactName: DEMO_DONOR.contactName,
    pickupAddress: DEMO_DONOR.pickupAddress,
    pickupLocation,
    accountStatus: ACCOUNT_STATUS.ACTIVE,
    termsAcceptedAt: now,
    verification: {
      status: VERIFICATION_STATUS.APPROVED,
      submittedAt: now,
      reviewedAt: now,
      documents: [],
    },
  })

  return {
    role: ROLES.DONOR,
    email: donor.email,
    password: DEMO_SEED_PASSWORD,
    outcome: 'created',
    accountStatus: donor.accountStatus,
    verificationStatus: donor.verification?.status,
  }
}

async function ensureDemoNgo(): Promise<DemoAccountSummary> {
  const existing = await Ngo.findOne({ email: DEMO_NGO.email })
    .select('email accountStatus verification.status')
    .lean()

  if (existing) {
    return {
      role: ROLES.NGO,
      email: existing.email,
      password: DEMO_SEED_PASSWORD,
      outcome: 'skipped',
      accountStatus: existing.accountStatus,
      verificationStatus: existing.verification?.status,
    }
  }

  const now = new Date()
  const serviceLocation = await buildGeoLocation(DEMO_NGO.serviceAddress)

  const ngo = await Ngo.create({
    email: DEMO_NGO.email,
    passwordHash: DEMO_SEED_PASSWORD,
    role: ROLES.NGO,
    phone: DEMO_NGO.phone,
    organisationName: DEMO_NGO.organisationName,
    contactName: DEMO_NGO.contactName,
    registrationNumber: DEMO_NGO.registrationNumber,
    dailyCapacity: DEMO_NGO.dailyCapacity,
    sector: DEMO_NGO.sector,
    transportAvailable: true,
    transport: {
      hasOwnTransport: true,
      mode: TRANSPORT_MODE.VAN,
    },
    serviceLocation,
    accountStatus: ACCOUNT_STATUS.ACTIVE,
    termsAcceptedAt: now,
    verification: {
      status: VERIFICATION_STATUS.APPROVED,
      submittedAt: now,
      reviewedAt: now,
      documents: [],
    },
  })

  return {
    role: ROLES.NGO,
    email: ngo.email,
    password: DEMO_SEED_PASSWORD,
    outcome: 'created',
    accountStatus: ngo.accountStatus,
    verificationStatus: ngo.verification?.status,
  }
}

function printSummary(accounts: DemoAccountSummary[]) {
  console.log('\nDemo seed complete\n')
  console.log(`Password (all roles): ${DEMO_SEED_PASSWORD}\n`)

  for (const account of accounts) {
    const action =
      account.outcome === 'created' ? 'created' : 'already exists (skipped)'
    console.log(`${account.role.toUpperCase()} — ${action}`)
    console.log(`  Email:    ${account.email}`)
    console.log(`  Password: ${account.password}`)
    console.log(`  accountStatus: ${account.accountStatus}`)
    if (account.verificationStatus) {
      console.log(`  verification.status: ${account.verificationStatus}`)
    }
    console.log('')
  }
}

async function seedDemo(): Promise<void> {
  await mongoose.connect(config.MONGODB_URI)

  const totalUsers = await User.countDocuments()
  console.log(`Connected to MongoDB (${totalUsers} user(s) in database)`)

  const accounts = [
    await ensureDemoAdmin(),
    await ensureDemoDonor(),
    await ensureDemoNgo(),
  ]

  printSummary(accounts)

  await mongoose.disconnect()
}

seedDemo().catch((error: unknown) => {
  console.error('Demo seed failed:', error)
  void mongoose.disconnect()
  process.exit(1)
})
