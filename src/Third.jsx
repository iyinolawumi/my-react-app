import { useContext } from "react";
import { userContext } from "./First";

function Third(){
    const user = useContext(userContext)
    return(
        <div>
            <h1>{`My name is ${user} again`}</h1>
        </div>
    )
}
export default Third