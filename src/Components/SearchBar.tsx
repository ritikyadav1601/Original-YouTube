import { useVideos } from "@/context/VideoContext"
import React, { useState } from "react";

export function SearchBar() {

    const {setQuery} = useVideos()
    const [input, setInput] = useState("");

    function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        if(input.trim() !== ""){
            setQuery(input);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="w-96 flex items-center border border-gray-500  rounded-4xl  text-sm pr-2 ">
                <input 
                type="text" 
                className="w-full   text-white border-none outline-none p-2" 
                placeholder="Search" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                />
                <button 
                type="submit"
                className=" text-gray-500 font-bold py-2 px-4 rounded inline-flex items-center  ">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                </button>
            </div>
        </form>
    )
}