import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "../Hooks/useApi";
import { Link } from "react-router-dom";

function Productdetails(){

     const navigate = useNavigate();
     const params = useParams();//to get id from path
     console.log(params.pid);
     const{data} = useApi(`http://localhost:3000/product/${params.pid}`);
     console.log(data);
    return(<>
            <div className="card" style={{width:300}}>
                <img className="card-img-top" 
                src={data.img1}
                 alt="Card image" />
                    <div className="card-body">
                        <h4 className="card-title">{data.id}</h4>
                        <p className="card-text">{data.name}</p>
                        <p className="card-text">{data.category}</p>
                         {/* <p className="card-text">{props.description}</p> */}
                          <p className="card-text">{data.price}</p>
                          <button 
                          className="btn btn-danger">
                            <Link id="link1"
                            onClick={()=>{
                              setTimeout(()=>{
                               navigate('/products')
                              },1000)  
                            }}
                            >GoBack</Link></button>

                            <button className="btn btn-success">AddToCart</button>
                    </div>
            </div>
    </>)
}

export default Productdetails;