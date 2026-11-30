// MovementHistory – Command pattern: the "invoker" (owner: Mal)
//
// Runs commands and keeps the ones that succeeded on a stack. It never looks
// at what kind of movement a command is: undo is just "pop and call undo()".
// The history list comes from describe(), so the record and the stock change
// always come from the same object (fixes Risk 2).
export class MovementHistory {
  constructor() {
    this.done = [];
  }

  run(command) {
    command.execute(); // if this throws, nothing is pushed
    this.done.push(command);
  }

  undoLast() {
    if (this.done.length === 0) {
      return false;
    }
    const command = this.done[this.done.length - 1];
    command.undo(); // if this throws, the command stays in the history
    this.done.pop();
    return true;
  }

  getEntries() {
    return this.done.map((command) => command.describe());
  }
}
