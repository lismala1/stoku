// StockCommand – Command pattern: the "command" interface (owner: Mal)
//
// One stock movement as an object. It knows how to apply itself, how to
// reverse itself, and how to describe itself for the history list.
// JavaScript has no interfaces, so this is a base class whose methods throw.
export class StockCommand {
  execute() {
    throw new Error("not implemented");
  }

  undo() {
    throw new Error("not implemented");
  }

  describe() {
    throw new Error("not implemented");
  }
}
