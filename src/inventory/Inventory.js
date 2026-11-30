// Inventory – Observer pattern: the "subject" (owner: Eris)
//
// Keeps all products and changes their stock. After any change it notifies
// every subscribed StockObserver. It does not know what the observers do and
// has no reference to the view, which fixes Risk 1.
export class Inventory {
  constructor() {
    this.products = new Map();
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  addProduct(product) {
    if (this.products.has(product.sku)) {
      throw new Error(`Product ${product.sku} already exists`);
    }
    this.products.set(product.sku, product);
    this.#notify(product);
  }

  getProduct(sku) {
    const product = this.products.get(sku);
    if (!product) {
      throw new Error(`Unknown product ${sku}`);
    }
    return product;
  }

  getProducts() {
    return [...this.products.values()];
  }

  addStock(sku, qty) {
    if (qty <= 0) {
      throw new Error("Quantity must be more than 0");
    }
    const product = this.getProduct(sku);
    product.quantity += qty;
    this.#notify(product);
  }

  removeStock(sku, qty) {
    if (qty <= 0) {
      throw new Error("Quantity must be more than 0");
    }
    const product = this.getProduct(sku);
    if (qty > product.quantity) {
      throw new Error(`Only ${product.quantity} × ${sku} in stock`);
    }
    product.quantity -= qty;
    this.#notify(product);
  }

  #notify(product) {
    for (const observer of this.observers) {
      observer.onStockChanged(product);
    }
  }
}
