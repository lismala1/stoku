// InventoryView – draws the page and passes user actions to the controller (owner: Lis)
//
// The view holds no business logic. It reads values from the forms, calls one
// controller method, and draws whatever it is given in render().

const TEMPLATE = `
  <section class="messages" aria-live="polite"></section>

  <section class="forms">
    <form id="add-form">
      <h2>Add product</h2>
      <input name="sku" placeholder="SKU" required />
      <input name="name" placeholder="Name" required />
      <input name="qty" type="number" min="0" placeholder="Qty" required />
      <input name="min" type="number" min="0" placeholder="Min level" required />
      <input name="price" type="number" min="0" step="0.01" placeholder="Unit price" required />
      <button type="submit">Add</button>
    </form>

    <form id="move-form">
      <h2>Stock movement</h2>
      <input name="sku" placeholder="SKU" list="item-keys" required />
      <input name="qty" type="number" min="1" placeholder="Qty" required />
      <button type="submit" value="receive">Receive delivery</button>
      <button type="submit" value="ship">Ship order</button>
    </form>

    <form id="pack-form">
      <h2>Pack</h2>
      <input name="item" placeholder="SKU or box label" list="item-keys" required />
      <input name="label" placeholder="into box / pallet" required />
      <button type="submit">Pack</button>
    </form>
  </section>

  <datalist id="item-keys"></datalist>

  <section>
    <h2>Stock</h2>
    <table id="products">
      <thead><tr><th>SKU</th><th>Name</th><th>Qty</th><th>Min</th><th>Unit price</th><th>Value</th></tr></thead>
      <tbody></tbody>
    </table>
  </section>

  <section>
    <h2>Boxes and pallets</h2>
    <table id="containers">
      <thead><tr><th>Label</th><th>Contains</th><th>Units</th><th>Value</th></tr></thead>
      <tbody></tbody>
    </table>
  </section>

  <section>
    <h2>Movement history</h2>
    <button id="undo-btn" type="button">Undo last movement</button>
    <ol id="history"></ol>
  </section>
`;

function money(amount) {
  return `${amount.toFixed(2)} €`;
}

function row(cells, className) {
  const tr = document.createElement("tr");
  if (className) tr.className = className;
  for (const text of cells) {
    const td = document.createElement("td");
    td.textContent = text;
    tr.appendChild(td);
  }
  return tr;
}

export class InventoryView {
  constructor(root) {
    this.root = root;
    this.root.innerHTML = TEMPLATE;
    this.messages = root.querySelector(".messages");
    this.productRows = root.querySelector("#products tbody");
    this.containerRows = root.querySelector("#containers tbody");
    this.historyList = root.querySelector("#history");
    this.itemKeys = root.querySelector("#item-keys");
  }

  bind(controller) {
    const addForm = this.root.querySelector("#add-form");
    addForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const f = addForm.elements;
      this.#handle(() =>
        controller.addProduct(
          f.sku.value.trim(),
          f.name.value.trim(),
          Number(f.qty.value),
          Number(f.min.value),
          Number(f.price.value)
        )
      );
      addForm.reset();
    });

    const moveForm = this.root.querySelector("#move-form");
    moveForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const sku = moveForm.elements.sku.value.trim();
      const qty = Number(moveForm.elements.qty.value);
      if (event.submitter.value === "receive") {
        this.#handle(() => controller.receiveDelivery(sku, qty));
      } else {
        this.#handle(() => controller.shipOrder(sku, qty));
      }
    });

    const packForm = this.root.querySelector("#pack-form");
    packForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const label = packForm.elements.label.value.trim();
      const itemKey = packForm.elements.item.value.trim();
      this.#handle(() => controller.packIntoContainer(label, itemKey));
    });

    this.root
      .querySelector("#undo-btn")
      .addEventListener("click", () => this.#handle(() => controller.undoLast()));
  }

  render(products, containers, history) {
    this.productRows.replaceChildren(
      ...products.map((p) =>
        row(
          [p.sku, p.name, p.getQuantity(), p.minLevel, money(p.unitPrice), money(p.getValue())],
          p.isLowStock() ? "low" : ""
        )
      )
    );

    this.containerRows.replaceChildren(
      ...containers.map((c) =>
        row([
          c.label,
          c.getChildren().map((child) => child.label ?? child.sku).join(", ") || "(empty)",
          c.getQuantity(),
          money(c.getValue()),
        ])
      )
    );

    this.historyList.replaceChildren(
      ...history.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );

    const keys = [...products.map((p) => p.sku), ...containers.map((c) => c.label)];
    this.itemKeys.replaceChildren(
      ...keys.map((key) => {
        const option = document.createElement("option");
        option.value = key;
        return option;
      })
    );
  }

  showWarning(product) {
    this.#addMessage(
      `Low stock: ${product.name} (${product.getQuantity()} left, min ${product.minLevel})`,
      "warning"
    );
  }

  showMessage(text, isError = false) {
    this.#addMessage(text, isError ? "error" : "info");
  }

  clearMessages() {
    this.messages.replaceChildren();
  }

  #addMessage(text, kind) {
    const p = document.createElement("p");
    p.className = kind;
    p.textContent = text;
    this.messages.appendChild(p);
  }

  // Every user action goes through here: old messages are cleared, and an
  // error thrown by the model is shown instead of crashing the page.
  #handle(action) {
    this.clearMessages();
    try {
      action();
    } catch (error) {
      this.showMessage(error.message, true);
    }
  }
}
