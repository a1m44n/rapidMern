const express = require('express');
const getNotes = require('./routes/notesRoute.js');
const dotenv = require('dotenv'); 
const connectDB = require('./config/db.js');

dotenv.config();

connectDB();

// port
const PORT = process.env.PORT || 5000;

// express app
const app = express();

app.use('/api/notes', getNotes)

// listening for reqeusts
app.listen(PORT, () => {
    console.log('listening on port: ', PORT);
})