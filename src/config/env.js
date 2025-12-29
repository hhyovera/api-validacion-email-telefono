require("dotenv").config();

module.exports = {
    port: process.env.PORT || 3000,
    basicUser: process.env.BASIC_AUTH_USER,
    basicPassword: process.env.BASIC_AUTH_PASSWORD
};
