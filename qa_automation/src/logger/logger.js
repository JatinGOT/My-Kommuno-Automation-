// class Logger {
//     log(level, code, module, message) {
//         console.log(`[${level}] (${module}) ${message}`);
//         // later you can extend this to write logs into a file
//     }
// }

// module.exports = Logger;


const fs = require('fs');
const path = require('path');

class Logger {
    static initialized = false; // flag to avoid duplicate separators

    constructor() {
        // Create a "logs" folder if not exists
        this.logDir = path.join(__dirname, '../logs');
        if (!fs.existsSync(this.logDir)) {
            fs.mkdirSync(this.logDir);
        }

        // Log file with current date
        const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
        this.logFile = path.join(this.logDir, `automation_${date}.log`);

        // Add separator only once per run
        if (!Logger.initialized) {
            const separator = `\n\n===== NEW RUN SCRIPT (${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}) =====\n`;
            fs.appendFileSync(this.logFile, separator);
            Logger.initialized = true;
        }
    }

    log(level, code, module, message, status = '') {
        const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
        const logMessage = `[${timestamp}] [${level}] (${module}) ${message}${status ? ` | STATUS: ${status}` : ''}`;

        // Print to console
        console.log(logMessage);

        // Append into log file
        fs.appendFileSync(this.logFile, logMessage + '\n');
    }
}

module.exports = Logger;
