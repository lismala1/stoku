# Stoku – class diagram of v1 (before the refactors)

Owner: Jetik Gjonbalaj · SWEN-383 Part 2

This is the **v1 code as it was built** on the `feat/v1-*` branches, before the three refactors.
It is the "before" side of our before/after evidence. The problems are marked in the notes.

```mermaid
classDiagram
  direction TB

  class StokuController {
    -inventory: Inventory
    -log: MovementLog
    -view: InventoryView
    -boxes: Map~string, Box~
    +addProduct(sku, name, qty, minLevel, unitPrice)
    +receiveDelivery(sku, qty)
    +shipOrder(sku, qty)
    +packIntoBox(label, sku)
    +refresh()
  }

  class InventoryView {
    +bind(controller)
    +render(products, boxes, logEntries)
    +showWarning(text)
    +showMessage(text, isError)
    +clearMessages()
  }

  class Inventory {
    -view: InventoryView
    -products: Map~string, Product~
    +addProduct(p: Product)
    +getProduct(sku) Product
    +getProducts() List~Product~
    +addStock(sku, qty)
    +removeStock(sku, qty)
  }

  class MovementLog {
    -entries: List~string~
    +record(text)
    +getEntries() List~string~
  }

  class Product {
    -sku: string
    -name: string
    -quantity: number
    -minLevel: number
    -unitPrice: number
    +getQuantity() number
    +getValue() number
  }

  class Box {
    -label: string
    -products: List~Product~
    +addProduct(p: Product)
    +getQuantity() number
    +getValue() number
  }

  StokuController --> Inventory
  StokuController --> MovementLog
  StokuController --> InventoryView
  StokuController o-- "0..*" Box
  Inventory --> InventoryView : showWarning()
  Inventory *-- "0..*" Product
  Box o-- "0..*" Product

  note for Inventory "Risk 1: the low-stock check is copied into<br>addProduct, addStock and removeStock,<br>and model code calls the view directly"
  note for MovementLog "Risk 2: entries are plain strings,<br>so a movement cannot be undone"
  note for Box "Holds only Products: a box cannot<br>go onto a pallet"
```
