"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const book_controller_1 = require("../controllers/book.controller");
const upload_middleware_1 = __importDefault(require("../middlewares/upload.middleware"));
const router = (0, express_1.Router)();
router.get('/', book_controller_1.BookController.getBooks);
router.get('/:id', book_controller_1.BookController.getBook);
router.post('/', book_controller_1.BookController.createBook);
router.put('/:id', book_controller_1.BookController.updateBook);
router.delete('/:id', book_controller_1.BookController.deleteBook);
router.post('/import', upload_middleware_1.default.single('file'), book_controller_1.BookController.importBooks);
exports.default = router;
