// StokuController – GRASP Controller (owner: Lis)
//
// Receives every user action from the view and delegates it. It does not
// change stock itself: deliveries and orders become command objects that are
// run through MovementHistory, so every movement can be undone.
import { Product } from "./model/Product.js";
import { Container } from "./model/Container.js";
import { ReceiveDeliveryCommand } from "./commands/ReceiveDeliveryCommand.js";
import { ShipOrderCommand } from "./commands/ShipOrderCommand.js";

export class StokuController {
  constructor(inventory, history, view) {
    this.inventory = inventory;
    this.history = history;
    this.view = view;
    this.containers = new Map(); // label -> Container
    this.view.bind(this);
  }

  addProduct(sku, name, qty, minLevel, unitPrice) {
    this.inventory.addProduct(new Product(sku, name, qty, minLevel, unitPrice));
    this.refresh();
  }

  receiveDelivery(sku, qty) {
    this.history.run(new ReceiveDeliveryCommand(this.inventory, sku, qty));
    this.refresh();
  }

  shipOrder(sku, qty) {
    this.history.run(new ShipOrderCommand(this.inventory, sku, qty));
    this.refresh();
  }

  // itemKey is a product SKU or the label of an existing box/pallet.
  // The same call packs a product into a box and a box onto a pallet,
  // because both are StockItems (Composite).
  packIntoContainer(label, itemKey) {
    const item = this.#findItem(itemKey);

    for (const container of this.containers.values()) {
      if (container.getChildren().includes(item)) {
        throw new Error(`${itemKey} is already packed in ${container.label}`);
      }
    }

    let target = this.containers.get(label);
    const isNew = !target;
    if (isNew) {
      target = new Container(label);
    }
    target.add(item); // throws before anything is saved if the packing is not allowed
    if (isNew) {
      this.containers.set(label, target);
    }
    this.refresh();
  }

  undoLast() {
    if (!this.history.undoLast()) {
      this.view.showMessage("Nothing to undo");
    }
    this.refresh();
  }

  refresh() {
    this.view.render(
      this.inventory.getProducts(),
      [...this.containers.values()],
      this.history.getEntries()
    );
  }

  #findItem(key) {
    return this.containers.get(key) ?? this.inventory.getProduct(key);
  }
}
