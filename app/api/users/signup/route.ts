import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server"




connect();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const {username, number, password} = reqBody;
        // validation 
        console.log(reqBody)

     const user = await User.findOne({number});

        if(user){
            return NextResponse.json({message: "User already exists"}, {status: 400});
        }
        // hash password
     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash(password, salt);

       const newUser = new User({
        username,
        number,
        password: hashedPassword
       })

       const savedUser = await newUser.save();
       console.log("User registered:", savedUser);
       
       // sending Mail
      
      return NextResponse.json({message: "User registered successfully. Please check your email to verify your account.",
        success: true,
        savedUser
      }, {status: 201});


    } catch (error: any) {
        return NextResponse.json({message: error.message}, {status: 500});

    }
}
