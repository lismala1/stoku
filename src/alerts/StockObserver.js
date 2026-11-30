// StockObserver – Observer pattern: the "observer" interface (owner: Eris)
//
// Anything that wants to react when stock changes. Inventory calls
// onStockChanged(product) on every subscribed observer.
// JavaScript has no interfaces, so this is a base class whose method throws.
export class StockObserver {
  onStockChanged(product) {
    throw new Error("not implemented");
  }
}
