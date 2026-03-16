import { OrderManager } from "../src/orderManager";
import { describe, test, expect } from 'vitest'
import { Order } from "../src/order";
import { EmailNotifier } from "../src/emailNotifier";

describe("Pruebas de OrderManager", () => {
  let manager = new OrderManager();
  let orden = new Order("R2D2", "pending", ["figura"]);
  
  test("Instancia", () => {
    expect(new OrderManager()).toBeInstanceOf(OrderManager)
  })

  test("addOrder", () => {
    manager.addOrder(orden)
    expect(manager._orders).toStrictEqual([orden])
    expect(() => manager.addOrder(orden)).toThrow('El pedido con id {' + orden.id + '{ ya existe')
  })

  test("getOrder", () => {
    expect(manager.getOrder("R2D2")).toBe(orden)
    expect(manager.getOrder("R2D3")).toBe(undefined)
  })

  test("changeStatus", () => {
    manager.changeStatus("R2D2", "confirmed")
    expect(manager.getOrder("R2D2")?.status).toBe("confirmed")
    expect(() => manager.changeStatus("R2D3", "confirmed")).toThrow("Order no encontrada")
  })

  test("subscribe", () => {
    let email = new EmailNotifier("pepe@ggmail")
    manager.subscribe(email)
  })

  test("unsubscribe", () => {
    let email = new EmailNotifier("pepe@ggmail")
    manager.subscribe(email)
    manager.unsubscribe(email)
  })

  test("notify", () => {
    let email = new EmailNotifier("pepe@ggmail")
    manager.subscribe(email)
    //expect(manager.notify()).toBe("Mensaje enviado al correo")
  })
})