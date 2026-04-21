"use client"
import { User } from "lucide-react";
import { KeyRound } from "lucide-react";
import { useState } from "react"
import "./signup.css"
export default function SignupPage() {
    const [data, setData] = useState({ username: "", pass: "" })
    const [confirmPassword, setConfirmPasswor] = useState("");
    async function sign() {
        console.log(data.pass.length)
        if (confirmPassword === data.pass && confirmPassword.length > 8) {
            const password = data.pass;
            const username = data.username;
            let res = await fetch("http://localhost:3000/api/signup", {
                method: "POST",
                body: JSON.stringify({ username, password })
            })

            res = await res.json()
            if (res.success) {
                alert(res.msg)
            }
            else {
                alert(res.msg)
            }
        }
        else{
            alert("Please Enter Same Password and length must be greater then 8");
        }

    }


    return (<>
        <div className="signbox overflow-hidden border-none">
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-70 h-70 rounded-tr-full rounded-tl-full bg-black">
                <div className="absolute rounded-tl-2xl -bottom-1 left-1/2 -translate-x-1/2 overflow-hidden w-22 h-34 bg-white door">
                    <div className="absolute rounded-tl-2xl bottom-0 left-4 w-25 h-36 top-0 transform -skew-y-8  bg-black">
                    </div>
                </div>
            </div>
        </div>
        <div className="w-full h-dvh flex justify-center items-center">
            <div className="flex flex-col gap-10 justify-center items-center">
                <h1 className="text-3xl">Sign up</h1>
                <div className="flex border-1 px-5 rounded-2xl gap-1 justify-center items-center">
                    <input
                        className="p-2 focus:ring-0 focus:outline-none"
                        type="text"
                        placeholder="Username"
                        value={data.username}
                        onChange={(e) => setData({ ...data, username: e.target.value })}
                    />
                    <User />
                </div>

                <div className="flex border-1 px-5 rounded-2xl gap-1 justify-center items-center">
                    <input
                        className="p-2 focus:ring-0 focus:outline-none"
                        type="password"
                        placeholder="Password"
                        value={data.pass}
                        onChange={(e) => setData({ ...data, pass: e.target.value })}
                    />
                    <KeyRound />
                </div>
                <div className="flex border-1 px-5 rounded-2xl gap-1 justify-center items-center">
                    <input
                        className="p-2 focus:ring-0 focus:outline-none"
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPasswor(e.target.value)}
                    />
                    <KeyRound />
                </div>
                <button className="bg-blue-500 h-10 px-10 rounded-2xl active:scale-95 hover:bg-blue-600" onClick={sign}>Sign Up</button>
            </div>
        </div>
    </>)
}

