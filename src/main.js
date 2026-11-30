// main.js – builds the objects and wires them together (owner: Lis)
import { InventoryView } from "./ui/InventoryView.js";
import { Inventory } from "./inventory/Inventory.js";
import { LowStockAlert } from "./alerts/LowStockAlert.js";
import { MovementHistory } from "./commands/MovementHistory.js";
import { StokuController } from "./StokuController.js";

const view = new InventoryView(document.getElementById("app"));

const inventory = new Inventory();
inventory.subscribe(new LowStockAlert(view)); // the only place alerts are connected

const history = new MovementHistory();
const controller = new StokuController(inventory, history, view);

// Sample data so the app is not empty on first load
controller.addProduct("TAPE-01", "Packing tape", 12, 10, 2.5);
controller.addProduct("LABEL-02", "Shipping labels", 20, 15, 0.1);
controller.addProduct("BOX-S", "Small cardboard box", 50, 20, 0.8);
