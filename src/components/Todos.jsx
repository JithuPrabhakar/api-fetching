import { useEffect, useState } from "react"

const Todos = () => {
    const [todos, setTodos] = useState([])
    const [filteredTodos, setFilteredTodos] = useState([])

    async function fetchData() {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos")
        const data = await res.json()
        setTodos(data)
        setFilteredTodos(data)
    }
    useEffect(() => {
      fetchData()
    }, [])

    function filterTodos(id) {
        setFilteredTodos(todos.filter(todo => todo.userId === id))
    }
    
  return (
    <div>
        <button onClick={() => filterTodos(1)}>user 1</button>
        <button onClick={() => filterTodos(2)}>user 2</button>
        <button onClick={() => filterTodos(3)}>user 3</button>
        <button onClick={() => filterTodos(4)}>user 4</button>
        <button onClick={() => setFilteredTodos(todos)}>all todos</button>
        {filteredTodos.map(todo =>
            // todo.userId == 1 && 
            <div key={todo.id}>
                <p> <input type="checkbox" checked={todo.completed} /> {todo.title}</p>
            </div>
        )}
    </div>
  )
}

export default Todos