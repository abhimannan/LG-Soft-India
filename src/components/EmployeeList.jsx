// import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function EmployeeList() {
    let data = useSelector((state)=> state.employee);
    // let data = useLocation();
    console.log(data);
    let employees_data = data.employees;

    return(
        <>
            <h1>All employee details</h1>
            <hr />
            <ul>
                {
                    employees_data.map((data,key)=> {
                        return <ul>
                            <li>{data.employeename}</li>
                            <li>{data.employeeId}</li>
                        </ul>
                    })
                }
            </ul>

        </>
    )
}
export default EmployeeList;