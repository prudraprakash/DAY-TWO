import { useState } from "react";
import "./App.css";

import Dashboard from "./components/DashBoard";
import CounterSection from "./components/CounterSection";
import SearchSection from "./components/SearchSection";
import TodoSection from "./components/TodoSection";
import FocusForm from "./components/FocusForm";
import SecretMessage from "./components/SecretMessage";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <header className="header">
        <h1>Smart Dashboard</h1>

        <div className="header-buttons">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>

          <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </div>
      </header>

      {isLoggedIn ? (
        <>
          <Dashboard />
          <SearchSection />
          <CounterSection />
          <TodoSection />
          <FocusForm />
          <SecretMessage />
        </>
      ) : (
        <div className="logout-screen">
          <h2>You are logged out</h2>
          <p>Log in to continue</p>
        </div>
      )}
    </div>
  );
}

export default App;