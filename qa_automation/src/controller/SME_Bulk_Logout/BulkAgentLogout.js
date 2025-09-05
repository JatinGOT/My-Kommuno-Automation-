require('dotenv').config();
const config = require('../../../config');
require('chromedriver');
const { By, until } = require('selenium-webdriver');
const Logger = require('../../logger/logger');

const logger = new Logger();

class BulkLogout {
    constructor(driver, comm) {
        this.driver = driver;
        this.comm = comm; // shared Common instance
    }
    async Login() {
        try {
            await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys(config.roles.admin.username);
            await password.clear();
            await password.sendKeys(config.roles.admin.password);

            // Click login directly (skip extra icon if unnecessary)
            await this.driver.findElement(By.css('button.login100-form-btn')).click();

            // Wait until dashboard loads
            await this.driver.wait(until.urlContains(config.roles.admin.insightsUrl), 10000);

            const currentUrl = await this.driver.getCurrentUrl();
            if (currentUrl.includes(config.roles.admin.insightsUrl)) {
                logger.log('INFO', 0, 'bulk_logout', 'Admin login successful', 'Passed');
                this.comm.addToArray('BulkLogout.js', 'Admin Valid username & password (from config)', 'Passed');
            } else {
                throw new Error(`Expected Insights page, but got: ${currentUrl}`);
            }
        } catch (error) {
            logger.log('ERROR', 1, 'bulk_logout', `Admin login failed: ${error.message}`, 'Failed');
            this.comm.addToArray('BulkLogout.js', 'Admin login with valid credentials (config.js)', 'Failed');
            throw error; // stop execution if login fails
        }
    }



}

module.exports = BulkLogout;
