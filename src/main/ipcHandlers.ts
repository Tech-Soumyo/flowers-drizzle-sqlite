import { db } from './db'
import { flowers, type Flower, type NewFlower } from './db/schema'

export async function saveFlowers(
  _: Electron.IpcMainInvokeEvent,
  newFlowers: NewFlower[]
): Promise<{ success: boolean; error?: string }> {
  try {
    // Basic validation
    if (!Array.isArray(newFlowers) || newFlowers.length === 0) {
      throw new Error('Invalid data. Expected an array of flowers.')
    }

    const dataToSave = newFlowers.map((flower) => {
      if (!flower.name || typeof flower.price !== 'number') {
        throw new Error('Each flower must have a name and a numeric price.')
      }
      return { name: flower.name, price: flower.price }
    })

    await db.insert(flowers).values(dataToSave)

    console.log(`Successfully saved ${dataToSave.length} flowers.`)
    return { success: true }
  } catch (error) {
    console.error('Error saving flowers:', error)
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred'
    return { success: false, error: errorMessage }
  }
}

export async function getInventory(): Promise<{
  success: boolean
  data?: Flower[]
  error?: string
}> {
  try {
    const inventory = await db.query.flowers.findMany()
    return { success: true, data: inventory }
  } catch (error) {
    console.error('Error fetching inventory:', error)
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred'
    return { success: false, error: errorMessage }
  }
}
