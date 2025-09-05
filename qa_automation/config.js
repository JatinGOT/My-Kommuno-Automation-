// require("dotenv").config();
// module.exports = {
//     appUrl: process.env.APP_URL,
//     username: process.env.TEST_USER,
//     password: process.env.TEST_PASSWORD
// }


require("dotenv").config();

module.exports = {
    appUrl: process.env.APP_URL,
    USER_EMAIL: process.env.USER_EMAIL,

    roles: {
        agent: {
            username: process.env.AGENT_USERNAME,
            password: process.env.AGENT_PASSWORD,
            insightsUrl: "/agent/insights"
        },
        admin: {
            username: process.env.ADMIN_USERNAME,
            password: process.env.ADMIN_PASSWORD,
            insightsUrl: "/client/insights"
        },
        superadmin: {
            username: process.env.SUPERADMIN_USERNAME,
            password: process.env.SUPERADMIN_PASSWORD,
            insightsUrl: "/admin/dashboard"
        },
        teamlead: {
            username: process.env.TEAMLEAD_USERNAME,
            password: process.env.TEAMLEAD_PASSWORD,
            insightsUrl: "/teamlead/teamleadInsights"
        },
        enterprise: {
            username: process.env.ENTERPRISE_USERNAME,
            password: process.env.ENTERPRISE_PASSWORD,
            insightsUrl: "/enterprise/enterPriseInsights"
        }
    }


};
