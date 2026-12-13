const mongoose = require('mongoose');

const getUserDbName = () => process.env.USER_DB_NAME || 'working_uber_users';
const getCaptainDbName = () => process.env.CAPTAIN_DB_NAME || 'working_uber_captains';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log(
            `MongoDB connected successfully (users: ${getUserDbName()}, captains: ${getCaptainDbName()})`
        );
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const getUsersDB = () =>
    mongoose.connection.useDb(getUserDbName(), { useCache: true });

const getCaptainsDB = () =>
    mongoose.connection.useDb(getCaptainDbName(), { useCache: true });

module.exports = connectDB;
module.exports.connectDB = connectDB;
module.exports.getUsersDB = getUsersDB;
module.exports.getCaptainsDB = getCaptainsDB;