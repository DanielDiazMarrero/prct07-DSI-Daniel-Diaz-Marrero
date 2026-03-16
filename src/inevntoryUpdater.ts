import { Observer } from "./observer.js";
import { Order } from "./order.js";
import { OrderStatus } from "./orderStatus.js";

export class InventoryUpdater implements Observer {

  /**
   * Constructor de InventarioUpdater
   * @param inventory - Inventario
   */
  constructor(private inventory: string[]) {
    this.inventory = inventory
  }

  /**
   * Getter de inventario
   */
  get _inventory(): string[] {
    return this.inventory
  }

  /**
   * Método update de inventario
   * @param order Orden
   */
  update(order: Order): void {
    console.log("Inventario actualizado")
  }
}