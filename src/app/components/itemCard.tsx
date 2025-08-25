"use client"
import React, {useEffect, useState, FC} from "react"
import {apiRes} from "../types/apiResponse"
import { IoIosAnalytics } from "react-icons/io";
import { IoIosMore } from "react-icons/io";
// import User from "./user"

const apiURL = "https://api.quicksell.co/v1/internal/frontend-assignment";

interface ItemCardProps {
    ticket :{
        id : string;
        title : string;
        tag : string[];
        status : number;
        priority : number;
    }
}

const ItemCard : FC<ItemCardProps> = ({ticket})  =>{
    // const [data, setData] = useState<apiRes | null>(null);
    // useEffect(() =>{
    //     const fetchData = async() =>{
    //         try{
    //             const res = await fetch(apiURL);
    //             if(!res.ok)
    //             {
    //                 throw new Error("Error in fetching the data")
    //             }
    //             const response : apiRes = await res.json();
    //             setData(response);
    //         }catch(error)
    //         {
    //             console.log(error);
    //         }
    //     }
    //     fetchData();
    // }, []);

    // const users = data ? 
    
    return(
        <div className="bg-amber-100 text-black p-3">
            <div className="flex justify-between items-center">
                <span>{ticket.id}</span>
                <IoIosAnalytics/>
            </div>
            <p>
                {ticket.title}
            </p>
            <div className="flex flex-row items-center gap-2 text-xs text-gray-600">
                <IoIosMore/>
                <span>{ticket.tag[0]}</span>
                <span>Status : {ticket.status}</span>
            </div>
        </div>
    )
}

export default ItemCard;

// {data ? (<div className="flex flex-col">
// <div className="flex flex-row justify-between items-center">
//     <span>{data.tickets[0].id}</span>
//     <IoIosAnalytics />
// </div>
// <div className="flex flex-row items-left">
//     <p>{data.tickets[0].title}</p>
// </div>
// <div className="flex flex-row items-center gap-1">
//     <IoIosMore />
//     <span>{data.tickets[0].tag}</span>
//     <p>User id : {camId}</p>
// </div>
// {/* <User users = {data.users}/> */}
// </div>) : <p>Loading</p>}