# ⚡ ReactAPI Demo — Frontend Development with API Integration

A clean, well-commented React project built for a demo lecture on **Frontend Development & API Integration**.

---

## 📸 What This App Does

Fetches real data from the free **JSONPlaceholder REST API** and displays it in a beautiful, interactive dashboard with three tabs:

| Tab | API Endpoint | What it shows |
|---|---|---|
| 👤 Users | `/users` | User cards with expandable details |
| 📝 Posts | `/posts` | Blog post cards with author info |
| ✅ Todos | `/todos` | Clickable todo list with status toggle |

---

## 🗂️ Project Structure

```
react-api-demo/
├── public/
│   └── index.html          # HTML shell — React mounts here
├── src/
│   ├── index.js            # Entry point — renders <App />
│   ├── index.css           # Global styles & CSS variables
│   ├── App.js              # Root component — tab state lives here
│   ├── App.css             # Root layout styles
│   └── components/
│       ├── Header.js       # Navigation header with tab buttons
│       ├── Header.css
│       ├── Dashboard.js    # Main content area — fetches & displays data
│       ├── Dashboard.css
│       ├── useFetch.js     # ⭐ Custom hook for API calls
│       ├── UserCard.js     # Displays a single user
│       ├── UserCard.css
│       ├── PostCard.js     # Displays a single blog post
│       ├── PostCard.css
│       ├── TodoItem.js     # Displays a single todo (interactive)
│       ├── TodoItem.css
│       ├── Loader.js       # Loading spinner
│       └── Loader.css
└── package.json            # Project dependencies & scripts
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v16+ installed

### Installation & Run

```bash
# 1. Navigate into the project folder
cd react-api-demo

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

---

## 🧠 Key Concepts Demonstrated

### 1. Component-Based Architecture
The app is split into small, reusable components. Each component has one job.

### 2. Custom Hook — `useFetch`
```js
const { data, loading, error } = useFetch(url);
```
A reusable hook that handles loading states, error handling, and request cancellation using `AbortController`.

### 3. useState & useEffect
- `useState` — manages tab selection, search query, expanded states
- `useEffect` inside `useFetch` — triggers API calls when URL changes

### 4. Props & Component Communication
Parent components pass data **down** as props. Child components send events **up** via callback functions.

```
App  ──(activeTab)──►  Header  (tab buttons)
App  ──(activeTab)──►  Dashboard  (fetches correct data)
```

### 5. Conditional Rendering
The UI renders different content based on state:
- Loading spinner while fetching
- Error message if request fails
- Data grid when successful

### 6. API Integration (REST)
Uses the `fetch()` Web API to call JSONPlaceholder:
```
GET https://jsonplaceholder.typicode.com/users
GET https://jsonplaceholder.typicode.com/posts?_limit=12
GET https://jsonplaceholder.typicode.com/todos?_limit=15
```

---

## 🎨 Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| CSS Variables | Theming & consistent design |
| JSONPlaceholder | Free fake REST API |
| AbortController | Cancel in-flight API requests |

---

## 📝 Learning Outcomes

After studying this project, you will understand:
- ✅ How to structure a React application
- ✅ How to fetch data from a REST API in React
- ✅ How to build custom hooks
- ✅ How to manage loading/error states
- ✅ How to pass data between parent and child components
- ✅ How to filter and search through API data

---

## 📚 API Reference

This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) — a free, no-auth REST API perfect for prototyping and demos.

---

*Built for Frontend Development Demo Lecture — 2026*
