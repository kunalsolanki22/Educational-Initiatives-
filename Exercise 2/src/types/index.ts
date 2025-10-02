export type Position = {
    x: number;
    y: number;
};

export type Direction = 'N' | 'E' | 'S' | 'W';

export interface ICommand {
    execute(): void;
}

export interface IGrid {
    isValidPosition(position: Position): boolean;
    setRoverPosition(position: Position): void;
}

export interface IRover {
    move(): void;
    rotate(direction: 'left' | 'right'): void;
    getPosition(): Position;
    getDirection(): Direction;
}