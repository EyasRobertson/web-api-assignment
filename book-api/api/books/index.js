import express from 'express';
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

export default router;
