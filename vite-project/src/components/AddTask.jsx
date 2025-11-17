import { useState } from 'react'

function AddTask ({ onAddTask }) {
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')

    function handleAdd() {
        if (!title.trim()) return
        onAddTask?.(title.trim(), desc.trim())
        setTitle('')
        setDesc('')
    }

    return (
        <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titulo da tarefa"></input>
            <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Descrição da tarefa"></input>

            <button onClick={handleAdd} className="bg-slate-400 w-full text-white p-2 rounded-md">Adicionar tarefa</button>

        </div>
    )
}

export default AddTask  