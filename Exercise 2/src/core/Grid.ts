import { Rover } from './Rover';

export class Grid {
    private width: number;
    private height: number;
    private obstacles: Set<string>;

    // Added optional obstacles parameter in constructor
    constructor(width: number, height: number, obstacles: [number, number][] = []) {
        this.width = width;
        this.height = height;
        this.obstacles = new Set();

        // Add initial obstacles if provided
        obstacles.forEach(([x, y]) => this.addObstacle(x, y));
    }

    public addObstacle(x: number, y: number): void {
        if (!this.isValidCoordinate(x, y)) {
            throw new Error(`Coordinates (${x}, ${y}) are out of bounds.`);
        }
        this.obstacles.add(`${x},${y}`);
    }

    public isObstacle(x: number, y: number): boolean {
        return this.obstacles.has(`${x},${y}`);
    }

    // Returns true if coordinate is inside the grid
    public isValidCoordinate(x: number, y: number): boolean {
        return x >= 0 && x < this.width && y >= 0 && y < this.height;
    }

    // Check if Rover can move in the given direction without hitting an obstacle or going out of bounds
    public canMove(rover: Rover, direction: string): boolean {
        const { x, y } = rover.getPosition();
        let newX = x;
        let newY = y;

        switch (direction) {
            case 'N':
                newY += 1;
                break;
            case 'E':
                newX += 1;
                break;
            case 'S':
                newY -= 1;
                break;
            case 'W':
                newX -= 1;
                break;
            default:
                throw new Error(`Invalid direction: ${direction}`);
        }

        return this.isValidCoordinate(newX, newY) && !this.isObstacle(newX, newY);
    }
}
