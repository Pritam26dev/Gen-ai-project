const userModel=require("../models/user.model")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

/**
 * @name RegisterUsercontroller
 * @description Register user with the help of this expects name email and password
 * @access Public
 */


async function RegisterUsercontroller(req,res){
    const {username,email,password}=req.body

    if(!username || !email || !password){
        return res.status(400).json({
            message:"all fields are required"
        })
    }
    const isuserAlreadyExists =await userModel.findOne({
        $or:[{username} ,{email}]
    })

    if(ifuserAlreadyExists){
        return res.status(400).json({
            message:"account already exists with this username or email address"
        })
    }
    const hash=await bcrypt.hash("password",salt)

    const user=await userModel.create({
        username,
        email,
        password:hash
    })

    const token=jwt.sign({
        id:user._id,username:user.username
    },
    process.env.JWT_SECRET,
    {
        expiresIn:"1d"
    }
    )

    res.cookie("token",token)

    res.status(201).json({
        message:"user registered successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

/**
 * @name loginUsercontroller
 * @description Login user , expects email and password in the req body
 * @access Public
 */


async function loginUsercontroller(req,res){
    const {email,password}=req.body

    const user=await userModel.findOne({
        email
    })

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const isPasswordValid= await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }
    const token=jwt.sign({
        id:user._id,username:user.username
    },
    process.env.JWT_SECRET,
    {
        expiresIn:"1d"
    }
    )
    res.cookie("token",token)
    res.status(200).json({
        message:"User loggedin successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })

}

module.exports={
    RegisterUsercontroller,
    loginUsercontroller
}