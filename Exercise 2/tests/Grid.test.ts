import { Grid } from '../src/core/Grid';

describe('Grid', () => {
    let grid: Grid;

    beforeEach(() => {
        grid = new Grid(5, 5); // Initialize a 5x5 grid
    });

    test('should create a grid with specified dimensions', () => {
        expect(grid.width).toBe(5);
        expect(grid.height).toBe(5);
    });

    test('should validate valid rover movements', () => {
        expect(grid.isValidMove(1, 1)).toBe(true);
        expect(grid.isValidMove(0, 0)).toBe(true);
        expect(grid.isValidMove(4, 4)).toBe(true);
    });

    test('should invalidate movements outside the grid', () => {
        expect(grid.isValidMove(-1, 0)).toBe(false);
        expect(grid.isValidMove(5, 5)).toBe(false);
        expect(grid.isValidMove(0, -1)).toBe(false);
        expect(grid.isValidMove(0, 5)).toBe(false);
    });

    test('should set up the grid correctly', () => {
        grid.setup();
        expect(grid.isSetupComplete()).toBe(true);
    });
});