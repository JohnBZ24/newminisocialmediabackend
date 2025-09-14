import mongoose from "mongoose";
const { Schema } = mongoose;
const postSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "user", required: true },
  content: { type: String, required: true, maxlength: 280 },
  image: { type: String, default: "" },
  likes: [{ type: Schema.Types.ObjectId, ref: "user" }],
  commentCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});
postSchema.index({ userId: 1 });
postSchema.index({ createdAt: -1 });
postSchema.index({ userId: 1, createdAt: -1 });
export default mongoose.model("post", postSchema);
