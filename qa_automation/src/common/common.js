const fs = require('fs');
const path = require('path');
const DateTime = require('../common/dateTime');   // Import dateTime

class Common {
    constructor() {
        this.results = [];
        this.filePath = path.join(__dirname, '../../results/test_results.txt');

        // Ensure results folder exists
        if (!fs.existsSync(path.dirname(this.filePath))) {
            fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
        }
    }


    addToArray(fileName, testCase, result) {
        const timestamp = DateTime.getCurrentDateTime();

        // structured entry
        const entry = {
            timestamp,
            fileName,
            testCase,
            result
        };

        this.results.push(entry);

        // Log to console
        console.log(`[${timestamp}] Result stored: ${fileName} -> ${testCase}: ${result}`);

        // Also log to file (as text line)
        const line = `[${timestamp}] ${fileName} -> ${testCase}: ${result}\n`;
        fs.appendFileSync(this.filePath, line);
    }



    getResults() {
        return this.results;
    }

    // ------------------------------
    summaryResult() {
        if (this.results.length === 0) return;



        const grouped = {};

        // Count results per file
        for (const r of this.results) {
            if (!grouped[r.fileName]) {
                grouped[r.fileName] = { total: 0, passed: 0, failed: 0 };
            }
            grouped[r.fileName].total++;
            if (r.result.toLowerCase() === 'passed') {
                grouped[r.fileName].passed++;
            } else {
                grouped[r.fileName].failed++;
            }
        }

        // Write summary
        let summaryText = `\n==== SUMMARY (${DateTime.getCurrentDateTime()}) ====\n`;
        for (const [file, stats] of Object.entries(grouped)) {
            summaryText += `Module: ${file}\n`;
            summaryText += `Total: ${stats.total}, Passed: ${stats.passed}, Failed: ${stats.failed}\n\n`;
        }

        fs.appendFileSync(this.filePath, summaryText);
        console.log(summaryText);


        const endSeparator = `\n.***********************************************************************\n`;
        fs.appendFileSync(this.filePath, endSeparator);
        console.log(endSeparator);
    }


}

module.exports = Common;
