import { Simulator } from '../src/core/Simulator';
import { Rover } from '../src/core/Rover';
import { Grid } from '../src/core/Grid';

describe('Simulator', () => {
    let simulator: Simulator;
    let grid: Grid;
    let rover: Rover;

    beforeEach(() => {
        grid = new Grid(5, 5); // Create a 5x5 grid
        rover = new Rover(0, 0, 'N'); // Initialize rover at (0, 0) facing North
        simulator = new Simulator(grid, rover);
    });

    test('should initialize with correct grid and rover', () => {
        expect(simulator.getGrid()).toBe(grid);
        expect(simulator.getRover()).toBe(rover);
    });

    test('should process move command correctly', () => {
        simulator.processCommand('MOVE');
        expect(rover.getPosition()).toEqual({ x: 0, y: 1 }); // Rover should move to (0, 1)
    });

    test('should process rotate command correctly', () => {
        simulator.processCommand('RIGHT');
        expect(rover.getDirection()).toBe('E'); // Rover should face East
    });

    test('should not move outside grid boundaries', () => {
        rover.setPosition(0, 4); // Move rover to (0, 4)
        simulator.processCommand('MOVE'); // Attempt to move North
        expect(rover.getPosition()).toEqual({ x: 0, y: 4 }); // Position should remain the same
    });

    test('should handle invalid commands gracefully', () => {
        const result = simulator.processCommand('INVALID_COMMAND');
        expect(result).toBe('Invalid command'); // Expect an error message
    });
});