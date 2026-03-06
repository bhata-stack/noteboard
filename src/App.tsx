import "./App.css"
import TaskList from "./components/TaskList";
import Settings from "./components/Settings";

function App() {

  return (
    <div className="container-fluid mb-5 px-4">
        <div className="text-center m-4">
            <div className="row align-items-center justify-content-between">
                <div className="col"></div>
                <h1 className="col-9 display-3">Noteboard</h1>
                <div className="col"><Settings /></div>
            </div>
        </div>
        <hr></hr>
        <div>
            <TaskList />
        </div>
    </div>
  )
}

export default App;
