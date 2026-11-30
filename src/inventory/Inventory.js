// Inventory – v1: keeps all products and changes their stock (owner: Eris)
//
// Known design risk (Risk 1, fixed later with Observer):
// the low-stock check is copied into every method that changes stock,
// and Inventory talks to the view directly to show the warning.
export class Inventory {
  constructor(view) {
    this.view = view;
    this.products = new Map();
  }

  addProduct(product) {
    if (this.products.has(product.sku)) {
      throw new Error(`Product ${product.sku} already exists`);
    }
    this.products.set(product.sku, product);

    if (product.quantity < product.minLevel) {
      this.view.showWarning(
        `Low stock: ${product.name} (${product.quantity} left, min ${product.minLevel})`
      );
    }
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

    if (product.quantity < product.minLevel) {
      this.view.showWarning(
        `Low stock: ${product.name} (${product.quantity} left, min ${product.minLevel})`
      );
    }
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

    if (product.quantity < product.minLevel) {
      this.view.showWarning(
        `Low stock: ${product.name} (${product.quantity} left, min ${product.minLevel})`
      );
    }
  }
}
