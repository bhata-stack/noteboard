import { useState } from "react"
import "./App.css"
import TaskList from "./components/TaskList";

function App() {

  return (
    <div className="container-md">
        <h1 className="text-center p-3">Noteboard</h1>
        <hr></hr>
        <div>
            <TaskList />
        </div>
    </div>
  )
}

export default App;
