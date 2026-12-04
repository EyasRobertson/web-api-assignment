import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const BookSchema = new Schema({
  title:  String,
  author:  String ,
  published: Date,
  done: Boolean,
  rating: {type: String, enum: ["Low","Medium","High"]},
  started_reading:Date,
  finished_reading: Date
});

export default mongoose.model('Book', BookSchema);
