// Product – Composite pattern: the "leaf" (owner: Jetik)
import { StockItem } from "./StockItem.js";

export class Product extends StockItem {
  constructor(sku, name, quantity, minLevel, unitPrice) {
    super();
    if (!sku || !name) {
      throw new Error("A product needs a SKU and a name");
    }
    if (quantity < 0 || minLevel < 0 || unitPrice < 0) {
      throw new Error("Quantity, minimum level and price cannot be negative");
    }
    this.sku = sku;
    this.name = name;
    this.quantity = quantity;
    this.minLevel = minLevel;
    this.unitPrice = unitPrice;
  }

  getQuantity() {
    return this.quantity;
  }

  getValue() {
    return this.quantity * this.unitPrice;
  }

  // The one place that defines "low stock". LowStockAlert asks this instead of
  // repeating the comparison.
  isLowStock() {
    return this.quantity < this.minLevel;
  }
}
