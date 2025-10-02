"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Simulator = void 0;
class Simulator {
    constructor(grid, rover) {
        this.grid = grid;
        this.rover = rover;
    }
    executeCommand(command) {
        command.execute();
    }
    runSimulation(commands) {
        commands.forEach(command => {
            this.executeCommand(command);
        });
    }
    getRoverStatus() {
        return `Rover is at position (${this.rover.getPosition().x}, ${this.rover.getPosition().y}) facing ${this.rover.getDirection()}`;
    }
}
exports.Simulator = Simulator;
