import { useSelector } from "react-redux"
import TaskItem from "./Taskitem.jsx"

export default function TaskList() {
  const tasks = useSelector(state => state.tasks)
  const sortedTasks = [...tasks].sort((a, b) => a.completada - b.completada)

  return (
    <div>
      {sortedTasks.length === 0 && <p>No hay tareas.</p>}
      {sortedTasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}
