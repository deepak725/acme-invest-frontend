/**
 * Logs informational messages to the console
 */
export async function logInfo(message: string, filename: string, methodname: string): Promise<void> {
    const logEntry: any = {
        level: 'INFO',
        message,
        filename,
        methodname,
        timestamp: new Date().toISOString(),
    };

    console.log(logEntry);
}

/**
 * Logs error messages to the console
 */
export async function logError(
    message: string,
    filename: string,
    methodname: string,
    errorObject?: Error | unknown
): Promise<void> {
    const logEntry: any = {
        level: 'ERROR',
        message,
        filename,
        methodname,
        errorMessage: errorObject instanceof Error ? errorObject.message : null,
        stackTrace: errorObject instanceof Error ? errorObject.stack : null,
        timestamp: new Date().toISOString(),
    };

    console.log(logEntry);
}

/**
 * Logs severe error messages to the console
 */
export async function logSevereError(
    message: string,
    filename: string,
    methodname: string,
    errorObject?: Error | unknown
): Promise<void> {
    const logEntry: any = {
        level: 'SEVERE_ERROR',
        message,
        filename,
        methodname,
        errorMessage: errorObject instanceof Error ? errorObject.message : null,
        stackTrace: errorObject instanceof Error ? errorObject.stack : null,
        timestamp: new Date().toISOString(),
    };

    console.log(logEntry);
}

/**
 * Logs validation errors to the console
 */
export async function logValidationError(
    message: string,
    filename: string,
    methodname: string,
    errorObject?: Error | unknown
): Promise<void> {
    const logEntry: any = {
        level: 'VALIDATION_ERROR',
        message,
        filename,
        methodname,
        errorMessage: errorObject instanceof Error ? errorObject.message : null,
        stackTrace: errorObject instanceof Error ? errorObject.stack : null,
        timestamp: new Date().toISOString(),
    };

    console.log(logEntry);
}
