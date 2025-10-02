import { Simulator } from './core/Simulator';
import { Grid } from './core/Grid';
import { Rover } from './core/Rover';
import { Logger } from './utils/Logger';
import { ErrorHandler } from './utils/ErrorHandler';
import { MoveCommand } from './commands/moveCommand';

const grid = new Grid(10, 10, [[2, 2], [3, 5]]);
const rover = new Rover(0, 0, 'N');
const simulator = new Simulator(grid, rover);

const logger = Logger.getInstance();
const errorHandler = new ErrorHandler();

function main() {
    try {
        // Example commands
        const commands = [new MoveCommand(rover), new MoveCommand(rover)];
        simulator.runSimulation(commands);

        console.log(simulator.getRoverStatus());
    } catch (error) {
        errorHandler.handleError(error as Error);
        logger.logInfo('An error occurred while running the simulator.');
    }
}

main();
