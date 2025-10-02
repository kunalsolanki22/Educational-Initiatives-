import { Grid } from './Grid';
import { Rover } from './Rover';
import { ICommand } from '../commands/ICommand';


export class Simulator {
    private grid: Grid;
    private rover: Rover;

    constructor(grid: Grid, rover: Rover) {
        this.grid = grid;
        this.rover = rover;
    }

    public executeCommand(command: ICommand): void {
        command.execute();
    }

    public runSimulation(commands: ICommand[]): void {
        commands.forEach(command => {
            this.executeCommand(command);
        });
    }

    public getRoverStatus(): string {
        return `Rover is at position (${this.rover.getPosition().x}, ${this.rover.getPosition().y}) facing ${this.rover.getDirection()}`;
    }
}