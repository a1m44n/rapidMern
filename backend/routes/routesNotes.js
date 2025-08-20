const express = require('express');
const { getAllNotes } = require("../controllers/notesController.js");

const router = express.Router();

router.get("/", getAllNotes);

module.exports = router;