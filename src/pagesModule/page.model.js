import { Schema } from "mongoose";
const pageSchema = new Schema = ({
      userId:{type:Schema.Types.ObjectId,ref:"user",required:true},
      posts:[{type:Schema.Types.ObjectId,ref:"posts"}],
      headerInfo:{type:String,required:true},
      name:{type:String, required:true},
      createdAt:{type:Date,default:Date.now},
});
export default mongoose.model("Page",pageSchema);