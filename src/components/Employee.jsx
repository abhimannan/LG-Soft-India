
// import {useLocation} from "react-router-dom"; // to access the data from the another page thorugh routing,stored in the browser history api
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { addEmployee } from "../features/Employeslice/Employe";

function Employee() {
    // read the data from the store
    let user = useSelector((state)=> state.user);
    let dispatch = useDispatch();
    // console.log(user.username);

    // let data = useLocation();
    let navigate = useNavigate();

    // console.log(data.state.username);
    // console.log(data.state.password);

    const [employeename,setEmployeename] = useState("");
    const [employeeId,setEmployeeId] = useState("");
    
    let handleEmployeename = (e)=> {
        setEmployeename(e.target.value);
    }

    let handleEmployeeId = (e)=> {
        setEmployeeId(e.target.value);
    }

    let handleAddEmployee = (e)=> {
        e.preventDefault();
        dispatch(addEmployee({
            employeename,
            employeeId
        }));

        navigate("/employeelist");

    }

    return(
        <>
            <h2>User Details display</h2>

            {
                user.username ? <h2>Welcome : {user.username}</h2> : <h2>Welcome : Guest</h2>
            }

            <form onSubmit={handleAddEmployee}>
                <input type="text" value={employeename} onChange={handleEmployeename}/>
                <input type="text" value={employeeId} onChange={handleEmployeeId}/>
                <button type="submit">Add Employee data</button>
            </form>
        </>
    )
}
export default Employee;