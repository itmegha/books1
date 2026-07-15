import { useState } from "react";
import { useContext } from "react";
import { Themecontext } from "../context/Themecontext";

function Contact(){
     const {theme} = useContext(Themecontext);
     console.log(theme);
    const [username,setUsername] = useState("Megha");
    const onSubmitHandler = (event)=>{
        event.preventDefault();
        console.log(username);
    }
    const onchangeHandler = (event)=>{
      console.log(event.target.value);
      setUsername(event.target.value);
    }
    return(
        <>
        <p>Single input using useState</p>
        <form onSubmit={onSubmitHandler}>
            <input 
            value={username}
            onChange={onchangeHandler}
            /><br/><br />
            <button type="submit">Submit</button>
        </form>
        </>
    )
}
export default Contact;