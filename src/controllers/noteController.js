const { Note } = require('../models');

exports.createNote = async (req, res, next) => {
    try {
        const { title, content, tags, visibility } = req.body;
        const note = await Note.create({ title, content, tags, visibility, userId: req.user.id });
        res.status(201).json(note);
    } catch (err) { next(err); }
};

exports.getNotes = async (req, res, next) => {
    try {
        const notes = await Note.findAll({ where: { userId: req.user.id } });
        res.json(notes);
    } catch (err) { next(err); }
};

exports.getNote = async (req, res, next) => {
    try {
        const note = await Note.findOne({ where: { id: req.params.id, userId: req.user.id } });
        if (!note) return res.status(404).json({ message: 'Note not found' });
        res.json(note);
    } catch (err) { next(err); }
};

exports.updateNote = async (req, res, next) => {
    try {
        const note = await Note.findOne({ where: { id: req.params.id, userId: req.user.id } });
        if (!note) return res.status(404).json({ message: 'Note not found' });
        const { title, content, tags, visibility } = req.body;
        await note.update({ title, content, tags, visibility });
        res.json(note);
    } catch (err) { next(err); }
};

exports.deleteNote = async (req, res, next) => {
    try {
        const note = await Note.findOne({ where: { id: req.params.id, userId: req.user.id } });
        if (!note) return res.status(404).json({ message: 'Note not found' });
        await note.destroy();
        res.json({ message: 'Deleted' });
    } catch (err) { next(err); }
};
