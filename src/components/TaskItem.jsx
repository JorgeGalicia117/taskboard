import { useDispatch } from "react-redux"
import { toggleTask, deleteTask } from "../redux/actions.js"

export default function TaskItem({ task }) {
  const dispatch = useDispatch()

  return (
    <div className={`task-item ${task.completada ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completada}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      <span>{task.titulo}</span>
      <button onClick={() => dispatch(deleteTask(task.id))}>Eliminar</button>
    </div>
  )
}
