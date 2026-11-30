# Sequence diagram – pack products into a box and the box onto a pallet

Owner: Lis Mala · SWEN-383 Part 1, refined in Part 2 to match the code

**Scenario.** Staff pack `TAPE-01` (12 in stock) and `LABEL-02` (20 in stock) into a box called
`Box-01`, then put the box on a pallet called `Pallet-A`. The pallet shows 32 units in total.

This flow shows the **Composite** pattern: `Product` and `Container` are both `StockItem`s, so the
same `add()` call packs a product into a box and a box onto a pallet, and `getQuantity()` adds up the
whole tree by itself. Method names match `class-diagram.md`.

```mermaid
sequenceDiagram
  autonumber
  actor Staff
  participant View as :InventoryView
  participant Ctrl as :StokuController
  participant Inv as :Inventory
  participant Bx as box:Container
  participant Pallet as pallet:Container
  participant P1 as tape:Product
  participant P2 as label:Product

  Staff->>View: pack "TAPE-01" into "Box-01"
  View->>Ctrl: packIntoContainer("Box-01", "TAPE-01")
  Ctrl->>Ctrl: findItem("TAPE-01")
  Ctrl->>Inv: getProduct("TAPE-01")
  Inv-->>Ctrl: tape
  Ctrl->>Bx: new Container("Box-01")
  Ctrl->>Bx: add(tape)

  Staff->>View: pack "LABEL-02" into "Box-01"
  View->>Ctrl: packIntoContainer("Box-01", "LABEL-02")
  Ctrl->>Inv: getProduct("LABEL-02")
  Inv-->>Ctrl: label
  Ctrl->>Bx: add(label)

  Staff->>View: pack "Box-01" onto "Pallet-A"
  View->>Ctrl: packIntoContainer("Pallet-A", "Box-01")
  Ctrl->>Ctrl: findItem("Box-01") finds the box among the containers
  Ctrl->>Pallet: new Container("Pallet-A")
  Ctrl->>Pallet: add(box)
  Pallet->>Bx: contains(pallet)?
  Bx-->>Pallet: false, so packing is allowed

  Ctrl->>View: render(products, containers, history)
  View->>Pallet: getQuantity()
  Pallet->>Bx: getQuantity()
  Bx->>P1: getQuantity()
  P1-->>Bx: 12
  Bx->>P2: getQuantity()
  P2-->>Bx: 20
  Bx-->>Pallet: 32
  Pallet-->>View: 32
  View-->>Staff: Pallet-A shows 32 units
```

## What to notice

- **One method for every kind of packing.** `packIntoContainer(label, itemKey)` accepts a product
  SKU or a container label, so packing a product into a box and a box onto a pallet is the same
  call. A new `Container` is only created the first time a label is used.
- **The view never asks what is inside.** It calls `getQuantity()` on the pallet exactly as it would
  on one product. The pallet asks its children, the box asks its children, and the total comes back
  up. That is the point of Composite.
- **No loops.** `add()` refuses to put a container inside something that is already inside it
  (`contains()`), so packing `Pallet-A` into `Box-01` now gives an error instead of an endless count.
- **Stock and packing stay in sync.** The box holds the same `Product` objects as the inventory, so
  shipping 5 × TAPE-01 later makes the pallet show 27 without any extra code.
- **Part 2 change.** The Part 1 draft passed the item object from the view. The view only has the
  text the user typed, so it now passes a key and the controller looks the item up.
