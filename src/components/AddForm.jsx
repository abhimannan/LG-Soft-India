import { useState } from "react";
import { useDispatch } from "react-redux";
import {addTask} from "../features/TodosSlice/Todo";
 
function AddForm() {
    let [task,setTask] = useState("");
    let dispatch = useDispatch();

    let handleChange = (e)=> {
        setTask(e.target.value);
    }

    let handleSubmit = (e)=> {
        e.preventDefault();
        console.log(task);
        // dispatch(action()) : trigger the action
        dispatch(addTask(task));// dispatch() takes an action and the actions takes the value(task)
        // console.log("exceguting");
        setTask("");
    }
    return(
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" name="task" onChange={handleChange}/>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}
export default AddForm;