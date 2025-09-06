const mongoose = require('mongoose');

const connectDB = (req, res) => {
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log('connected to MongoDB');
    } catch (error) {
        console.log('error connecting to MongoDB');
        process.exit(1);
    }
}

module.exports = connectDB;