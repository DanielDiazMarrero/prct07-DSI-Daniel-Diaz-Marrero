import { Order } from '../src/order'
import { expect, describe, test } from 'vitest'

describe("Pruebas de Order", () => {
  let orden = new Order("R2D2", "pending", ["figura"])
  
  test("Instancia", () => {
    expect(new Order("R2D2", "pending", ["figura"])).toBeInstanceOf(Order)
  })

  test("Inicialización", () => {
    expect(orden.id).toBe("R2D2")
    expect(orden.status).toBe("pending")
    expect(orden.items).toStrictEqual(["figura"])
  })

  test("Update", () => {
    expect(orden.update(orden)).toBe(undefined)
  })
})