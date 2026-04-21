"use client"
import { Roboto } from "next/font/google"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { Users, UserPlus, Heart, Bookmark } from "lucide-react"

const myFont = Roboto({
  subsets: ["ExtraBold 800"],
  weight: "900",
});

export default function ProfileCard(props) {
    return (
        <>
            <div className={`m-0 w-75 h-fit pb-4 overflow-hidden rounded-3xl  bg-white flex flex-col justify-center items-center gap-1 ${myFont.className}`}>
                <div className=" mt-3 h-1/3 w-full flex justify-center items-center">
                    <div className="w-40 h-40 rounded-full overflow-hidden">
                    <img src={props.image}></img>
                    </div>
                </div>
                <div className="h-2/4 w-full">
                    <h2 className="text-black font-bold text-3xl text-center">{props.name}</h2>
                    <h2 className=" text-gray-600 text-sm text-center">{props.username}</h2>
                    <div className="w-full h-fit flex justify-center items-center">
                        <button onClick={()=>{return(alert(props.name))}} className="mt-1 w-28 h-10 bg-blue-500 rounded-3xl hover:bg-blue-700 flex justify-center items-center gap-2">Follow <UserPlus size={17}></UserPlus> </button>
                    </div>
                </div>
                <div className="h-1/5 w-full mt-4">
                    <div className="h-fit w-full flex justify-between pl-10 pr-10 items-center text-black">
                        <div className="flex justify-center items-center flex-col">
                            <Users/>
                            <h1>{props.friends}</h1>
                        </div>
                        <div className="flex justify-center items-center flex-col">
                            <Bookmark/>
                            <h1>{props.saves}</h1>
                        </div>
                        <div className="flex justify-center items-center flex-col">
                            <Heart/>
                            <h1>{props.likes}</h1>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}