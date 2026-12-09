import { db } from './db'
import type { WeightEntry } from '../types'

export async function listWeights(): Promise<WeightEntry[]> {
  return db.weights.orderBy('date').toArray()
}
export async function saveWeight(entry: WeightEntry): Promise<number> {
  if (!Number.isFinite(entry.weightKg) || entry.weightKg < 20 || entry.weightKg > 500) throw new Error('Informe um peso válido entre 20 e 500 kg.')
  if (!entry.date || Number.isNaN(Date.parse(entry.date))) throw new Error('Informe uma data válida.')
  if (entry.id === undefined) return db.weights.add(entry)
  const exists = await db.weights.get(entry.id)
  if (!exists) throw new Error('Este registro não existe mais. Atualize a lista e tente novamente.')
  await db.weights.update(entry.id, entry)
  return entry.id
}
export async function deleteWeight(id: number): Promise<void> {
  if (!(await db.weights.get(id))) throw new Error('Registro não encontrado.')
  await db.weights.delete(id)
}