import React, { useState } from 'react';

function App() {
  // Tasks state: Her task ka id, text, aur completed status hoga
  const [todos, setTodos] = useState([
    { id: 1, text: "React Assignment complete karna", completed: false },
    { id: 2, text: "Code review karna", completed: true }
  ]);

  // Input fields ke liye states
  const [taskText, setTaskText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentTodoId, setCurrentTodoId] = useState(null);

  // 1. CREATE: Naya task add karne ke liye
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return; // Khali input ko rokne ke liye

    const newTodo = {
      id: Date.now(), // Unique ID ke liye timestamp
      text: taskText,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setTaskText(""); // Input clear karne ke liye
  };

  // 2. DELETE: Task delete karne ke liye
  const handleDeleteTodo = (id) => {
    const filteredTodos = todos.filter(todo => todo.id !== id);
    setTodos(filteredTodos);
    
    // Agar wahi task edit ho raha ho jo delete kiya, to edit mode band kardein
    if (isEditing && currentTodoId === id) {
      setIsEditing(false);
      setTaskText("");
    }
  };

  // 3. EDIT (Setup): Edit button dabane par input field mein text lane ke liye
  const handleEditClick = (todo) => {
    setIsEditing(true);
    setCurrentTodoId(todo.id);
    setTaskText(todo.text);
  };

  // 4. UPDATE: Task ko update (save) karne ke liye
  const handleUpdateTodo = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    const updatedTodos = todos.map(todo => {
      if (todo.id === currentTodoId) {
        return { ...todo, text: taskText };
      }
      return todo;
    });

    setTodos(updatedTodos);
    setIsEditing(false);
    setCurrentTodoId(null);
    setTaskText("");
  };

  // 5. TOGGLE: Completed/Not Completed status badalny ke liye
  const handleToggleComplete = (id) => {
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Ali's Todo App</h1>
        
        {/* Form: Create aur Update dono ke liye use hota hai */}
        <form onSubmit={isEditing ? handleUpdateTodo : handleAddTodo} style={styles.form}>
          <input
            type="text"
            placeholder="Naya task likhein..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={isEditing ? styles.updateBtn : styles.addBtn}>
            {isEditing ? "Update" : "Add Task"}
          </button>
        </form>

        {/* READ: Todos ki list dikhane ke liye */}
        <ul style={styles.list}>
          {todos.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#666' }}>Koi task nahi hai. Naya task add karein!</p>
          ) : (
            todos.map(todo => (
              <li key={todo.id} style={styles.listItem}>
                <div style={styles.taskContainer}>
                  {/* Toggle Checkbox */}
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggleComplete(todo.id)}
                    style={styles.checkbox}
                  />
                  <span style={{
                    ...styles.taskText,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#aaa' : '#333'
                  }}>
                    {todo.text}
                  </span>
                </div>
                
                {/* Buttons Container */}
                <div>
                  <button 
                    onClick={() => handleEditClick(todo)} 
                    style={styles.editBtn}
                    disabled={todo.completed} // Completed task edit nahi ho sakta
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteTodo(todo.id)} 
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

// Clean UI ke liye Basic Inline CSS Styling
const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f4f7f6', fontFamily: 'Arial, sans-serif' },
  card: { background: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px' },
  heading: { textAlign: 'center', color: '#333', marginBottom: '20px' },
  form: { display: 'flex', gap: '10px', marginBottom: '20px' },
  input: { flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' },
  addBtn: { background: '#28a745', color: '#fff', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer' },
  updateBtn: { background: '#ffc107', color: '#fff', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer' },
  list: { listStyle: 'none', padding: 0 },
  listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f9f9f9', padding: '12px', borderRadius: '5px', marginBottom: '10px', borderLeft: '5px solid #007bff' },
  taskContainer: { display: 'flex', alignItems: 'center', gap: '10px' },
  checkbox: { width: '18px', height: '18px', cursor: 'pointer' },
  taskText: { fontSize: '16px', wordBreak: 'break-word' },
  editBtn: { background: '#007bff', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '3px', marginRight: '5px', cursor: 'pointer' },
  deleteBtn: { background: '#dc3545', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }
};

export default App;