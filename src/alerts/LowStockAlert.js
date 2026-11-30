// LowStockAlert – Observer pattern: a "concrete observer" (owner: Eris)
//
// The only place in the app that decides whether to warn about low stock.
// A new reaction (an e-mail to the manager, a reorder list) would be a new
// StockObserver class, with no change to Inventory.
import { StockObserver } from "./StockObserver.js";

export class LowStockAlert extends StockObserver {
  constructor(view) {
    super();
    this.view = view;
  }

  onStockChanged(product) {
    if (product.isLowStock()) {
      this.view.showWarning(product);
    }
  }
}
