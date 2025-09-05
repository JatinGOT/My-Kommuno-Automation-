require('dotenv').config();
const { By, until } = require('selenium-webdriver');
const Logger = require('../../logger/logger');
const config = require('../../../config')
const logger = new Logger();

class TeamLead {
    constructor(driver, comm) {
        this.driver = driver;
        this.comm = comm; // shared Common instance
    }

    // Test Case 1: Invalid login
    async AUTO_TC_01() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('7767667'); // invalid
            await password.clear();
            await password.sendKeys('2233233'); // invalid

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_01: Invalid login attempted', 'Passed');
            this.comm.addToArray('teamLead.js', 'Invalid username & password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_01 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Invalid username & password', 'Failed');
        }
    }

    // Test Case 2: Blank username & password
    async AUTO_TC_02() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('');
            await password.clear();
            await password.sendKeys('');

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_02: No input provided', 'Passed');
            this.comm.addToArray('teamLead.js', 'Blank username & password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_02 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Blank username & password', 'Failed');
        }
    }

    // Test Case 3: Valid username, blank password
    async AUTO_TC_03() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('20002005'); // valid username
            await password.clear();
            await password.sendKeys('');

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_03: Valid username, blank password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Valid username & blank password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_03 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Valid username & blank password', 'Failed');
        }
    }

    // Test Case 4: Blank username, valid password
    async AUTO_TC_04() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('');
            await password.clear();
            await password.sendKeys('123456'); // valid

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_04: Blank username, valid password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Blank username & valid password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_04 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Blank username & valid password', 'Failed');
        }
    }

    // Test Case 5: Valid username, invalid password
    async AUTO_TC_05() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('20002005'); // valid username
            await password.clear();
            await password.sendKeys('wrongpass'); // invalid password

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_05: Valid username, invalid password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Valid username & invalid password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_05 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Valid username & invalid password', 'Failed');
        }
    }

    // Test Case 6: Invalid username, valid password
    async AUTO_TC_06() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('9999999'); // invalid
            await password.clear();
            await password.sendKeys('123456'); // valid

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_06: Invalid username, valid password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Invalid username & valid password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_06 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Invalid username & valid password', 'Failed');
        }
    }

    // Test Case 7: Valid username, special char password
    async AUTO_TC_07() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('20002005'); // valid
            await password.clear();
            await password.sendKeys('@#$%^&*()'); // special chars

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_07: Valid username, special char password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Valid username & special char password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_07 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Valid username & special char password', 'Failed');
        }
    }

    // Test Case 8: Special char username, valid password
    async AUTO_TC_08() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('@#$%^&*'); // special chars
            await password.clear();
            await password.sendKeys('123456'); // valid

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_08: Special char username, valid password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Special char username & valid password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_08 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Special char username & valid password', 'Failed');
        }
    }

    // Test Case 9: Valid username, short password
    async AUTO_TC_09() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('20002005'); // valid
            await password.clear();
            await password.sendKeys('1'); // too short

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_09: Valid username, short password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Valid username & short password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_09 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Valid username & short password', 'Failed');
        }
    }

    // Test Case 10: Long username & password
    async AUTO_TC_10() {
        try {
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));

            await username.clear();
            await username.sendKeys('a'.repeat(100)); // long username
            await password.clear();
            await password.sendKeys('1'.repeat(100)); // long password

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(2000);

            logger.log('INFO', 0, 'teamLead_login', 'AUTO_TC_10: Long username & password', 'Passed');
            this.comm.addToArray('teamLead.js', 'Long username & password', 'Passed');
        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_login', `AUTO_TC_10 failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'Long username & password', 'Failed');
        }
    }

    // Test Case 11: Valid TL login (from config)
    async AUTO_TC_11() {

        try {
            // Wait for login fields
            // await this.driver.wait(until.elementLocated(By.id('username')), 10000);
            // await this.driver.wait(until.elementLocated(By.id('password')), 10000);

            // Enter credentials
            const username = await this.driver.findElement(By.id('username'));
            const password = await this.driver.findElement(By.id('password'));
            await username.clear();
            await username.sendKeys(config.roles.teamlead.username);
            await password.clear();
            await password.sendKeys(config.roles.teamlead.password);

            // Click login button
            await this.driver.findElement(By.xpath('//*[@id="registerformPopup"]/div[2]/span[3]/i')).click()

            await this.driver.findElement(By.css('button.login100-form-btn')).click();
            await this.driver.sleep(3000);

            // Wait for TL Insights element after login
            // const insightsXpath = '//*[@id="mai-navbar-collapse"]/div/ul/li[1]/a/span[2]';
            // await this.driver.wait(until.elementLocated(By.xpath(insightsXpath)), 20000);
            // const insightsElement = await this.driver.findElement(By.xpath(insightsXpath));
            // await this.driver.wait(until.elementIsVisible(insightsElement), 10000);

            // // Log success
            // logger.log('INFO', 0, 'teamLead_login', 'TL login successful', 'Passed');
            // this.comm.addToArray('teamLead.js', 'TL Valid username & password (from config)', 'Passed');
            // await this.driver.sleep(2000)

            const currentUrl = await this.driver.getCurrentUrl();
            if (currentUrl.includes(config.roles.teamlead.insightsUrl)) {
                logger.log('INFO', 0, 'teamLead_login', 'teamLead login successful', 'Passed');
                this.comm.addToArray('teamLead.js', 'teamLead Valid username & password (from config)', 'Passed');
            } else {
                throw new Error(`Expected teamLead Insights page, but got: ${currentUrl}`);
            }
            await this.driver.sleep(2000)

        } catch (error) {
            // Log failure
            logger.log('ERROR', 1, 'teamLead_login', `TL login failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'TL login with valid credentials (config.js)', 'Failed');
        }
    }
    // Test Case 12: TL Logout
    // async Logout() {
    //     try {
    //         // Step 1: Click the profile/account icon
    //         const dropdownBtn = await this.driver.wait(
    //             until.elementIsVisible(
    //                 await this.driver.wait(
    //                     until.elementLocated(By.xpath('//*[@id="dropdownMenuButton1"]/i')),
    //                     10000
    //                 )
    //             ),
    //             10000
    //         );
    //         await dropdownBtn.click();

    //         // Step 2: Wait for Logout link to be visible & clickable
    //         const logoutBtn = await this.driver.wait(
    //             until.elementIsVisible(
    //                 await this.driver.wait(
    //                     until.elementLocated(By.xpath("//a[@ng-click='signOut()']")),
    //                     10000
    //                 )
    //             ),
    //             10000
    //         );
    //         await logoutBtn.click();

    //         // Step 3: Wait for redirect to login page
    //         await this.driver.wait(until.urlContains("/login"), 10000);

    //         // Step 4: Verify logout by checking URL
    //         const currentUrl = await this.driver.getCurrentUrl();
    //         if (currentUrl.includes("/login")) {
    //             logger.log('INFO', 0, 'teamLead_Logout', 'Logout successful', 'Passed');
    //             this.comm.addToArray('teamLead.js', 'TL Logout', 'Passed');
    //         } else {
    //             logger.log('ERROR', 1, 'teamLead_Logout', `Logout may have failed. Current URL: ${currentUrl}`, 'Failed');
    //             this.comm.addToArray('teamLead.js', 'TL Logout', 'Failed');
    //         }

    //     } catch (error) {
    //         logger.log('ERROR', 1, 'teamLead_Logout', `Logout failed: ${error.message}`, 'Failed');
    //         this.comm.addToArray('teamLead.js', 'TL Logout', 'Failed');
    //     }
    // }

    async Logout() {
        try {
            // Step 1: Wait & click profile/account icon
            const dropdownBtn = await this.driver.wait(
                until.elementLocated(By.xpath('//*[@id="dropdownMenuButton1"]/i')),
                10000
            );
            await this.driver.wait(until.elementIsVisible(dropdownBtn), 10000);
            await dropdownBtn.click();
            await this.driver.sleep(1000);

            // Step 2: Wait & click Logout link
            const logoutBtn = await this.driver.wait(
                until.elementLocated(By.xpath("//a[@ng-click='signOut()']")),
                10000
            );
            await this.driver.wait(until.elementIsVisible(logoutBtn), 10000);
            await logoutBtn.click();
            await this.driver.sleep(1000);

            // Step 3: Wait until redirected to login page
            await this.driver.wait(until.urlContains("/login"), 10000);
            await this.driver.sleep(1000);

            // Step 4: Verify logout by checking URL
            const currentUrl = await this.driver.getCurrentUrl();
            if (currentUrl.includes("/login")) {
                logger.log('INFO', 0, 'teamLead_logout', 'Logout successful', 'Passed');
                this.comm.addToArray('teamLead.js', 'teamLead Logout', 'Passed');
            } else {
                logger.log('ERROR', 1, 'teamLead_logout', `Logout may have failed. Current URL: ${currentUrl}`, 'Failed');
                this.comm.addToArray('teamLead.js', 'teamLead Logout', 'Failed');
            }

        } catch (error) {
            logger.log('ERROR', 1, 'teamLead_logout', `Logout failed: ${error.message}`, 'Failed');
            this.comm.addToArray('teamLead.js', 'teamLead Logout', 'Failed');
        }
    }


}

module.exports = TeamLead;



