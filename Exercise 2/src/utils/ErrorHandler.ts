import { Logger } from './Logger';

export class ErrorHandler {
    private logger: Logger;

    constructor() {
        this.logger = Logger.getInstance(); // ✅ use the singleton
    }

    public handleError(error: Error): void {
        this.logger.logError(error.message);
        // Additional error handling logic can be implemented here
    }

    public handleTransientError(action: () => void, retries: number = 3): void {
        let attempts = 0;
        while (attempts < retries) {
            try {
                action();
                return;
            } catch (error: any) { // mark as any or unknown
                attempts++;
                this.logger.logWarning(
                    `Transient error occurred: ${error.message}. Attempt ${attempts} of ${retries}.`
                );
                if (attempts === retries) {
                    this.handleError(error);
                }
            }
        }
    }
}
