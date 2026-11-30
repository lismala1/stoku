# Stoku – class diagram (final, matches the code)

Owner: Jetik Gjonbalaj · SWEN-383 Part 2

This is the design **as it is in the code after the three refactors** (`src/`). The Part 1 draft
is in the history of this file; the v1 code before the refactors is in `class-diagram-v1.md`.

```mermaid
classDiagram
  direction TB

  class StokuController {
    -inventory: Inventory
    -history: MovementHistory
    -view: InventoryView
    -containers: Map~string, Container~
    +addProduct(sku, name, qty, minLevel, unitPrice)
    +receiveDelivery(sku, qty)
    +shipOrder(sku, qty)
    +packIntoContainer(label, itemKey)
    +undoLast()
    +refresh()
    -findItem(key) StockItem
  }

  class InventoryView {
    +bind(controller)
    +render(products, containers, history)
    +showWarning(p: Product)
    +showMessage(text, isError)
    +clearMessages()
  }

  class Inventory {
    -products: Map~string, Product~
    -observers: List~StockObserver~
    +subscribe(o: StockObserver)
    +unsubscribe(o: StockObserver)
    +addProduct(p: Product)
    +getProduct(sku) Product
    +getProducts() List~Product~
    +addStock(sku, qty)
    +removeStock(sku, qty)
    -notify(p: Product)
  }

  class StockObserver {
    <<interface>>
    +onStockChanged(p: Product)
  }

  class LowStockAlert {
    -view: InventoryView
    +onStockChanged(p: Product)
  }

  class StockCommand {
    <<interface>>
    +execute()
    +undo()
    +describe() string
  }

  class ReceiveDeliveryCommand {
    -inventory: Inventory
    -sku: string
    -qty: number
    +execute()
    +undo()
    +describe() string
  }

  class ShipOrderCommand {
    -inventory: Inventory
    -sku: string
    -qty: number
    +execute()
    +undo()
    +describe() string
  }

  class MovementHistory {
    -done: Stack~StockCommand~
    +run(c: StockCommand)
    +undoLast() boolean
    +getEntries() List~string~
  }

  class StockItem {
    <<interface>>
    +getQuantity() number
    +getValue() number
  }

  class Product {
    -sku: string
    -name: string
    -quantity: number
    -minLevel: number
    -unitPrice: number
    +getQuantity() number
    +getValue() number
    +isLowStock() boolean
  }

  class Container {
    -label: string
    -children: List~StockItem~
    +add(i: StockItem)
    +remove(i: StockItem)
    +getChildren() List~StockItem~
    +contains(i: StockItem) boolean
    +getQuantity() number
    +getValue() number
  }

  StokuController --> Inventory
  StokuController --> MovementHistory
  StokuController --> InventoryView
  StokuController o-- "0..*" Container
  StokuController ..> ReceiveDeliveryCommand : creates
  StokuController ..> ShipOrderCommand : creates

  MovementHistory o-- "0..*" StockCommand
  StockCommand <|.. ReceiveDeliveryCommand
  StockCommand <|.. ShipOrderCommand
  ReceiveDeliveryCommand --> Inventory
  ShipOrderCommand --> Inventory

  Inventory --> "0..*" StockObserver : notifies
  StockObserver <|.. LowStockAlert
  LowStockAlert --> InventoryView

  Inventory *-- "0..*" Product
  StockItem <|.. Product
  StockItem <|.. Container
  Container o-- "0..*" StockItem
```

## Patterns in the diagram

| Pattern | Roles | Classes |
| --- | --- | --- |
| **Composite** | component / leaf / composite | `StockItem` / `Product` / `Container` |
| **Observer** | subject / observer / concrete observer | `Inventory` / `StockObserver` / `LowStockAlert` |
| **Command** | command / concrete commands / invoker / receiver / client | `StockCommand` / `ReceiveDeliveryCommand`, `ShipOrderCommand` / `MovementHistory` / `Inventory` / `StokuController` |
| **GRASP Controller** | controller | `StokuController` |

## What changed since the Part 1 draft

- `packIntoContainer(label, item)` became `packIntoContainer(label, itemKey)`. The view only has
  text from a form, so the controller looks the item up itself with `findItem(key)`, which checks
  container labels first and then product SKUs.
- `StokuController` now owns the containers (`o-- Container`) and has a `«creates»` dependency on
  the two commands. Both were missing in the draft.
- `Container` gained `getChildren()` (the view lists what is inside) and `contains()` (stops a
  pallet being packed into a box that is already on it).
- `Inventory` gained `getProducts()` and `unsubscribe()`. `notify()` is private (`#notify`).
- `InventoryView` gained `bind(controller)` and `clearMessages()`; `showMessage` takes `isError`.

## Relationship choices

- **`Inventory *-- Product` is composition.** A product record only exists inside the inventory.
- **`Container o-- StockItem` is aggregation.** A product or box can be taken out of a container
  and still exists. The container holds the **same** `Product` objects as the inventory, so
  shipping stock changes what a pallet shows with no extra code.
- **`MovementHistory o-- StockCommand` is aggregation.** The history stores commands but does not
  create them; the controller creates them and hands them over.
- **Interfaces in JavaScript.** `StockItem`, `StockObserver` and `StockCommand` are base classes
  whose methods throw `"not implemented"`. The UML shows them as interfaces because that is their
  design role.
