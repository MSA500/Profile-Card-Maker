import { connectToDB } from "@/lib/db";
import { User } from "@/lib/models/users";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        await mongoose.connect(connectToDB);
        console.log("Error a raha 111");

        const data = await User.find();
        return NextResponse.json({result:data});
    } catch (error) {
        console.log("Error a raha");
    }
    
}

export async function POST(req) {
    try{
    await mongoose.connect(connectToDB);
    const payload = await req.json();

    if(!payload.name || !payload.username){
        return NextResponse.json({success: false});
    }
    let user = new User(payload);
    await user.save();
    return NextResponse.json({success:true});
    }
    catch(error){
        console.log(error);
        return NextResponse.json({success:false,message:"Some error occur while Post api call"})

    }
}