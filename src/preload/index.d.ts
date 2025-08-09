import { ElectronAPI } from '@electron-toolkit/preload'

interface Flower {
  id: number
  name: string
  price: number
  createdAt: number
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      saveFlowers: (
        flowers: Pick<Flower, 'name' | 'price'>[]
      ) => Promise<{ success: boolean; error?: string }>
      getInventory: () => Promise<{
        success: boolean
        data?: Flower[]
        error?: string
      }>
    }
  }
}
