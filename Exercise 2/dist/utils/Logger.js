"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
class Logger {
    constructor() { }
    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }
    logInfo(message) {
        console.log(`[INFO] ${new Date().toISOString()}: ${message}`);
    }
    logWarning(message) {
        console.warn(`[WARNING] ${new Date().toISOString()}: ${message}`);
    }
    logError(message) {
        console.error(`[ERROR] ${new Date().toISOString()}: ${message}`);
    }
}
exports.Logger = Logger;
