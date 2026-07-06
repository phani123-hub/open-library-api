const Book = require('../models/Book');
const Author = require('../models/Author');

const getBooks = async (req, res, next) => {
  try {
    const { subject, page = 1, limit = 10, title, author } = req.query;
    const query = {};

    if (subject) query.subject = subject;

    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }

    if (author) {
      const authorDoc = await Author.findOne({ name: { $regex: author, $options: 'i' } });
      if (authorDoc) {
        query.author = authorDoc._id;
      } else {
        return res.json({ books: [], pagination: { totalPages: 0, currentPage: Number(page), total: 0 } });
      }
    }

    const total = await Book.countDocuments(query);
    const books = await Book.find(query)
      .populate('author', 'name nationality')
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      books,
      pagination: {
        total,
        currentPage: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate('author', 'name nationality biography birthYear');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    next(error);
  }
};

const createBook = async (req, res, next) => {
  try {
    const { title, subject, publishedYear, pages, author } = req.body;

    if (!title || !subject || !publishedYear || !pages || !author) {
      return res.status(400).json({ message: 'All book fields are required' });
    }

    const authorDoc = await Author.findById(author);
    if (!authorDoc) {
      return res.status(404).json({ message: 'Author not found' });
    }

    const book = await Book.create({ title, subject, publishedYear, pages, author });
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };
