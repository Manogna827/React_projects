# React Todo App

This project is a beginner-level React application built with Vite.

It is a small todo app that helps you understand how React works in real practice.

## Main purpose of this project

This app lets the user:

- enter a new task
- add it to the todo list
- mark it as completed
- delete it from the list
- see the number of total and completed tasks

This is one of the best beginner projects because it teaches the most important React concepts in a simple way.

## What the app is doing internally

The app uses React state to store the todo list.

The most important state is:

```jsx
const [todos, setTodos] = useState([]);
```

This means:

- `todos` stores the list of tasks
- `setTodos` is used to update the list

Each task is stored as an object with this structure:

```jsx
{ name: "Dinner", done: false }
```

### Meaning of each field

- `name` → the text of the task
- `done` → whether the task is completed or not

So in short, the list is not just text. It is an array of objects.

## Step-by-step logic of the app

### 1. The user types a task in the input box

The form keeps its own local state:

```jsx
const [todo, setTodo] = useState({ name: "", done: false });
```

When the user types, this line updates the text:

```jsx
onChange={(e) => setTodo({ name: e.target.value, done: false })}
```

The input value is connected to the `todo.name` field.

### 2. On submit, the task is added to the list

When the form is submitted, the app adds the new item into the `todos` array:

```jsx
setTodos([...todos, todo]);
```

This is a very important React pattern.

You are not changing the old array directly. You are creating a new updated array and saving it into state.

### 3. The list is rendered using the `todos` array

The list component maps through the array and sends each item to a `TodoItem` component.

```jsx
{sortedTodos.map((item) => (
  <TodoItem key={item.name} item={item} todos={todos} setTodos={setTodos} />
))}
```

This means:

- every item in the list is displayed on the screen
- the list is updated whenever `todos` state changes

### 4. Sorting completed and incomplete tasks

The list is sorted before rendering:

```jsx
const sortedTodos = todos.slice().sort((a, b) => Number(a.done) - Number(b.done));
```

This sorts the tasks so that:

- incomplete tasks appear first
- completed tasks appear later

### 5. Marking task as completed or incomplete

When clicking a todo item, the app toggles its `done` value:

```jsx
setTodos(todos.map((todo) =>
  todo.name === name ? { ...todo, done: !todo.done } : todo
));
```

This is a very important concept.

The app finds the matching task by name and then flips its `done` value.

### 6. Deleting a task

When the delete button is clicked, the selected item is removed:

```jsx
setTodos(todos.filter((todo) => todo !== item));
```

This means:

- keep all tasks except the one being deleted
- update the state
- the UI re-renders automatically

### 7. Footer counts

The footer receives the values:

```jsx
const completedTodos = todos.filter((todo) => todo.done).length;
const totalTodos = todos.length;
```

These are then shown in the footer:

- Completed Todos
- Total Todos

This teaches how state can be calculated from other state.

## Main files and their role

These are the files that make the real app work:

- `Todo.jsx` → main parent component that holds the `todos` state
- `Form.jsx` → input form to add new todo items
- `Todolist.jsx` → renders all todo items in the list
- `TodoItem.jsx` → represents one todo row and handles toggle/delete
- `Footer.jsx` → shows completed and total counts
- `Header.jsx` → top title section
- `App.jsx` → root component that places the page layout together

## Important React concepts you will learn from this project

This project is beginner-friendly, but it covers real React behavior:

- `useState` for storing UI data
- passing data through props
- rendering lists using `.map()`
- updating arrays immutably
- toggling boolean values
- conditional styling for completed items
- parent-child component communication

## Extra files that are not used in the main app

Some files in this project were created for learning and experimentation, but they are not all connected inside `App.jsx`.

### `Inline.jsx`

This file is a small example of inline style usage.

Important code:

```jsx
import styles from "../css/inline.module.css";

export default function Inline(){
    return(
        <div>
            <h1 className={styles.header}>Inline Component</h1>
        </div>
    )
}
```

Purpose:

- shows how CSS module classes can be imported
- useful for learning the difference between plain CSS and CSS modules

### `Outline.jsx`

This file is a simple example of another styling approach.

Important code:

```jsx
import styles from "../css/outline.module.css";

export default function Online(){
    return <div>
        <h1 className={styles.header}>This is an Outline Component</h1>
    </div>
}
```

Purpose:

- demonstrates another component style example
- used to practice component-based styling

### Why these files are still present

Even if they are not used in the main app screen right now, they are useful because they help you learn:

- component creation
- CSS module usage
- how to split UI into smaller pieces
- how different files can exist in the same project for learning practice

So you should not worry if some files are not included in the main app. They are part of your learning journey.

## How to run this project locally

First install dependencies:

```bash
npm install
```

Then run the app:

```bash
npm run dev
```

To create a production build:

```bash
npm run build
```

## How to push this project to GitHub step by step

Follow these steps carefully.

### Step 1: Open terminal inside your project folder

Make sure your terminal is pointing to the project folder.

### Step 2: Initialize Git

```bash
git init
```

This creates a `.git` folder so Git can track your project.

### Step 3: Add all files to Git

```bash
git add .
```

This stages all files for commit.

### Step 4: Commit your code

```bash
git commit -m "Initial todo app commit"
```

This saves your current project version in Git history.

### Step 5: Create a new branch called `main`

```bash
git branch -M main
```

This renames the default branch to `main`.

### Step 6: Create a GitHub repository

Go to GitHub and create a new empty repository.

Do not initialize it with README, .gitignore, or license if you already have files locally.

### Step 7: Connect your local project to GitHub

```bash
git remote add origin <your-github-repository-url>
```

Example:

```bash
git remote add origin https://github.com/your-username/todoapp.git
```

### Step 8: Push your code to GitHub

```bash
git push -u origin main
```

This uploads your project to GitHub and sets the upstream branch.

### Step 9: Verify on GitHub

Open your GitHub repository in the browser.

You should see your files there.

## Important GitHub notes for beginners

- If you make new changes later, use:

```bash
git add .
git commit -m "Updated todo app"
git push
```

- If Git asks you to authenticate, use your GitHub username and personal access token.
- Keep commit messages simple and meaningful.

## Final learning summary

This project teaches the core logic of React in a very practical way:

- state keeps the data
- components display the data
- events change the data
- the UI updates automatically

That is the heart of React.

If you understand this todo app clearly, then you are already learning the most important part of React development.

