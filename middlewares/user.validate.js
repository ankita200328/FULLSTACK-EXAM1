import joi from "joi"
import {StatusCodes} from "http-status-pro-js"
 export function uservalidatesignup(req,res,next){
    try {
        let userSchema = joi.object({
            name:joi.string().trim().lowercase().min(3).max(200),
            email:joi.string().trim().required(),
            password:joi.string().trim().min(3).max(200).required(),
            avatar:joi.string().trim()
        })


        let {value,error} = userSchema.validate(req.body)
        if(error){
            return res.status(StatusCodes.BAD_REQUEST.code).json({
                code:StatusCodes.BAD_REQUEST.code,
                message:error.message,
                data:null
            })

        }
        req.body=value;
        next()

            
        }

    catch (error) {
        console.log("user validate", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR.code).json({
            code:StatusCodes.INTERNAL_SERVER_ERROR.code,
            message:StatusCodes.INTERNAL_SERVER_ERROR.message,data:null
        })
    }
}



 export function uservalidatelogin(req,res,next){
    try {
        let userSchema = joi.object({
             email:joi.string().trim().required(),
            password:joi.string().trim().min(3).max(200).required(),
            
        })


        let {value,error} = userSchema.validate(req.body)
        if(error){
            return res.status(StatusCodes.BAD_REQUEST.code).json({
                code:StatusCodes.BAD_REQUEST.code,
                message:error.message,
                data:null
            })

        }
        req.body=value;
        next()

            
        }

    catch (error) {
        console.log("user validate", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR.code).json({
            code:StatusCodes.INTERNAL_SERVER_ERROR.code,
            message:StatusCodes.INTERNAL_SERVER_ERROR.message,data:null
        })
    }
}


