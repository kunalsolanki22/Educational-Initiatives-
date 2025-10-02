# Mars Rover Simulator

## Overview
The Mars Rover Simulator is a TypeScript-based application that simulates the movement of a rover on a grid. The application allows users to input commands to control the rover's movements and rotations, while ensuring that it operates within the defined boundaries of the grid.

## Project Structure
The project is organized into several directories and files:

- **src/**: Contains the source code for the application.
  - **commands/**: Defines command interfaces for the rover.
    - `ICommand.ts`: Interface for command classes.
  - **core/**: Contains the core functionality of the simulator.
    - `Grid.ts`: Class representing the grid.
    - `Rover.ts`: Class representing the rover.
    - `Simulator.ts`: Class orchestrating the simulation.
  - **utils/**: Utility classes for logging and error handling.
    - `Logger.ts`: Class for logging events and errors.
    - `ErrorHandler.ts`: Class for managing exceptions.
  - `main.ts`: Entry point of the application.
  - **types/**: Contains type definitions and interfaces.
    - `index.ts`: Exports various types used in the project.
  
- **tests/**: Contains unit tests for the application.
  - `Grid.test.ts`: Tests for the Grid class.
  - `Rover.test.ts`: Tests for the Rover class.
  - `Simulator.test.ts`: Tests for the Simulator class.

- **package.json**: Configuration file for npm, listing dependencies and scripts.
- **tsconfig.json**: TypeScript configuration file specifying compiler options.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd mars-rover-simulator
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Compile the TypeScript files:
   ```
   npm run build
   ```
5. Run the application:
   ```
   npm start
   ```

## Usage
Once the application is running, users can input commands to control the rover. The commands should adhere to the defined interface in `ICommand.ts`. The simulator will process these commands and update the rover's position on the grid accordingly.

## Testing
To run the unit tests, use the following command:
```
npm test
```
This will execute all tests defined in the `tests` directory, ensuring that the core functionality of the application is working as expected.

## Contribution
Contributions to the project are welcome. Please fork the repository and submit a pull request with your changes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.