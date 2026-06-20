import './App.css';
import Login from './Login';
import Todo from "./components/Todo";
import {Provider} from "react-redux";
import { store } from './app/store';


function App() {

  return (
   <>
      <Provider store={store}> {/* it provide the store to all the components(Global data sharing) */}
         <Todo />
         {/* <Abc></Abc> */}
      </Provider>
   </>
  )
}

export default App;