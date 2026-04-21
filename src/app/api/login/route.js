import { connectToDB } from "@/lib/db";
import { User } from "@/lib/models/users";
import mongoose from "mongoose";
import bcrypt from "bcrypt"
import { NextResponse } from "next/server";

export async function POST(req){

   try {
       await mongoose.connect(connectToDB)
        const {username, password}= await req.json()
        const checkUser = await User.findOne({username})
        if(!checkUser){
            return NextResponse.json({success:false , msg:"Username is Not correct"})
        }
        const isPasswordMatch = await bcrypt.compare(password,checkUser.password);
            if(isPasswordMatch){
                return NextResponse.json({success:true , msg:"Login Successful"})
            }
            else{
                return NextResponse.json({success:false , msg:"Password Incorrect!!! Bhag ja yahan sa..."})
            }
   } catch (error) {
        console.error(error)
        return NextResponse.json({success:false , msg:"Errrrrorrrr"})
   }
}