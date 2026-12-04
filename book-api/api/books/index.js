import express from 'express';
import Book from './bookModel';
import { v4 as uuidv4 } from 'uuid';
import asyncHandler from 'express-async-handler';
import { booksData } from './phonyData';

const router = express.Router(); 

//get all books 
router.get('/',async(req,res)=>{
	const books = await Book.find();
	res.status(200).json(books);
});
//get book details
router.get('/:id',async(req,res)=>{
	const book = await Book.find({_id:req.params.id});
	if(!book){
		return res.status(404).json({status:404,msg:'Book not found'});
	}
	return res.status(200).json(book);
});

//create a book
router.post('/',asyncHandler(async(req,res)=>{
	const book = await Book(req.body).save();
	res.status(201).json(book);
}));

//update a book
router.put('/:id',async(req,res)=>{
	if(req.body._id) delete req.body._id;
	const result = await Book.updateOne({
		_id:req.params.id,
	},req.body);
	if(result.matchedCount){
		res.status(200).json({code:200,msg:'book updated'});
	}
	else{
		res.status(404).json({code:404,msg:'unable to find book'});
	}
});

//delete a book
router.delete('/:id',async(req,res)=>{
	const result = await Book.deleteOne({
		_id:req.params.id,
	});
	if(result.deletedCount){
		res.status(204).json();
	}
	else{
		res.status(404).json({code:404,msg:'Count not find book'});
	}
});


export default router;
