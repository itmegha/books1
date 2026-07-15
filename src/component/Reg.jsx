import { useForm } from "react-hook-form";

function Reg() {

    const{register,handleSubmit,formState:{errors}} = useForm();
    const handleSubmit1 = (data)=>{
        console.log(data);
    }
    return (
        <>
            <div className="row">
                <div className="col-md-4"></div>
                <div className="col-md-4">
                    <form onSubmit={handleSubmit(handleSubmit1)}>
                         <div className="mb-3 mt-3">
                            <label htmlFor="username" className="form-label">Username :</label>
                            <input type="text" className="form-control"
                                id="username" placeholder="Enter username"
                                name="username" 
                                 {...register('username',{
                                  required :{
                                    value:true,
                                    message:"Enter Something"
                                  } ,
                                  minLength:{
                                    value:5,
                                    message:"Minimum characters 5"
                                  },
                                  maxLength:{
                                    value:20,
                                    message:"Maximum characters 20"
                                  }
                                 })}
                                /><span style={{color:'red'}}>{errors.username?.message}</span>     
                        </div>
                        <div className="mb-3 mt-3">
                            <label htmlFor="email" className="form-label">Email:</label>
                            <input type="email" className="form-control"
                                id="email" placeholder="Enter email"
                                name="email" 
                                 {...register('email', {required :{
                                    value:true,
                                    message:"Enter Email"
                                  }  
                                 })}
                                /><span style={{color:'red'}}>{errors.email?.message}</span>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="pwd" className="form-label">Password:</label>
                            <input type="password" className="form-control"
                                id="pwd" placeholder="Enter password"
                                name="password"
                                {...register('password',
                                    {required:true,
                                        pattern:{
                                            value : /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                                            message:"Weak Password"
                                        }
                                    }
                                )}
                                /><span style={{color:'red'}}>{errors.password?.message}</span>
                        </div>
                         <div className="mb-3">
                            <label htmlFor="phone" className="form-label">Phone:</label>
                            <input type="tel" className="form-control"
                                id="phone" placeholder="Enter phone"
                                name="phone"
                                {...register('phone',{
                                    required:true,
                                     pattern:{
                                            value : /^[6-9]\d{9}$/,
                                            message:"Enter Correct Phnone Number"
                                        }
                                })}
                                /><span style={{color:'red'}}>{errors.phone?.message}</span>
                        </div>
                         <div className="mb-3">
                            <label htmlFor="age" className="form-label">Age:</label>
                            <input type="number" className="form-control"
                                id="age" placeholder="Enter age"
                                name="age"
                                {...register('age',{
                                    required:true,
                                    min:{
                                        value:18,
                                        message:"Min age should be 18"
                                    },
                                    max:{
                                        value:65,
                                        message:"Max age should be 65"
                                    }
                                })}
                                /><span style={{color:'red'}}>{errors.age?.message}</span>
                        </div>

                        <div className="form-check mb-3">
                            <label className="form-check-label">
                                <input className="form-check-input" type="checkbox"
                                    name="remember"
                                    {...register('remember')}
                                    /> Remember me
                            </label>
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </form>
                </div>
                <div className="col-md-4"></div>
            </div>

        </>
    )
}
export default Reg;