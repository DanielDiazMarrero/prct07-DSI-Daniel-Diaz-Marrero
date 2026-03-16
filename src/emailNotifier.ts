import { Observer } from "./observer.js";
import { Order } from "./order.js";
import { OrderStatus } from "./orderStatus.js";

export class EmailNotifier implements Observer {

  /**
   * Constructor
   * @param email - Email para notificar
   */
  constructor(private email: string) {
    this.email = email
  }

  /**
   * Getter del email
   */
  get _email(): string {
    return this.email
  }

  /**
   * Método update de email
   * @param order Orden
   */
  update(order: Order): void {
    console.log("Mensaje enviado al correo")
  }
}