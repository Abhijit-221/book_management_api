import { Request, Response } from 'express';
import { parseAndValidateCSV } from '../utils/csvParser';
import { BookService } from '../services/book.services';


export const BookController = {
    /**
     * @filename book.controller.ts
     * @method importBooks
     * @route POST /books/import
     * @param {*} req
     * @param {*} res
     * @description This method is used to import books from a CSV file
     * @auther Abhijit swain
     */
    importBooks: async (req: Request, res: Response) => {
        if (!req.file) {
            return res.status(400).json({ 
                status:400,
                error: 'Bad Request',
                message: 'CSV file is required' 
            });
        }

        const csvText = req.file.buffer.toString('utf-8');

        const { valid, errors } = await parseAndValidateCSV(csvText);
        if(errors && errors.length){
            return res.status(400).json({ status:400,error:errors, message: 'CSV validation failed' });
        }

        valid.forEach(book => BookService.create(book));

        return res.status(201).json({
            status:201,
            data: valid,
            message:'Books imported successfully'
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
    getBooks: async(req: Request, res: Response) => {
        let books = await BookService.getAll();
        return res.status(200).json({
            status:200,
            data:books,
            message:'Books fetched successfully'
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
    getBook: async(req: Request, res: Response) => {
        const book = await BookService.getById(req.params.id as string);
        if (!book) {
            return res.status(404).json({
                 status:404,
                 error: 'Not Found',
                 message: 'Not found' 
            })
        };
        return res.json({
            status:200,
            data:book,
            message:'Book fetched successfully'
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
    createBook: async(req: Request, res: Response) => {
        const book = await BookService.create(req.body);
        return res.status(201).json({
            status:201,
            data:book,
            message:'Book created successfully',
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
    updateBook: async (req: Request, res: Response) => {
        const book = await BookService.update(req.params.id as string, req.body);
        if (!book) {
            return res.status(404).json({
                status:404,
                error: 'Not Found', 
                message: 'Not found' 
            });
        }
        return res.json({
            status:200,
            data:book,
            message:'Book updated successfully'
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
    deleteBook: async(req: Request, res: Response) => {
        const success = await BookService.delete(req.params.id as string);
        // console.log('Delete operation success status:', success);
        if (!success) {
            return res.status(404).json({ 
                status:404,
                error: 'Not Found',
                message: 'Not found' 
            })
        };
        return res.status(200).json({
            status:200,
            data:success,
            message:'Book deleted successfully'
        });
    }
};