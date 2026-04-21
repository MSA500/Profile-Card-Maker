
"use client"
import { Roboto } from "next/font/google"
import { AtSign } from "lucide-react"
import { Link } from "lucide-react"
import { UserPlus } from "lucide-react"
import { User } from "lucide-react"
import { useEffect, useState } from "react"
const myFont = Roboto({
    subsets:["latin"],
    weight:"600",
})



export function UiPage({data}){
    const [name,setName]=useState("");
    const [username,setUsername]=useState("");
    const [url,setUrl]=useState("");
    const [Found,setFound]=useState(false);
    const [loading,setLoading]=useState(false);

    const likes="0";
    const saves="0";
    const friends="0";

   useEffect(() => {
    if (!username) return;

    const exists = data.some(item => item.username === username);
    setFound(exists);

    console.log("Checking username:", username, "Exists:", exists);
}, [username, data]);

    async function add() {
        setLoading(true);
        const defaultImage = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM3FwFWSj9qohGE7FhrwJ-PlcK4-tLdWSlGg&s";
        const imageURL = url.trim() === "" ? defaultImage : url; 
        const password = "hihi";
        let InputData = await fetch("http://localhost:3000/api/user",{
            method: "POST",
            body:JSON.stringify({name,username,imageURL,likes,saves,friends,password})
        })
        
        InputData = await InputData.json();
        console.log(InputData);
        if(Found){
            alert("Please Change Username")
        }
        else if(InputData.success){
            alert("New user Added Successfully");
        }
        else{
            alert("Name and Username are Must")
        }

        setLoading(false);

    }
     
    return(<>
        <div className="w-full h-fit mt-30 flex justify-center items-center">
        <div className={`md:w-1/2 h-fit p-10 border-2 rounded-3xl bg-transparent ${myFont.className} flex flex-col justify-center items-center`}>
            <div>
                <h1 className="text-2xl mb-15">Add User</h1>
            </div>
            <InputField Comp={User} placeHold={"Enter name"} value={name} setValue={setName}/>

            <InputField className="relative" Comp={AtSign} placeHold={"Enter username"} value={username} setValue={setUsername} Found={Found}/>

            <InputField Comp={Link} placeHold={"Enter image URL"} value={url} setValue={setUrl}/>
            
            <div className="w-full flex justify-center items-center">
                <div className="w-1/2 h-13 mb-10 border-0 rounded-2xl overflow-hidden bg-blue-500 hover:bg-blue-600">
                    {loading? 
                    <button className="w-full h-full border-none flex justify-center items-center gap-3 text-amber-100">Creating...</button>
                    :
                    <button className="w-full h-full border-none flex justify-center items-center gap-3" onClick={add}>Add  <UserPlus /> </button>
                    }
                </div>
            </div>
        </div>
        </div>
    </>)
}

function InputField({Comp,placeHold,value,setValue,Found}){
    return(<>
        <div className="relative w-full mb-10 border-1 rounded-2xl flex justify-center items-center gap-2 p-2">
                <input className="w-full h-9 p-4 focus:outline-none focus:ring-0" placeholder={placeHold} onChange={(e)=>{setValue(e.target.value)}} value={value} />
                {Found ? <div className="bg-red-700/80 px-4 rounded-[7] absolute top-14"><h1>Username already Exist</h1></div>:<div></div>}

                <Comp/>
            </div>
    </>)
}