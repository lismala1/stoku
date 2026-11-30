// Box – v1: a box can only hold products (owner: Jetik)
//
// Known limitation (planned for the Composite refactor):
// a box cannot go inside another box or onto a pallet, because it only
// accepts Product objects. A pallet would need its own class with the same
// loops written again for boxes.
import { Product } from "./Product.js";

export class Box {
  constructor(label) {
    this.label = label;
    this.products = [];
  }

  addProduct(product) {
    if (!(product instanceof Product)) {
      throw new Error("A box can only hold products");
    }
    if (this.products.includes(product)) {
      throw new Error(`${product.sku} is already in ${this.label}`);
    }
    this.products.push(product);
  }

  getQuantity() {
    let total = 0;
    for (const product of this.products) {
      total += product.quantity;
    }
    return total;
  }

  getValue() {
    let total = 0;
    for (const product of this.products) {
      total += product.quantity * product.unitPrice;
    }
    return total;
  }
}
