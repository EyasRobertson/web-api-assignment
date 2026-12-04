import express from 'express';
import { v4 as uuidv4 } from 'uuid';

import { booksData } from './phonyData';

const router = express.Router(); 

// Get all books from phony data
router.get('/', (req, res) => {
    res.json(booksData);
});

//get a books details from phony data 
router.get('/:id',(req,res)=>{
	const { id } = req.params
	const book = booksData.books.find(book=>book.id ===id);
	if(!book){
		return res.status(404).json({status:404,msg:'Book not found'});
	}
	return res.status(200).json(book);
});

//add a book to phony data
router.post('/',(req,res)=>{
	const {title,author,published}=req.body;
	const newBook={
		id:uuidv4(),
		title,
		author,
		published
	};
	booksData.books.push(newBook);
	res.status(201).json(newBook);
	booksData.total_results++;
});

//update phony data 
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const bookIndex = booksData.books.findIndex(book => book.id === id); 
    if (bookIndex === -1) {
        return res.status(404).json({ status: 404, message: 'book not found' });
    }
    const updatedBook = { ...booksData.books[bookIndex], ...req.body, id:id };
    booksData.books[bookIndex] = updatedBook;
    res.json(updatedBook);
});

//delete a phony book
router.delete('/:id',(req,res)=>{
	const{id}=req.params;
	const bookIndex = booksData.books.findIndex(book=>book.id ===id);
	
	if(bookIndex === -1) return res.status(404).json({status:404,msg:'book not found'});
	
	booksData.books.splice(taskIndex, 1);
	res.status(204).send();
	booksData.total_results--;
});

export default router;
