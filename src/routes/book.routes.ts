import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import upload from '../middlewares/upload.middleware';


const router = Router();


router.get('/', BookController.getBooks);
router.get('/:id', BookController.getBook);
router.post('/', BookController.createBook);
router.put('/:id', BookController.updateBook);
router.delete('/:id', BookController.deleteBook);


router.post('/import', upload.single('file'), BookController.importBooks);


export default router;