function TodoInput({ task, setTask, addTask }) {
    return (
        <form onSubmit={addTask}>
            <input 
                type="text" 
                value={task} 
                onChange={(e) => setTask(e.target.value)} 
                placeholder="Enter a task"
            />
            <button type="submit">Add</button>
        </form>
    );
}
