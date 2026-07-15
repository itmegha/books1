import { useEffect, useState } from "react";
import Cardlist from "./Cardlist";
import { useApi } from "../Hooks/useApi";

function App(){

   const[url,setUrl] = useState('http://localhost:3000/product');
    const{data,loading} = useApi(url);
   
   // const[data,setData] = useState([]);
    // const fetchData = ()=>{
    //   fetch('http://localhost:3000/product')
    // .then(data=>data.json())
    // .then(data1=>setData(data1));
    // }
    // fetchData();

    const[cnt,setCnt] = useState(0);
    // useEffect(()=>{
    //  fetch('http://localhost:3000/product')
    // .then(data=>data.json())
    // .then(data1=>setData(data1));
    // },[cnt])

    
    // useEffect(()=>{
    //  fetch(url)
    // .then(data=>data.json())
    // .then(data1=>setData(data1));
    // },[url])

    //  console.log(data);
    return(
        <>
        <button
        className="btn btn-danger" 
        onClick={()=>{
          setCnt(cnt+1)
        }}
        >CallApi</button>

        <div id="div1">
            <button
            className="btn btn-success"
            onClick={()=>{
               setUrl('http://localhost:3000/product')
            }}
            >All</button>
            <button
              className="btn btn-danger"
              onClick={()=>{
               setUrl(`http://localhost:3000/product?category=Laptop`)
            }}
            >Laptop</button>
            <button
              className="btn btn-warning"
                onClick={()=>{
               setUrl(`http://localhost:3000/product?category=SmartPhone`)
            }}
            >SmartPhone</button>
            <button
              className="btn btn-primary"
                onClick={()=>{
               setUrl(`http://localhost:3000/product?category=Watch`)
            }}
            >Watch</button>
            <button
              className="btn btn-secondary"
                onClick={()=>{
               setUrl(`http://localhost:3000/product?category=TV`)
            }}
            >TV</button>
            <br /><br />
            {
              loading && <div 
              className="spinner-border text-success"></div>
            }
        </div>
         <Cardlist products = {data}/>
        </>
    )
}
export default App;