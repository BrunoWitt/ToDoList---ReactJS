import { ChevronDown, ChevronRightIcon, TrashIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"

function Task ({ tasks, onTaskClick, onTaskDel}){

    const navigate = useNavigate()

    function onDetailClick(title, description){
        navigate(`/task?title=${title}&description=${description}`)
    }

    // prevenção: garante que tasks é um array antes de map
    if (!Array.isArray(tasks) || tasks.length === 0) {
        return <p className="text-white">Nenhuma task disponível</p>
    }

    return (
        <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
            {tasks.map((task) => (
                <li key={task.id} className="flex gap-2">
                    <button
                        onClick={() => onTaskClick?.(task.id)}
                        className={`bg-slate-400 w-full text-white p-2 rounded-md ${task.isCompleted ? 'line-through' : ''}`}>
                        {task.title}
                    </button>
                    <button
                        onClick={() => onDetailClick?.(task.title, task.description)}
                        className="bg-slate-400 p-2 rounded-md text-white">
                        <ChevronRightIcon/>
                    </button>
                    <button 
                        onClick={() => onTaskDel?.(task.id)}
                        className="bg-slate-400 p-2 rounded-md text-white"><TrashIcon/>
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default Task