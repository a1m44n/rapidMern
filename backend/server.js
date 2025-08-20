const express = require("express");
const notesRoutes = require("./routes/routesNotes.js");

// express app
const app = express();

app.use("/api/notes", notesRoutes);

// listening for requests
app.listen(4000, () => {
    console.log("listening on port 4000")
});