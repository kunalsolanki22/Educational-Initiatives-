"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rover = void 0;
class Rover {
    constructor(x, y, direction) {
        this.x = x;
        this.y = y;
        this.direction = direction;
    }
    move() {
        switch (this.direction) {
            case 'N':
                this.y += 1;
                break;
            case 'E':
                this.x += 1;
                break;
            case 'S':
                this.y -= 1;
                break;
            case 'W':
                this.x -= 1;
                break;
        }
    }
    rotate(direction) {
        const directions = ['N', 'E', 'S', 'W'];
        const currentIndex = directions.indexOf(this.direction);
        const newIndex = (currentIndex + (direction === 'right' ? 1 : -1) + 4) % 4;
        this.direction = directions[newIndex];
    }
    getPosition() {
        return { x: this.x, y: this.y, direction: this.direction };
    }
    getDirection() {
        return this.direction;
    }
    executeCommand(command) {
        command.execute();
    }
}
exports.Rover = Rover;
