// Product – one kind of item kept in the warehouse (owner: Jetik)
export class Product {
  constructor(sku, name, quantity, minLevel, unitPrice) {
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
}
