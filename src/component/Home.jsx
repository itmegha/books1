import { useSearchParams } from "react-router-dom";

function Home(){
    const[data,setData] = useSearchParams();//
    console.log(data.get('name'));
    console.log(data.get('email'));
    return(
        <>
        <p>This is Home Component</p>
        <button
        onClick={()=>{
            setData({name:data.get('name'),email:'neha@gamil.com'})
        }}
        >change</button>
        <p>{data.get('name')}</p>
        <p>{data.get('email')}</p>
        </>
    )
}
export default Home;