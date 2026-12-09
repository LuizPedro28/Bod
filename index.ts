export interface Profile {
  id: 'main'
  name: string
  age: number
  heightCm: number
  startingWeightKg: number
  startingWaistCm: number
  dailyCalories: number
  proteinG: number
  carbsG: number
  fatG: number
  strengthSessionsPerWeek: number
  cardioSessionsPerWeek: number
}
export interface WeightEntry {
  id?: number
  weightKg: number
  date: string
  note: string
  createdAt: string
}
export type Section = 'dashboard' | 'food' | 'progress' | 'activities' | 'reports' 