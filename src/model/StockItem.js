// StockItem – Composite pattern: the "component" (owner: Jetik)
//
// Anything that can be counted in the warehouse: a single Product (leaf) or a
// Container such as a box or pallet (composite). Code that works with stock
// calls getQuantity() and getValue() without asking which kind it has.
//
// JavaScript has no interfaces, so this is a base class whose methods throw.
// The UML shows it as an interface because that is its design role.
export class StockItem {
  getQuantity() {
    throw new Error("not implemented");
  }

  getValue() {
    throw new Error("not implemented");
  }
}
