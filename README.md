# 📝 React Todo App

A beginner-friendly **Todo Application built with React and Vite** to understand the core concepts and logic of React through a real working project.

The application allows users to:

* ➕ Add a new todo
* ✅ Mark a todo as completed
* 🔄 Undo a completed todo
* 🗑️ Delete a todo
* 📊 View total todos
* 📌 View completed todos
* ↕️ Display incomplete todos before completed todos

---

## 🛠️ Technologies Used

* **React**
* **JavaScript**
* **JSX**
* **Vite**
* **CSS**
* **CSS Modules**
* **React `useState`**

---

## 📁 Project Structure

```text
src/
│
├── components/
│   ├── Todo.jsx
│   ├── Form.jsx
│   ├── Todolist.jsx
│   ├── TodoItem.jsx
│   ├── Header.jsx
│   └── Footer.jsx
│
├── App.jsx
└── main.jsx
```

### Component Responsibilities

| Component      | Responsibility                                  |
| -------------- | ----------------------------------------------- |
| `App.jsx`      | Root component of the application               |
| `Todo.jsx`     | Main parent component and manages todo state    |
| `Form.jsx`     | Handles user input and adding todos             |
| `Todolist.jsx` | Displays the list of todos                      |
| `TodoItem.jsx` | Displays an individual todo and handles actions |
| `Header.jsx`   | Displays the application heading                |
| `Footer.jsx`   | Displays total and completed todo counts        |

### Component Flow

```text
App
 ↓
Todo
 ├── Header
 ├── Form
 ├── Todolist
 │    └── TodoItem
 └── Footer
```

---

# 🧠 How the Todo Data Is Stored

Each todo is stored as a JavaScript object:

```jsx
{
    name: "Study React",
    done: false
}
```

### Properties

* `name` → stores the todo text
* `done` → stores whether the todo is completed

All todos are stored inside an array:

```jsx
[
    { name: "Study React", done: false },
    { name: "Complete assignment", done: true }
]
```

So the basic data structure is:

```text
todos
  ↓
Array
  ↓
Todo objects
  ↓
{name, done}
```

---

# 🔹 Main React State

The main todo list is stored using `useState`:

```jsx
const [todos, setTodos] = useState([]);
```

Here:

* `todos` → contains the current todo list
* `setTodos` → function used to update the list
* `[]` → initial value is an empty array

There is also state for the todo currently being entered:

```jsx
const [todo, setTodo] = useState({
    name: "",
    done: false
});
```

The difference is:

```text
todo
 ↓
The new todo currently being entered

todos
 ↓
All todos already added
```

---

# 🔄 Complete Application Logic

The entire application follows this basic React flow:

```text
User interacts with UI
        ↓
Event occurs
        ↓
Event handler runs
        ↓
State is updated
        ↓
React re-renders
        ↓
Updated state appears in UI
```

For example, adding a todo:

```text
User types a todo
        ↓
onChange event
        ↓
todo state changes
        ↓
User submits form
        ↓
handleSubmit()
        ↓
setTodos(...)
        ↓
todos state changes
        ↓
React re-renders
        ↓
New todo appears
```

This **State → Event → State Update → Re-render → UI** cycle is the most important concept demonstrated by this project.

---

# ➕ Adding a Todo

When the user types into the input, the `onChange` event updates the `todo` state:

```jsx
onChange={(e) =>
    setTodo({
        name: e.target.value,
        done: false
    })
}
```

For example, if the user types:

```text
Study React
```

the state becomes:

```jsx
{
    name: "Study React",
    done: false
}
```

The input is therefore a **controlled input** because its value is controlled by React state.

### Adding the Todo to the List

When the form is submitted:

```jsx
setTodos([...todos, todo]);
```

The spread operator copies the existing todos and adds the new todo.

For example:

```jsx
todos = [
    { name: "Study", done: false }
];
```

After adding another todo:

```jsx
[
    { name: "Study", done: false },
    { name: "Exercise", done: false }
]
```

A new array is created instead of directly modifying the old state.

This is called an **immutable state update**.

---

# 📋 Displaying Todos

The todo list is rendered using `.map()`:

```jsx
{sortedTodos.map((item) => (
    <TodoItem
        key={item.name}
        item={item}
        todos={todos}
        setTodos={setTodos}
    />
))}
```

`.map()` goes through every todo and creates a `TodoItem` component.

For example:

```text
todos
 ↓
Todo 1 → TodoItem
Todo 2 → TodoItem
Todo 3 → TodoItem
```

The `item`, `todos`, and `setTodos` values are passed to `TodoItem` using **props**.

---

# 🔑 Why `key` Is Used

Each todo currently receives:

```jsx
key={item.name}
```

React uses `key` to identify individual elements when rendering lists.

For a real application, a unique ID is better:

```jsx
{
    id: crypto.randomUUID(),
    name: "Study React",
    done: false
}
```

Then:

```jsx
key={item.id}
```

This allows multiple todos to have the same name without causing key conflicts.

---

# ↕️ Sorting Todos

The application displays incomplete todos before completed todos.

The sorting logic is:

```jsx
const sortedTodos = todos
    .slice()
    .sort((a, b) => Number(a.done) - Number(b.done));
```

### Why `slice()`?

`sort()` modifies the array it operates on.

Since `todos` is React state, we first create a copy:

```jsx
todos.slice()
```

Then we sort the copied array.

### Why `Number(a.done)`?

JavaScript converts:

```text
false → 0
true  → 1
```

Therefore:

```text
false comes before true
```

So the final order becomes:

```text
Incomplete
Incomplete
Completed
Completed
```

---

# ✅ Completing and Uncompleting a Todo

When a todo is clicked, its `done` value is toggled:

```jsx
setTodos(
    todos.map((todo) =>
        todo.name === name
            ? { ...todo, done: !todo.done }
            : todo
    )
);
```

This logic works in three main steps.

### 1. Find the selected todo

```jsx
todo.name === name
```

Checks whether the current todo is the one clicked.

### 2. Copy the existing todo

```jsx
{ ...todo }
```

The spread operator copies the existing properties.

### 3. Toggle `done`

```jsx
done: !todo.done
```

The `!` operator reverses the boolean:

```text
false → true
true  → false
```

If the todo is not the selected one:

```jsx
: todo
```

keeps it unchanged.

---

# 🗑️ Deleting a Todo

Deleting uses the `filter()` method:

```jsx
setTodos(
    todos.filter((todo) => todo !== item)
);
```

`filter()` creates a new array containing only the items that satisfy the condition.

Here:

```jsx
todo !== item
```

means:

> Keep every todo except the selected todo.

Example:

```text
Before:
[A, B, C]

Delete B

After:
[A, C]
```

After `setTodos()` updates the state, React re-renders the list and the deleted todo disappears.

---

# 📊 Footer Counts

The footer displays the total number of todos and the number of completed todos.

### Total Todos

```jsx
const totalTodos = todos.length;
```

If there are 5 todos:

```text
totalTodos = 5
```

### Completed Todos

```jsx
const completedTodos =
    todos.filter((todo) => todo.done).length;
```

`filter()` keeps only the completed todos.

For example:

```jsx
[
    { name: "Study", done: true },
    { name: "Exercise", done: false },
    { name: "Read", done: true }
]
```

After filtering:

```jsx
[
    { name: "Study", done: true },
    { name: "Read", done: true }
]
```

Then `.length` gives:

```text
2
```

### Why Separate State Is Not Needed

We don't need:

```jsx
const [completedTodos, setCompletedTodos] = useState(0);
```

because the completed count can already be calculated from `todos`.

This is called **derived data**.

> If data can be calculated from existing state, it usually does not need separate state.

---

# 🔗 Props and Component Communication

React components communicate by passing data through props.

For example:

```jsx
<TodoItem
    item={item}
    todos={todos}
    setTodos={setTodos}
/>
```

`TodoItem` receives:

* `item` → current todo
* `todos` → complete todo list
* `setTodos` → function used to update the list

The data flow is:

```text
Parent Component
       ↓
     Props
       ↓
Child Component
```

This demonstrates the basic React principle of **parent-to-child communication**.

---

# 🧠 Important JavaScript Concepts Used

## Objects

```jsx
{
    name: "Study",
    done: false
}
```

## Arrays

```jsx
[
    { name: "Study", done: false },
    { name: "Read", done: true }
]
```

## Spread Operator

Used to create new arrays and objects:

```jsx
[...todos, todo]
```

and:

```jsx
{ ...todo, done: !todo.done }
```

## `map()`

Used to create/update items and render lists:

```jsx
todos.map(...)
```

## `filter()`

Used to remove or select items:

```jsx
todos.filter(...)
```

## `slice()`

Used to create a copy of the array:

```jsx
todos.slice()
```

## `sort()`

Used to arrange the todos:

```jsx
array.sort(...)
```

## Boolean Toggle

```jsx
!todo.done
```

changes:

```text
false → true
true  → false
```

---

# 📚 Extra Learning Files

Some files were created while learning React and CSS but are not required for the main Todo application.

## `Inline.jsx`

```jsx
import styles from "../css/inline.module.css";

export default function Inline() {
    return (
        <div>
            <h1 className={styles.header}>
                Inline Component
            </h1>
        </div>
    );
}
```

This demonstrates how to import and use a CSS Module.

## `Outline.jsx`

```jsx
import styles from "../css/outline.module.css";

export default function Outline() {
    return (
        <div>
            <h1 className={styles.header}>
                This is an Outline Component
            </h1>
        </div>
    );
}
```

This is another CSS/component learning example.

These files are not part of the main Todo application flow. They can be kept for learning or moved into a separate folder when preparing the project as a portfolio project.

---

# ▶️ How to Run the Project

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Move into the project folder

```bash
cd <project-folder>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the URL provided by Vite, usually:

```text
http://localhost:5173
```

---

# 📦 Production Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

# 💡 Possible Improvements

The current project focuses on learning React fundamentals. It can later be improved by adding:

* Unique IDs for todos
* Local Storage
* Edit Todo functionality
* Empty input validation
* All / Active / Completed filters
* Search functionality
* Better UI and animations
* Backend and database integration

A better todo object would be:

```jsx
{
    id: crypto.randomUUID(),
    name: "Study React",
    done: false
}
```

---

# 🎓 What I Learned

This project helped me understand the practical foundation of React:

* `useState`
* Functional components
* JSX
* Props
* Controlled inputs
* Event handling
* Parent-child communication
* Rendering lists using `.map()`
* Updating arrays immutably
* Removing items using `.filter()`
* Sorting data using `.sort()`
* Derived data
* React re-rendering

---

# 🧠 Final Learning Summary

The most important concept from this project is the React data flow:

```text
State
  ↓
UI displays state
  ↓
User interacts
  ↓
Event handler runs
  ↓
State is updated
  ↓
React re-renders
  ↓
UI displays new state
```

For this Todo App:

```text
todos state
    ↓
Todolist
    ↓
TodoItem
    ↓
User clicks
    ↓
setTodos()
    ↓
todos changes
    ↓
React re-renders
    ↓
Updated UI
```

In simple words:

> **State stores the data, events respond to user actions, state setters update the data, and React automatically updates the UI.**

Understanding this flow is more important than memorizing individual React functions.

This project provides the foundation for moving toward larger React applications involving **APIs, routing, forms, authentication, reusable components, and real-world projects**.
