import { Rover } from '../src/core/Rover';

describe('Rover', () => {
    let rover: Rover;

    beforeEach(() => {
        rover = new Rover(0, 0, 'N'); // Initialize rover at position (0, 0) facing North
    });

    test('should move forward', () => {
        rover.moveForward();
        expect(rover.getPosition()).toEqual({ x: 0, y: 1 });
    });

    test('should rotate left', () => {
        rover.rotateLeft();
        expect(rover.getDirection()).toEqual('W');
    });

    test('should rotate right', () => {
        rover.rotateRight();
        expect(rover.getDirection()).toEqual('E');
    });

    test('should move forward and change direction', () => {
        rover.rotateRight();
        rover.moveForward();
        expect(rover.getPosition()).toEqual({ x: 1, y: 0 });
    });

    test('should not move outside the grid', () => {
        rover.moveForward(); // Move to (0, 1)
        rover.moveForward(); // Move to (0, 2)
        rover.moveForward(); // Move to (0, 3)
        expect(rover.getPosition()).toEqual({ x: 0, y: 3 }); // Assuming grid limit is 3
    });
});