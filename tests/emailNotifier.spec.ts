import { EmailNotifier } from '../src/emailNotifier'
import { describe, test, expect } from 'vitest'
import { Order } from '../src/order'

describe("Pruebas de EmailNotifier", () => {
  let email = new EmailNotifier("pepe@ggmail")
  let orden = new Order("R2D2", "pending", ["figura"])
  
  test("Instancia", () => {
    expect(email).toBeInstanceOf(EmailNotifier)
  })

  test("Inicialización", () => {
    expect(email._email).toBe("pepe@ggmail")
  })

  test("Update", () => {
    expect(email.update(orden)).toBe(undefined)
  })
})