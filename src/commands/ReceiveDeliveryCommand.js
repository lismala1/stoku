// ReceiveDeliveryCommand – Command pattern: a "concrete command" (owner: Mal)
//
// A delivery in. execute() adds the stock, undo() takes the same amount out.
// Inventory is the "receiver": the object that really does the work.
import { StockCommand } from "./StockCommand.js";

export class ReceiveDeliveryCommand extends StockCommand {
  constructor(inventory, sku, qty) {
    super();
    this.inventory = inventory;
    this.sku = sku;
    this.qty = qty;
  }

  execute() {
    this.inventory.addStock(this.sku, this.qty);
  }

  undo() {
    this.inventory.removeStock(this.sku, this.qty);
  }

  describe() {
    return `Received ${this.qty} × ${this.sku}`;
  }
}
