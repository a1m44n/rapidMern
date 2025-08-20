const getAllNotes = (req, res) => {
    res.status(200).send("Fetched all notes")
};

module.exports = { getAllNotes };