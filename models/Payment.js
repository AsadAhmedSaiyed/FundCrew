import mongoose, { mongo } from "mongoose";
import { type } from "os";

const {Schema, model} = mongoose;

const PaymentSchema = new Schema({
    from_username:{type : String, required: true},
    to_username:{type:String, required:true},
    oid:{type:String, required:true},
    paymentIntentId:{type:String, required:true},
    msg:{type:String},
    amount:{type:Number,required:true},
    createdAt:{type:Date,default: Date.now},
    done:{type:Boolean,default:false}
});

export default mongoose.models.Payment || mongoose.model("Payment",PaymentSchema);