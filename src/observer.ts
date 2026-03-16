import { Order } from "./order.js";

export interface Observer {
  update(order: Order): void;
}