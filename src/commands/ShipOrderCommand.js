// ShipOrderCommand – Command pattern: a "concrete command" (owner: Mal)
//
// An order out. execute() removes the stock, undo() puts it back.
import { StockCommand } from "./StockCommand.js";

export class ShipOrderCommand extends StockCommand {
  constructor(inventory, sku, qty) {
    super();
    this.inventory = inventory;
    this.sku = sku;
    this.qty = qty;
  }

  execute() {
    this.inventory.removeStock(this.sku, this.qty);
  }

  undo() {
    this.inventory.addStock(this.sku, this.qty);
  }

  describe() {
    return `Shipped ${this.qty} × ${this.sku}`;
  }
}
