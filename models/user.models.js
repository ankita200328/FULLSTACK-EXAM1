import mongoose from "mongoose";
let userSchema = mongoose.Schema({
    email:{ 
    type: String,
    trim: true,
    required:true,
    maxlength:[200,"please enter valid email"],
    minlength: [20, "please enter valid email"],
    },
    password: {
        type: Number,
        trim: true,
        required: true,
        maxlength:[20, "please enter valid password"],
        minlength:[10, "please enter valid password"],


    },
    avatar:{
        
    }


    
})
let user = mongoose.models("user", userSchema);
export default user