import mongoose from "mongoose";

const {Schema, model} = mongoose;

const UserSchema = new Schema({
    email: {type:String,required:true},
    name:{type:String},
    username:{type:String},
    profilePic:{type:String},
});

export default mongoose.models.User || mongoose.model("User",UserSchema);