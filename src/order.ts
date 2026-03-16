import { Observable } from "./observable.js";
import { Observer } from "./observer.js";
import { OrderStatus } from "./orderStatus.js";

export class Order {
  id: string;
  status: OrderStatus;
  items: string[]

  /**
   * Constructor de la clase
   * @param id - Id de la orde
   * @param status - Estado de la orde
   * @param items - Items de la orden
   */
  constructor(id: string, status: OrderStatus, items: string[]) {
   this.id = id;
   this.status = status;
   this.items = items;
  }

  /**
   * Lanza un mnsaje de actualización
   * @param order - Orden actualizada
   */
  update(order: Order): void {
    console.log("Se ha actualizado la orden")
  }
};