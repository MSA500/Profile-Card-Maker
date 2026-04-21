import { connectToDB } from "@/lib/db";
import { User } from "@/lib/models/users";
import mongoose from "mongoose";
import bcrypt from "bcrypt"
import { NextResponse } from "next/server";

export async function POST(req) {
    try{
        const {username,password}=await req.json();
        if(!username || !password){
            return NextResponse.json({success:false , msg:"Input Error"})
        }
        mongoose.connect(connectToDB);
        const existUser = await User.findOne({ username })
        
        if(existUser){
            return NextResponse.json({success:false , msg:"User Exist Already Error"})
        }
        const hashedPass = await bcrypt.hash(password,10);
        const newUser = new User({username,password:hashedPass});
        await newUser.save();
        return NextResponse.json({success:true , msg:"Signup Successful"});

    }
    catch(error){
        console.log("Error in connection");
        return NextResponse.json({success:false , msg:"Connection Error"})
    }
}