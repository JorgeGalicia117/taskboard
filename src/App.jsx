import React from "react"
import { Provider, useSelector } from "react-redux"
import { store } from "./redux/store.js"
import TaskForm from "./components/TaskForm.jsx"
import TaskList from "./components/TaskList.jsx"
import "./App.css"

function AppContent() {
  const completedCount = useSelector(state =>
    state.tasks.filter(task => task.completada).length
  )

  return (
    <div className="container">
      <h1>TaskBoard</h1>
      <TaskForm />
      <TaskList />
      <p className="completed-count">Tareas completadas: {completedCount}</p>
    </div>
  )
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}
