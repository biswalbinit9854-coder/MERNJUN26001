const mongoose = require("mongoose");

async function connectDb() {
    try {
        const conne = await mongoose.connect(process.env.MONGO_URL);
        // console.log("DB STARTED...")
        console.log("Mongo URL:", process.env.MONGO_URL);
    } catch (error) {
        console.log("FAILED TO CONNECT WITH DB....")
    }
}

module.exports = connectDb