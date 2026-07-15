import { useState } from "react";
import { useEffect } from "react";

export const useApi = (url)=>{
  const[data,setData] = useState([]);
  const[loading,setLoading] = useState(true); 
   useEffect(()=>{
     setLoading(true);
     fetch(url)
    .then(data=>data.json())
    .then(data1=>setData(data1))
    .finally(()=>setLoading(false));
    },[url])

     console.log(data);
     return {data,loading};
}