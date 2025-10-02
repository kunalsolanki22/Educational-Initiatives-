import { Rover } from '../core/Rover';
import { Grid } from '../core/Grid';

export interface ICommand {
    execute(): void;
}

export class MoveCommand implements ICommand {
    private rover: Rover;
    private grid: Grid;

    constructor(rover: Rover, grid: Grid) {
        this.rover = rover;
        this.grid = grid;
    }

    execute(): void {
        this.rover.move();  // validation with this.grid if necessary
    }
}
