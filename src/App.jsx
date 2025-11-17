import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTask from './components/AddTask'
import Task from './components/Task'
import BlocoTexto from './components/BlocoTexto'

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  )

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function onTaskClick(taskId){
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted }
      }
      return task
    })

    setTasks(newTasks)
  }

  function onTaskDel(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId)
    setTasks(newTasks)
  }

  function onAddTask(titulo, desc) {
    const newTasks = [...tasks, {
      id: tasks.length + 1,
      title: titulo,
      description: desc,
      isCompleted: false
    }]
    setTasks(newTasks)
  }

  return (
    <div className='w-screen h-screen bg-slate-500 flex justify-center p-6'>
      <div className='w-[500px]'>
        <h1 className='text-white text-3xl font-bold mb-4'>Gerenciador de tasks</h1>
        <AddTask tasks={tasks} onAddTask={onAddTask} />
        <Task tasks={tasks} onTaskClick={onTaskClick} onTaskDel={onTaskDel}/>
      </div>
    </div>

    

  )
}

export default App
