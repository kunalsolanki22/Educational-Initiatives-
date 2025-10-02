"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorHandler = void 0;
const Logger_1 = require("./Logger");
class ErrorHandler {
    constructor() {
        this.logger = Logger_1.Logger.getInstance(); // ✅ use the singleton
    }
    handleError(error) {
        this.logger.logError(error.message);
        // Additional error handling logic can be implemented here
    }
    handleTransientError(action, retries = 3) {
        let attempts = 0;
        while (attempts < retries) {
            try {
                action();
                return;
            }
            catch (error) { // mark as any or unknown
                attempts++;
                this.logger.logWarning(`Transient error occurred: ${error.message}. Attempt ${attempts} of ${retries}.`);
                if (attempts === retries) {
                    this.handleError(error);
                }
            }
        }
    }
}
exports.ErrorHandler = ErrorHandler;
