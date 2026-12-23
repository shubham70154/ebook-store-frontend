import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h2>E-Book Store</h2>

        <nav>
          <a href="/">Home</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </nav>
      </header>

      <main className="home-container">
        <button>Explore Books</button>
      </main>
    </div>
  );
}

export default App;
