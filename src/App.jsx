import { Routes, Route, Link } from "react-router-dom";
import Journal from "./Journal";
import Analytics from "./Analytics";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Trading Journal</h1>

      <nav>
        <Link to="/">Journal</Link> |{" "}
        <Link to="/analytics">Analytics</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Journal />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </div>
  );
}

export default App;