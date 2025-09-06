const getNotes = (req, res) => {
    res.status(200).send('fetched all notes');
}

module.exports = getNotes;