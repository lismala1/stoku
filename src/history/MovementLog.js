// MovementLog – v1: a text-only list of what happened (owner: Mal)
//
// Known design risk (Risk 2, fixed later with Command):
// each entry is just a string. It says what happened but holds no
// behaviour, so a movement cannot be undone.
export class MovementLog {
  constructor() {
    this.entries = [];
  }

  record(text) {
    this.entries.push(text);
  }

  getEntries() {
    return [...this.entries];
  }
}
