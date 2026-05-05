import user from "../models/user.models.js";
import { StatusCodes } from "http-status-pro-js";;
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import logger from "../logger/log.js";

export async function  registerusercontrollers(req,res) {
    try {
        let {name,email,password, avator} = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword= await bcrypt.hash(password, salt);
        const isuser = await user.findOne({email});
        if (isuser) {
            return res.status(StatusCodes.BAD_REQUEST.code).json({
                code:StatusCodes.BAD_REQUEST.code,
                message:"User already exists",
                data:null,
            });
        }

        const newuser = await user.create({
            name,
            email,
            password: hashedPassword,
            avator,
        });

        const token = jwt.sign(
            {id:newuser._id},
            process.env.JWT_SECRET,{expiresIn: "1d"}
        );

        return res.status(StatusCodes.CREATED.code).json({
            code:StatusCodes.CREATED.code,
            message: "User created successfully",
            data:{
                email:newuser.email,
                avator:newuser.avator,
                token,
            },
        })

     
     
     
    } 
    catch (error) {
        console.log("error from register:", error);
        logger.error("error from register:", error)
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error",
            data:null,
        });
    }
    
}
    

    
    
    
























        
    
export async function loginusercontrollers(req,res) {
    try{
        let {email,password}= req.body
        let isuser = await user.findone({email}),
        if(!isuser){
            res.status(StatusCodes.BAD_REQUEST.code).json({
                code:StatusCodes.BAD_REQUEST.code,
                message:"user not found",
                data:null
            })
            return 
        }

        let haspassword = bcrypt.hash(password,isuser.password)
        if(!haspassword){
            res.status(StatusCodes.BAD_REQUEST.code).json({
                code:StatusCodes.BAD_REQUEST.code,
                message:"email or password is wrong",
                data:null

        })
        return 

    }


    const token = jwt.sign(
            {id:isuser._id},
            process.env.JWT_SECRET,{expiresIn: "1d"}
        );

    res.status(StatusCodes.OK.code).json({
        code:StatusCodes.OK.code,
        message:"user login",
        data:{ name:isuser.name,email:isuser.email,token}
    })

   



    

    }catch (error){
        console.log("error from register:", error);
        logger.error("error from register:", error)
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error",
            data:null,

    });
    }
    

}

