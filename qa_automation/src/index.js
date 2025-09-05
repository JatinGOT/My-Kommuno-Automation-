
require('dotenv').config();
const config = require('../config');
const { Builder } = require('selenium-webdriver');
require('chromedriver');
const AdminLogin = require('./controller/login/admin');
const AgentLogin = require('./controller/login/agent');
const EAlogin = require('./controller/login/enterprisseAdmin')
const SALogin = require('./controller/login/superAdmin')
const TLLogin = require('./controller/login/teamLead')
// ----------------------------------------------------------
const Forget = require('./controller/ForgetPassword/forget')
// -----------------------------------------
const BulkLogout = require('./controller/SME_Bulk_Logout/BulkAgentLogout')

const Common = require('./common/common');
const comm = new Common(); // single shared results manager

async function Main() {
    let driver;

    try {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.manage().window().maximize();

        // Open the login page
        await driver.get(config.appUrl);

        // Create AdminLogin instance and pass comm
        // Run test cases of ADMIN LOGIN
        // const admin = new AdminLogin(driver, comm);
        // await admin.AUTO_TC_01();
        // await admin.AUTO_TC_02();
        // await admin.AUTO_TC_03();
        // await admin.AUTO_TC_04();
        // await admin.AUTO_TC_05();
        // await admin.AUTO_TC_06();
        // await admin.AUTO_TC_07();
        // await admin.AUTO_TC_08();
        // await admin.AUTO_TC_09();
        // await admin.AUTO_TC_10();
        // await admin.AUTO_TC_11();
        // await admin.Logout()



        // Run test cases of AGENT LOGIN

        // const agent = new AgentLogin(driver, comm)
        // await agent.AUTO_TC_01();
        // await agent.AUTO_TC_02();
        // await agent.AUTO_TC_03();
        // await agent.AUTO_TC_04();
        // await agent.AUTO_TC_05();
        // await agent.AUTO_TC_06();
        // await agent.AUTO_TC_07();
        // await agent.AUTO_TC_08();
        // await agent.AUTO_TC_09();
        // await agent.AUTO_TC_10();
        // await agent.AUTO_TC_11();
        // await agent.Logout()




        // Run test cases of Enterprise Admin Login
        // const EA = new EAlogin(driver, comm)
        // await EA.AUTO_TC_01();
        // await EA.AUTO_TC_02();
        // await EA.AUTO_TC_03();
        // await EA.AUTO_TC_04();
        // await EA.AUTO_TC_05();
        // await EA.AUTO_TC_06();
        // await EA.AUTO_TC_07();
        // await EA.AUTO_TC_08();
        // await EA.AUTO_TC_09();
        // await EA.AUTO_TC_10();
        // await EA.AUTO_TC_11();
        // await EA.Logout();


        // Run test cases of Super Admin Login
        // const SA = new SALogin(driver, comm)
        // await SA.AUTO_TC_01();
        // await SA.AUTO_TC_02();
        // await SA.AUTO_TC_03();
        // await SA.AUTO_TC_04();
        // await SA.AUTO_TC_05();
        // await SA.AUTO_TC_06();
        // await SA.AUTO_TC_07();
        // await SA.AUTO_TC_08();
        // await SA.AUTO_TC_09();
        // await SA.AUTO_TC_10();
        // await SA.AUTO_TC_11();
        // await SA.Logout();


        // Run test cases of Super Admin Login
        // const TL = new TLLogin(driver, comm)
        // await TL.AUTO_TC_01();
        // await TL.AUTO_TC_02();
        // await TL.AUTO_TC_03();
        // await TL.AUTO_TC_04();
        // await TL.AUTO_TC_05();
        // await TL.AUTO_TC_06();
        // await TL.AUTO_TC_07();
        // await TL.AUTO_TC_08();
        // await TL.AUTO_TC_09();
        // await TL.AUTO_TC_10();
        // await TL.AUTO_TC_11();
        // await TL.Logout();


        // -------------------------------------------------------
        // Forget password 

        const forgetPassword = new Forget(driver, comm)
        await forgetPassword.forgetPassword()

        // -------------------------------------------------------
        // Bulk Logout 
        // const BulkLog = new BulkLogout(driver, comm)
        // await BulkLog.Login()
    } catch (error) {
        console.error('Error during Main execution:', error);
    } finally {
        if (driver) {
            await driver.quit();
            console.log(' Testing Done .........');
        }

        // Show + Save Summary
        comm.summaryResult();
    }
}

Main();




