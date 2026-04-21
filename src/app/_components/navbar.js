"use client"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { Bookmark } from "lucide-react"
import { Search } from "lucide-react"
import Link from "next/link"
import { Roboto } from "next/font/google"

const myFont = Roboto({
  subsets: ["latin"],
  weight: "400",
});

export default function Navbar() {
    return (
        <>
            <div className={`z-20 bg-black/50 backdrop-blur-md fixed top-0 left-0 h-fit p-2.5 w-full px-8 flex justify-center items-center ${myFont.className}`}>
                <motion.div className="w-2/4 flex justify-center items-center text-xl gap-12">
                    <Link href={"/profiles"} className="hover:font-bold">Profiles</Link>
                    <Link href={"/adduser"} className="hover:font-bold">Add User</Link>
                    <Link href={"/signup"} className="hover:font-bold">Sign up</Link>
                    <Link href={"/login"} className="hover:font-bold">Log in</Link>


                </motion.div>
               
            </div>
        </>
    )
}