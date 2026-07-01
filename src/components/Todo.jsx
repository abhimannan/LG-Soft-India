import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import AddForm from "./AddForm";
import {deleteTodo} from "../features/TodosSlice/Todo";
import {markAsDone} from "../features/TodosSlice/Todo";

 let Todo = ()=> {
    let dispatch = useDispatch();
    // to read the data from the store using the useSelector()
    let TaskData = useSelector((state)=> {
         return state.todo.todos;
    });
    console.log(TaskData);

    let handleDelete = (id)=> {
        // dispatch(deleteTodo());
        console.log("----------------");
        console.log(id);
        console.log("deleted");
        dispatch(deleteTodo(id));
    }
    let handleMarkDone = (id)=> {
        dispatch(markAsDone(id));
    }
    return(
        <>
            <h2>Todo App</h2>
            <AddForm />

            <ul>
                {
                    TaskData.map((data)=> {
                        return <li key={data.id}>{data.task}
                                    <button onClick={()=> handleDelete(data.id)}>Delete</button>
                                    <button onClick={()=> handleMarkDone(data.id)}>Done</button>
                                </li>
                    })
                }
            </ul>
        </>
    )
}
export default Todo;
