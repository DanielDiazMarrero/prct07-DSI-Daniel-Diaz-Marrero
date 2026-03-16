import { Observable } from "./observable.js";
import { Order } from "./order.js";
import { OrderStatus } from "./orderStatus.js";
import { Observer } from "./observer.js";

export class OrderManager implements Observable {
  private orders: Order[] = [];
  private subscribers: Observer[] = [];

  /**
   * Getter de orders
   */
  get _orders(): Order[] {
    return this.orders
  }

  /**
   * Método para suscribirse
   * @param observer - Observer que se suscribe
   */
  subscribe(observer: Observer) {
    if (this.subscribers.includes(observer)) {
      throw new Error('The observer had already been subscribed');
    } else {
      this.subscribers.push(observer);
    }
  }

  /**
   * Método para dejar de estar suscrito
   * @param observer - Observer que deja de estar suscrito
   */
  unsubscribe(observer: Observer) {
    const index = this.subscribers.indexOf(observer);
    if (index === -1) {
      throw new Error('The observer has not been subscribed');
    } else {
      this.subscribers.splice(index, 1);
    }
  }

  /**
   * Método de notificación
   */
  notify() {
    this.subscribers.forEach((observer) => observer.update(this._orders[0]));
  }


  /**
   *  Método para añadir una orden
   * @param order - Orden añadida
   */
  addOrder(order: Order): void {
    for (let i = 0; i < this.orders.length; i++) {
      if (order.id == this.orders[i].id) {
        throw new Error('El pedido con id {' + order.id + '{ ya existe')
      }
    }

    this.orders.push(order);
  }

  /**
   * Método para buscar una orden
   * @param id - Id de la orden a buscar
   * @returns 
   */
  getOrder(id: string): Order | undefined {
    for (let i = 0; i < this.orders.length; i++) {
        if (id == this.orders[i].id) {
          return this.orders[i];
        }
    }
    return undefined
  }

  /**
   * Método par acambiar el estado de una orden
   * @param id - Id de la orden a cambiar estado
   * @param newStatus - Nuevo estado
   */
  changeStatus(id: string, newStatus: OrderStatus): void {
    let changed: boolean = false;
    for (let i = 0; i < this.orders.length; i++) {
        if (id == this.orders[i].id) {
          this.orders[i].status = newStatus
          this.orders[i].update(this.orders[i]);  // Update
          changed = true
        }
    }

    if (!changed) {
      throw new Error("Order no encontrada")
    }
  }

}