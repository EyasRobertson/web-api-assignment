import dotenv from 'dotenv';
import express from 'express';
import './db';
import booksRouter from './api/books';

dotenv.config();

const app = express();

const port = process.env.PORT;

app.use(express.static('public'));
app.use(express.json());
app.use('/api/books',booksRouter);

app.listen(port,() => {
	console.info(`server running at ${port}`);
});