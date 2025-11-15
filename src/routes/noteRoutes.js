const express = require('express');
const router = express.Router();
const noteCtrl = require('../controllers/noteController');
const auth = require('../middleware/authMiddleware');

router.use(auth);
router.post('/', noteCtrl.createNote);
router.get('/', noteCtrl.getNotes);
router.get('/:id', noteCtrl.getNote);
router.put('/:id', noteCtrl.updateNote);
router.delete('/:id', noteCtrl.deleteNote);

module.exports = router;
