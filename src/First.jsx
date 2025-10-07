/* eslint-disable no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import { useState } from "react";
import Second from "./Second.jsx";

export const userContext = createContext();

function First(){
    const[user, setUser] = useState("John");

    return (
        <div>
            <userContext.Provider value={user}>
      <h1>{`Hello ${user}!`}</h1>
      <Second />
    </userContext.Provider>
        </div>
    )
}
export default First
