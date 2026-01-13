import { Book } from '../models/book.model';
import crypto from 'crypto';

const uuid = crypto.randomUUID();


const books: Book[] = [];
console.log('BookService initialized with empty book list.',books);

export const BookService = {
getAll: () => books,


getById: (id: string) => books.find(b => b.id === id),


create: (data: Omit<Book, 'id'>) => {
    const book: Book = { id: uuid, ...data };
    // console.log('Creating book with data:', book);
books.push(book);
return book;
},


update: (id: string, data: Partial<Book>) => {
const index = books.findIndex(b => b.id === id);
if (index === -1) return null;
books[index] = { ...books[index], ...data };
return books[index];
},


delete: (id: string) => {
const index = books.findIndex(b => b.id === id);
if (index === -1) return false;
books.splice(index, 1);
return true;
}
};