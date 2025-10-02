"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Simulator_1 = require("./core/Simulator");
const Grid_1 = require("./core/Grid");
const Rover_1 = require("./core/Rover");
const Logger_1 = require("./utils/Logger");
const ErrorHandler_1 = require("./utils/ErrorHandler");
const moveCommand_1 = require("./commands/moveCommand");
const grid = new Grid_1.Grid(10, 10, [[2, 2], [3, 5]]);
const rover = new Rover_1.Rover(0, 0, 'N');
const simulator = new Simulator_1.Simulator(grid, rover);
const logger = Logger_1.Logger.getInstance();
const errorHandler = new ErrorHandler_1.ErrorHandler();
function main() {
    try {
        // Example commands
        const commands = [new moveCommand_1.MoveCommand(rover), new moveCommand_1.MoveCommand(rover)];
        simulator.runSimulation(commands);
        console.log(simulator.getRoverStatus());
    }
    catch (error) {
        errorHandler.handleError(error);
        logger.logInfo('An error occurred while running the simulator.');
    }
}
main();
