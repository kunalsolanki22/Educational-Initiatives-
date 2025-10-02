import { ICommand } from '../commands/ICommand';

export class Rover {
    private x: number;
    private y: number;
    private direction: string;

    constructor(x: number, y: number, direction: string) {
        this.x = x;
        this.y = y;
        this.direction = direction;
    }

    public move(): void {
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

    public rotate(direction: 'left' | 'right'): void {
        const directions = ['N', 'E', 'S', 'W'];
        const currentIndex = directions.indexOf(this.direction);
        const newIndex = (currentIndex + (direction === 'right' ? 1 : -1) + 4) % 4;
        this.direction = directions[newIndex];
    }

    public getPosition(): { x: number; y: number; direction: string } {
        return { x: this.x, y: this.y, direction: this.direction };
    }

    public getDirection(): string {
        return this.direction;
    }

    public executeCommand(command: ICommand): void {
        command.execute();
    }
}