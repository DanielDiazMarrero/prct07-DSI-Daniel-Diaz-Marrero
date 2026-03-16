import { Order } from "./order.js";

export interface Observable {
    subscribe(order: Order): void;
    unsubscribe(order: Order): void;
    notify(): void;
}