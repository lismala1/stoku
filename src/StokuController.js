// StokuController – v1 (owner: Lis)
//
// Receives every user action from the view and delegates it.
// Known design risk (Risk 2): a movement changes the stock and then writes a
// line of text to the log in two separate steps, so it cannot be undone.
import { Product } from "./model/Product.js";
import { Box } from "./model/Box.js";

export class StokuController {
  constructor(inventory, log, view) {
    this.inventory = inventory;
    this.log = log;
    this.view = view;
    this.boxes = new Map(); // label -> Box
    this.view.bind(this);
  }

  addProduct(sku, name, qty, minLevel, unitPrice) {
    this.inventory.addProduct(new Product(sku, name, qty, minLevel, unitPrice));
    this.refresh();
  }

  receiveDelivery(sku, qty) {
    this.inventory.addStock(sku, qty);
    this.log.record(`Received ${qty} × ${sku}`);
    this.refresh();
  }

  shipOrder(sku, qty) {
    this.inventory.removeStock(sku, qty);
    this.log.record(`Shipped ${qty} × ${sku}`);
    this.refresh();
  }

  // v1 can only put a product into a box. A box cannot go onto a pallet.
  packIntoBox(label, sku) {
    const product = this.inventory.getProduct(sku);

    for (const box of this.boxes.values()) {
      if (box.products.includes(product)) {
        throw new Error(`${sku} is already packed in ${box.label}`);
      }
    }

    let box = this.boxes.get(label);
    if (!box) {
      box = new Box(label);
      this.boxes.set(label, box);
    }
    box.addProduct(product);
    this.refresh();
  }

  refresh() {
    this.view.render(
      this.inventory.getProducts(),
      [...this.boxes.values()],
      this.log.getEntries()
    );
  }
}
