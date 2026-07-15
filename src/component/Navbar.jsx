import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Themecontext } from "../context/Themecontext";
import dark from '../assets/dark_mode.svg';
import light from '../assets/light_mode.svg';

function Navbar() {
    const {theme,setTheme} = useContext(Themecontext)
    console.log(theme);

    let myStyle = {};
    if(theme === 'dark'){
     myStyle = {
        background : 'red',
        color :'white'
      }
     }
     else if(theme === 'light'){
       myStyle = {
        background : 'pink',
        color :'black'
      } 
     } 
    return (
        <>
        <header>
            <nav className="navbar navbar-expand-sm "
            style={myStyle} 
            // onClick={()=>setTheme('dark')}
            >
                <div className="container-fluid">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            {/* <a className="nav-link" href="/home">Home</a> */}
                            <NavLink className="nav-link" to={"/home"}>Home</NavLink>
                        </li>
                        <li className="nav-item">
                            {/* <a className="nav-link" href="/about">About</a> */}
                            <NavLink className="nav-link" to={"/about"}>About</NavLink>
                        </li>
                        <li className="nav-item">
                            {/* <a className="nav-link" href="/reg">Register</a> */}
                            <NavLink className="nav-link" to={"/reg"}>Register</NavLink>
                        </li>
                         <li className="nav-item">
                            {/* <a className="nav-link" href="/login">Login</a> */}
                             <NavLink className="nav-link" to={"/login"}>Login</NavLink>
                        </li>
                        <li className="nav-item">
                            {/* <a className="nav-link" href="/products">Products</a> */}
                            <NavLink className="nav-link" to={"/products"}>Products</NavLink>
                        </li>
                         <li className="nav-item">
                            {/* <a className="nav-link" href="/products">Products</a> */}
                            <NavLink className="nav-link" to={"/contact"}>Contact</NavLink>
                        </li>
                        <li>
                            {/* ()?: */}
                            {
                                theme === 'light'?
                                (
                                    <img src={dark}
                                    onClick={()=>setTheme('dark')}
                                    />
                                )
                                :
                                (
                                    <img src={light} 
                                    onClick={()=>setTheme('light')}
                                    />
                                )
                            }
                        </li>
                        <li>
         <NavLink className="nav-link" to={"/app12"}>App12</NavLink>
                        </li>
                    </ul>
                </div>
            </nav>
            </header>
            <main>
              <Outlet/>
            </main>
        </>
    )
}
export default Navbar;