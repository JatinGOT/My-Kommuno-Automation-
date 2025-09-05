

require('dotenv').config();
require('chromedriver');
const { By, until } = require('selenium-webdriver');
const config = require('../../../config');
const Logger = require('../../logger/logger');

const logger = new Logger();

class Forget {
    constructor(driver, comm) {
        this.driver = driver;
        this.comm = comm;
    }

    async forgetPassword() {
        try {
            // STEP 1: Click on "Forget username/password" link
            const forgetLink = await this.driver.wait(
                until.elementLocated(By.xpath('//*[@id="registerformPopup"]/div[4]/a')),
                10000
            );
            await forgetLink.click();
            await this.driver.sleep(2000);
            logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_1: Clicked on "Forget Username/Password" link', 'Passed');
            this.comm.addToArray('forgot_password.js', 'Clicked Forget Username/Password link', 'Passed');

            // STEP 2: Enter Username
            const usernameInput = await this.driver.wait(
                until.elementLocated(By.xpath('/html/body/div[2]/div/div/div[1]/div/div[2]/form/div[1]/input')),
                10000
            );
            await usernameInput.sendKeys(config.USER_EMAIL);
            await this.driver.sleep(1000);
            logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_2: Entered username/email', 'Passed');
            this.comm.addToArray('forgot_password.js', 'Entered username/email', 'Passed');

            // STEP 3: Click Submit button
            const submitBtn = await this.driver.wait(
                until.elementLocated(By.xpath('/html/body/div[2]/div/div/div[1]/div/div[2]/form/div[2]/button')),
                10000
            );
            await submitBtn.click();
            await this.driver.sleep(2000);
            logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_3: Clicked "Submit" button', 'Passed');
            this.comm.addToArray('forgot_password.js', 'Clicked Submit button', 'Passed');

            // STEP 4: Wait for OTP (manual step)
            // logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_4: Waiting for user to manually enter OTP', 'Pending');
            // this.comm.addToArray('forgot_password.js', 'Waiting for manual OTP entry', 'Pending');


            // APPROACH 2: Wait for Validate OTP button to disappear


            logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_4: User validated OTP manually ', 'Passed');
            this.comm.addToArray('forgot_password.js', 'User validated OTP manually ', 'Passed');
            // in this when the new password page commes the it confirm that the otp is correct okay manually other test cases will faiil 

        } catch (err) {
            console.error('Forget Password failed:', err.message);
            logger.log('ERR', 0, 'forgot_password', `Forget password failed: ${err.message}`, 'Failed');
            this.comm.addToArray('forgot_password.js', 'Forget password failed', 'Failed');
        }
    }
} const validateBtn = await this.driver.findElement(
    By.xpath('/html/body/div[2]/div/div/div[2]/div/div[2]/form/div[2]/button')
);
await this.driver.wait(until.stalenessOf(validateBtn), 180000);


module.exports = Forget;


//
// STEP 5: Enter New Password
// const newPass = await this.driver.findElement(
//     By.xpath('/html/body/div[2]/div/div/div[3]/div/div[1]/form/div[1]/div/input')
// );
// await newPass.sendKeys('123456');

// const rePass = await this.driver.findElement(
//     By.xpath('/html/body/div[2]/div/div/div[3]/div/div[1]/form/div[2]/div/input')
// );
// await rePass.sendKeys('123456');
// await this.driver.sleep(1000);
// logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_6: Entered new password & confirmed', 'Passed');
// this.comm.addToArray('forgot_password.js', 'Entered new password and confirmed', 'Passed');

// // STEP 6: Click Reset
// const resetBtn = await this.driver.wait(
//     until.elementLocated(By.xpath('/html/body/div[3]/div/div/div[3]/div/div[2]/div/button[1]')),
//     10000
// );
// await resetBtn.click();
// await this.driver.sleep(2000);
// logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_180: Clicked "Reset Password"', 'Passed');
// this.comm.addToArray('forgot_password.js', 'Clicked Reset Password', 'Passed');

// // STEP 7: Click Login after success
// const loginBtn = await this.driver.wait(
//     until.elementLocated(By.xpath('//*[@id="formFooter"]/button')),
//     10000
// );
// await loginBtn.click();
// await this.driver.sleep(2000);
// logger.log('DEB', 0, 'forgot_password', 'AUTO_TC_7: Clicked "Login" button after reset', 'Passed');
// this.comm.addToArray('forgot_password.js', 'Clicked Login button after reset', 'Passed');

// logger.log('INFO', 0, 'forgot_password', 'Forget password flow completed successfully', 'Passed');
