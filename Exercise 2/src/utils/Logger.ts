export class Logger {
    private static instance: Logger;

    private constructor() {}

    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    public logInfo(message: string): void {
        console.log(`[INFO] ${new Date().toISOString()}: ${message}`);
    }

    public logWarning(message: string): void {
        console.warn(`[WARNING] ${new Date().toISOString()}: ${message}`);
    }

    public logError(message: string): void {
        console.error(`[ERROR] ${new Date().toISOString()}: ${message}`);
    }
}