"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
const crypto_1 = __importDefault(require("crypto"));
const uuid = crypto_1.default.randomUUID();
const books = [];
console.log('BookService initialized with empty book list.', books);
exports.BookService = {
    getAll: () => books,
    getById: (id) => books.find(b => b.id === id),
    create: (data) => {
        const book = { id: uuid, ...data };
        console.log('Creating book with data:', book);
        books.push(book);
        return book;
    },
    update: (id, data) => {
        const index = books.findIndex(b => b.id === id);
        if (index === -1)
            return null;
        books[index] = { ...books[index], ...data };
        return books[index];
    },
    delete: (id) => {
        const index = books.findIndex(b => b.id === id);
        if (index === -1)
            return false;
        books.splice(index, 1);
        return true;
    }
};
