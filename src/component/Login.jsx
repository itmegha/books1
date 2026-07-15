import { useState } from "react";

function Login(){
    const [formdata,setFormdata] = useState({
       name:"",
       email:"",
       password:"",
       age:0,
       city:"",
       phone:0,
       sub:false ,
       country:""
    });

   const[error,setError]  = useState({})
   
   const pass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
   const ph = /^[6-9]\d{9}$/;

   //(cond)?xyz:pqr
    const onsubmitHandler = (event)=>{
        event.preventDefault();
         setError({});
        console.log(formdata);
        if(!formdata.name){
            // alert("Enter something!!!");
            setError({
                message1:"Enter something!!!"
            })
            return;
        }
        else if(!formdata.email){
            //    alert("Enter something!!!");
               setError({
                message2:"Enter something!!!"
            })
            return;
        }
        else if(!pass.test(formdata.password)){
               setError({
                message3:"Weak Password!!!"
            })
            return;
        }
        else if(formdata.age < 18){
            //  alert("Not eligible !!!");
             setError({
                message4:"Not eligible !!!"
            })
            return;
        }
          else if(!ph.test(formdata.phone)){
              setError({
                message5:"Should Be 10 digit"
            })
            return;
        } 
        
    }
    const onchangeHandler = (event)=>{
         setFormdata({
            ...formdata,//previous data
            [event.target.name]:event.target.type === 'checkbox'?event.target.checked:event.target.value //
         });      
    }
    return(
        <>
        <p>This is Login Component</p>
        <form onSubmit={onsubmitHandler}>
            <label for= "name">Username : </label>
            <input type="text"
            id="name"
            name="name" 
            value={formdata.name}
            onChange={onchangeHandler}
            /><span style={{color:'red'}}>{error.message1}</span>
            <br/><br/>
            <input 
            type="email"
            name="email" 
            value={formdata.email}
            onChange={onchangeHandler}
            />
            {error.message2}
            <br/><br/>
            <input 
            type=""text
            name="password" 
            value={formdata.password}
            onChange={onchangeHandler}
            />
             {error.message3}
            <br/><br/>
              <input 
            type="number"
            name="age" 
            value={formdata.age}
            onChange={onchangeHandler}
            />
             {error.message4}
            <br/><br/>
            <textarea
            rows={5}
            cols={10}
            name="city" 
            value={formdata.city}
            onChange={onchangeHandler}
            
            />
             <br /><br />
             <input type="tel"
             name="phone"
             value={formdata.value}
             onChange={onchangeHandler}
             
             />
              {error.message5}
             <br /><br />
            <select 
              name="country"
              value={formdata.country}
              onChange={onchangeHandler}
            >
                <option value="">Select</option>
                <option value="INDIA">INDIA</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="JAPAN">JAPAN</option>
            </select>
            <br /><br />
            <label for="sub">Subscription : </label>
            <input type="checkbox" 
            name="sub"
            id="sub" 
            // value={formdata.sub}
            checked = {formdata.sub}
            onChange={onchangeHandler}
            />
            <br/><br/>
            <button type="submit">Submit</button>
        </form>
        <p>{JSON.stringify(formdata)}</p>
        </>
    )
}
export default Login;