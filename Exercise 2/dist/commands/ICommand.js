"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoveCommand = void 0;
class MoveCommand {
    constructor(rover, grid) {
        this.rover = rover;
        this.grid = grid;
    }
    execute() {
        this.rover.move(); // validation with this.grid if necessary
    }
}
exports.MoveCommand = MoveCommand;
