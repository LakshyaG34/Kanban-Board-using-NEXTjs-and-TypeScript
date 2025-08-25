"use client";
import React, { useState, useEffect, FC } from "react";
import { CgGirl } from "react-icons/cg";
import { IoIosAdd } from "react-icons/io";
import { IoIosMore } from "react-icons/io";
import type { User } from "../types/apiResponse";

import ItemCard from "./itemCard";

// interface UserProps {
//   users: User[];
// }

const apiURL = "https://api.quicksell.co/v1/internal/frontend-assignment";

const User: FC = () => {
  // const users :  = apiURL[1];
  const [users, setUsers] = useState<User[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(apiURL);
        if (!res.ok) {
          throw new Error("Error in fetching the data");
        }
        const response: { tickets: any[]; users: User[] } = await res.json();
        setUsers(response.users);
        setTickets(response.tickets);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);
  return (
    // <div className=
    <div className="flex flex-row gap-16 items-center">
      {users.map((user: User) => {
        const userTickets = tickets.filter(
          (ticket) => ticket.userId === user.id
        );
        return (
          <div className="flex flex-col justify-center">
            <div className="flex flex-row justify-between items-center">
              <div className="flex flex-row items-center gap-2">
                <CgGirl />
                <span>{user.name}</span>
              </div>
              <div className="flex flex-row items-center gap-2">
                <IoIosAdd />
                <IoIosMore />
              </div>
            </div>
            <div className="flex flex-col gap-2">
                {
                    userTickets.length > 0 ? (
                        userTickets.map((ticket) =>(
                            <ItemCard key = {ticket.id} ticket = {ticket}/>
                        ))
                    ) : (
                        <p className="text-gray-400 text-sm">No tickets Assigned</p>
                    )
                }
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default User;
