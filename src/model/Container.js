// Container – Composite pattern: the "composite" (owner: Jetik)
//
// A box or a pallet. It holds any StockItems: products, or other containers.
// getQuantity() and getValue() ask every child and add the answers up, so a
// pallet of boxes of products is counted by the same two calls as one product.
import { StockItem } from "./StockItem.js";

export class Container extends StockItem {
  constructor(label) {
    super();
    if (!label) {
      throw new Error("A box or pallet needs a label");
    }
    this.label = label;
    this.children = [];
  }

  add(item) {
    if (!(item instanceof StockItem)) {
      throw new Error("Only products, boxes and pallets can be packed");
    }
    if (item === this || (item instanceof Container && item.contains(this))) {
      throw new Error(`Cannot pack ${item.label} into ${this.label}: it would end up inside itself`);
    }
    if (this.children.includes(item)) {
      throw new Error(`That item is already in ${this.label}`);
    }
    this.children.push(item);
  }

  remove(item) {
    const index = this.children.indexOf(item);
    if (index === -1) {
      throw new Error(`That item is not in ${this.label}`);
    }
    this.children.splice(index, 1);
  }

  getChildren() {
    return [...this.children];
  }

  // True if item is anywhere inside this container, at any depth.
  contains(item) {
    return this.children.some(
      (child) => child === item || (child instanceof Container && child.contains(item))
    );
  }

  getQuantity() {
    return this.children.reduce((sum, child) => sum + child.getQuantity(), 0);
  }

  getValue() {
    return this.children.reduce((sum, child) => sum + child.getValue(), 0);
  }
}
