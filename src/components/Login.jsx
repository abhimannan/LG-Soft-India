import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {loginUser} from "../features/UserSlice/userSlice";

function Login() {
    // navigation to another page
    const navigate = useNavigate();
    const dispatch = useDispatch();

    let [username,setUsername] = useState("");
    let [password,setPassword] = useState("");
    
    let handleUser = (e)=> {
        // e.preventDefault();
        setUsername(e.target.value);
    }

    let handlePassword = (e)=> {
        // e.preventDefault();
        setPassword(e.target.value);
    }

    let handlesubmit = (e)=> {
        e.preventDefault();// to avoid the default submission
        // navigate("/employee",{// data can be passed
        //     state : { // store inside the browser history => we can access using "useLocation()"
        //         username : username,
        //         password : password,
        //     }
        // });
        dispatch(loginUser({
            username : username,
            password : password,
        }));
        navigate("/employee");
    }
    
    return(
        <>
            <h1>Form for the login username</h1>
            <hr />
            <form onSubmit={handlesubmit}>
                <input type="text" name="name" value={username} onChange={handleUser}/>
                <input type="password" name="password" value={password} onChange={handlePassword}/>
                <button type="submit">submit</button>
            </form>
        </>
    )
}
export default Login;