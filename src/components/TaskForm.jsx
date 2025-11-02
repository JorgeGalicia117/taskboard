import { useDispatch } from "react-redux"
import { addTask } from "../redux/actions.js"

export default function TaskForm() {
  const dispatch = useDispatch()

  const handleSubmit = e => {
    e.preventDefault()
    const titulo = e.target.titulo.value.trim()
    if (!titulo) return
    dispatch(addTask({ id: Date.now(), titulo, completada: false }))
    e.target.reset()
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="titulo" placeholder="Nueva tarea" />
      <button type="submit">Agregar</button>
    </form>
  )
}
