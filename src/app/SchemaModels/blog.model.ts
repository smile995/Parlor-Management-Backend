import mongoose, { Schema } from "mongoose";
import { IBlog, IComment } from "../Interfaces/blog.interface";
import slugify from "slugify";


const CommentSchema = new Schema<IComment>(
  {
    user: { type: String, required: true, trim: true },
    comment: { type: String, required: true, trim: true },
    date: { type: Date, default: Date.now },
  },
  { _id: false } 
);

// Blog schema
const BlogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String,  unique: true, lowercase: true },
    author: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true }],
    description: { type: String, required: true },
    image: { type: String, required: true },
    likes: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    comments: { type: [CommentSchema], default: [] },
    status: {
      type: String,
      enum: ["Draft", "Published", "Archived"],
      default: "Published",
    },
    readingTime: { type: String },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

BlogSchema.pre("save",function(next){
  if(this.isModified("title")|| this.isNew){
    const base= slugify(this.title,{lower:true})
    this.slug=`${base}-${Date.now()}`
  }
  next();
})

export const BlogModel = mongoose.model<IBlog>("Blog", BlogSchema);
