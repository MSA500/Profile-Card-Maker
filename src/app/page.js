"use client"
import { Comic_Neue } from "next/font/google";
import { Roboto } from "next/font/google";
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useState } from "react"
import "./homestyle.css"

const comicRelief = Comic_Neue({
  subsets: ["latin"],
  weight: ["400", "700"],
});


const myFont = Roboto({
  subsets: ["ExtraBold 800"],
  weight: "900",
});

export default function Home() {
const [hovered, setHovered] = useState(false);
    return (
        <>
            <div className="w-full h-dvh flex flex-col  justify-center items-center page1">
                
                <motion.div className="circle relative"
                animate={{
                    rotate:-153,
                }}

                transition={{
                    repeat:Infinity,
                    repeatType:"mirror",
                    duration:5,
                    ease:"linear",
                }}
                
                >
                    <motion.div className="dot"
                        animate={{
                            scale:[0,1],
                            background:["linear-gradient(90deg, rgba(255, 0, 150, 0.4), rgba(13, 10, 18, 0.4))","linear-gradient(90deg, rgba(255, 0, 150, 0.4), rgba(13, 10, 18, 0.9))"]
                        }}
                        transition={{
                            duration:2
                        }}
                    >

                    </motion.div>
                </motion.div>
                <div className="wave"></div>
                <div className=" relative">
                <motion.h1
                    className={`z-10 text-7xl ${myFont.className}`}
                    animate={{
                        x: [-900, 0],
                        opacity: [0, 1]
                    }}
                    transition={{
                        duration: 1,
                        delay: 0.5,
                    }}
                >HELLO, I AM <span className=" text-yellow-400 ">SAAD</span>
                    <motion.div className="h-1 bg-amber-50"
                        whileInView={{
                            width: ["0", "100%"]
                        }}
                        transition={{
                            duration: 1,
                            delay: 1,
                            ease: "easeOut"
                        }}
                        viewport={{
                            once:false,
                            amount:0.2
                        }}
                    ></motion.div>
                   
                </motion.h1>
                 {/* <motion.div
                    whileInView={{
                        left:[0,"100%"],
                    }}
                    transition={{
                        duration:0.6,
                        ease:"easeIn",
                        delay:1,
                    }}
                    style={{
                        position:"absolute",
                        top:0,
                        bottom:0,
                        left:0,
                        right:0,
                        background:"linear-gradient(90deg, rgba(255, 0, 150), rgba(90, 0, 255))",
                        zIndex:20,
                        borderRadius:7
                    }}
                >

                </motion.div> */}
                </div>
            </div>
        </>
    )

}