import { useSelector } from "react-redux";
import AddForm from "./AddForm";

 let Todo = ()=> {
    let TaskData = useSelector((state)=> {
         return state.todos;
    });
    console.log(TaskData);
    return(
        <>
            <h2>Todo App</h2>
            <AddForm />

            <ul>
                {
                    TaskData.map((data)=> {
                        return <li key={data.id}>{data.task}</li>
                    })
                }
            </ul>
        </>
    )
}
export default Todo;
