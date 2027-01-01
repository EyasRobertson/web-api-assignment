import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const BookSchema = new Schema({
	userId: {
		type: Schema.Types.ObjectId,
		ref: 'User'},
	title: { type: String, required: true },
	author: { type: String, required: true },
	published: Date,
	genres:{type:[String],
			enum:["Fantasy","Sci-Fi","Non-Fiction","Romance","Mystery","Horror","YA"]},
	rating: {type: String, enum: ["","One","Two","Three","Four","Five"]},
	started_reading:Date,
	finished_reading: Date
});
//validates that it was published before the current date
const publishedValidator = (date) => {
  return date < new Date();
}
//validates that the date is not in the future
const startValidator = (date) => {
  return date >= new Date();
}

BookSchema.path("published").validate(publishedValidator);
BookSchema.path("started_reading").validate(startValidator);
BookSchema.path("finished_reading").validate(startValidator);


export default mongoose.model('Book', BookSchema);
