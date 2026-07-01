import './App.css';
import Todo from "./components/Todo";
import Employee from "./components/Employee";
import EmployeeList from "./components/EmployeeList";
import Login from './components/Login';
import {BrowserRouter,Routes,Route} from "react-router-dom";
// import { createBrowserRouter,RouterProvider } from 'react-router-dom';

// let router = createBrowserRouter([
//    {
//       path="/login",
//       element=<Login />
//    },
//    {
//       path="/employee",
//       element=<Employee />
//    },
//    {
//       path="/employeelist",
//       element=<EmployeeList />
//    },
// ])

function App() {

  return (
   <>
      <BrowserRouter>
         <Routes>
               <Route path="/login" element={<Login />} />
               <Route path="/employee" element={<Employee />} />
               <Route path="/employeelist" element={<EmployeeList />} />
               <Route path="/todo" element={<Todo />} />
         </Routes>
      </BrowserRouter>
   </>
  )
}

export default App;