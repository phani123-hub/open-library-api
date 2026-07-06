const express = require('express');
const { getAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor } = require('../controllers/authorController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getAuthors);
router.get('/:id', authMiddleware, getAuthorById);
router.post('/', authMiddleware, createAuthor);
router.put('/:id', authMiddleware, updateAuthor);
router.delete('/:id', authMiddleware, deleteAuthor);

module.exports = router;
