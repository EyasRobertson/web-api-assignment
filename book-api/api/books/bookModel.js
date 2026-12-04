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
const publishedValidator = (date) => {
  return date < new Date();
}
const startValidator = (date) => {
  return date >= new Date();
}
const finishedValidator = (date) => {
  return date <= new Date();
}
BookSchema.path("published").validate(publishedValidator);
BookSchema.path("started_reading").validate(startValidator);
BookSchema.path("finished_reading").validate(finishedValidator);


export default mongoose.model('Book', BookSchema);
