import { InventoryUpdater} from '../src/inevntoryUpdater'
import { describe, test, expect } from 'vitest'
import { Order } from '../src/order'

describe("Pruebas de InvntoryUpdater", () => {
    let inventory = new InventoryUpdater([])
    let orden = new Order("R2D2", "pending", ["figura"])

    test("Instancia", () => {
        expect(inventory).toBeInstanceOf(InventoryUpdater)
    })

    test("Inicialización", () => {
        expect(inventory._inventory).toStrictEqual([])
    })

    test("Update", () => {
        expect(inventory.update(orden)).toBe(undefined)
    })
})