import Dexie, { type Table } from 'dexie'
import type { Profile, WeightEntry } from '../types'

class BodyTrackDB extends Dexie {
  profile!: Table<Profile, string>
  weights!: Table<WeightEntry, number>
  constructor() {
    super('BodyTrackDB')
    this.version(1).stores({
      profile: 'id',
      weights: '++id, date, createdAt'
    })
  }
}
export const db = new BodyTrackDB()

export const DEFAULT_PROFILE: Profile = {
  id: 'main',
  name: 'BodyTrack',
  age: 19,
  heightCm: 174,
  startingWeightKg: 99.98,
  startingWaistCm: 101,
  dailyCalories: 2600,
  proteinG: 180,
  carbsG: 301,
  fatG: 75,
  strengthSessionsPerWeek: 4,
  cardioSessionsPerWeek: 2
}

export async function ensureProfile(): Promise<Profile> {
  const current = await db.profile.get('main')
  if (current) return current
  await db.profile.add(DEFAULT_PROFILE)
  return DEFAULT_PROFILE
}