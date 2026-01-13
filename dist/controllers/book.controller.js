"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookController = void 0;
const csvParser_1 = require("../utils/csvParser");
const book_services_1 = require("../services/book.services");
exports.BookController = {
    /**
     * @filename book.controller.ts
     * @method importBooks
     * @route POST /books/import
     * @param {*} req
     * @param {*} res
     * @description This method is used to import books from a CSV file
     * @auther Abhijit swain
     */
    importBooks: async (req, res) => {
        if (!req.file) {
            return res.status(400).json({
                status: 400,
                error: 'Bad Request',
                message: 'CSV file is required'
            });
        }
        const csvText = req.file.buffer.toString('utf-8');
        const { valid, errors } = await (0, csvParser_1.parseAndValidateCSV)(csvText);
        if (errors && errors.length) {
            return res.status(400).json({ status: 400, error: errors, message: 'CSV validation failed' });
        }
        valid.forEach(book => book_services_1.BookService.create(book));
        return res.status(201).json({
            status: 201,
            data: valid,
            message: 'Books imported successfully'
        });
    },
    /**
     * @filename book.controller.ts
     * @method getBooks
     * @route GET /books
     * @param {*} req
     * @param {*} res
     * @description This method is used to get all books
     * @auther Abhijit swain
     */
    getBooks: async (req, res) => {
        let books = await book_services_1.BookService.getAll();
        return res.status(200).json({
            status: 200,
            data: books,
            message: 'Books fetched successfully'
        });
    },
    /**
     * @filename book.controller.ts
     * @method getBook
     * @route GET /books/:id
     * @param {*} req
     * @param {*} res
     * @description This method is used to get a book by ID
     * @auther Abhijit swain
     */
    getBook: async (req, res) => {
        const book = await book_services_1.BookService.getById(req.params.id);
        if (!book) {
            return res.status(404).json({
                status: 404,
                error: 'Not Found',
                message: 'Not found'
            });
        }
        ;
        return res.json({
            status: 200,
            data: book,
            message: 'Book fetched successfully'
        });
    },
    /**
     * @filename book.controller.ts
     * @method createBook
     * @route POST /books
     * @param {*} req
     * @param {*} res
     * @description This method is used to create a new book
     * @auther Abhijit swain
     */
    createBook: async (req, res) => {
        const book = await book_services_1.BookService.create(req.body);
        return res.status(201).json({
            status: 201,
            data: book,
            message: 'Book created successfully',
        });
    },
    /**
     * @filename book.controller.ts
     * @method updateBook
     * @route PUT /books/:id
     * @param {*} req
     * @param {*} res
     * @description This method is used to update a book by ID
     * @auther Abhijit swain
     */
    updateBook: async (req, res) => {
        const book = await book_services_1.BookService.update(req.params.id, req.body);
        if (!book) {
            return res.status(404).json({
                status: 404,
                error: 'Not Found',
                message: 'Not found'
            });
        }
        return res.json({
            status: 200,
            data: book,
            message: 'Book updated successfully'
        });
    },
    /**
     * @filename book.controller.ts
     * @method deleteBook
     * @route DELETE /books/:id
     * @param {*} req
     * @param {*} res
     * @description This method is used to delete a book by ID
     * @auther Abhijit swain
     */
    deleteBook: async (req, res) => {
        const success = await book_services_1.BookService.delete(req.params.id);
        // console.log('Delete operation success status:', success);
        if (!success) {
            return res.status(404).json({
                status: 404,
                error: 'Not Found',
                message: 'Not found'
            });
        }
        ;
        return res.status(200).json({
            status: 200,
            data: success,
            message: 'Book deleted successfully'
        });
    }
};
