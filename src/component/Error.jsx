import { useRouteError } from "react-router-dom";

function Error(){
    const err = useRouteError();
    console.log(err);
    return(
        <>
        <h1>Something went wrong!!!</h1>
        <h2>{err.status}</h2>
        <h3>{err.statusText}</h3>
        <h4>{err.data}</h4>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzUKnxkokjRNjbbYxTWcPcpGMdXYWImNL0TbAwlDjVNMm61KuURAwv9Lc&s=10" alt="" />
        </>
    )
}

export default Error;