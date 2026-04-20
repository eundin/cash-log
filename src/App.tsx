import { Link } from "react-router-dom";
import "./App.css";
import Router from "./router";

function App() {
  return (
    <>
      <div className="flex justify-between text-red-500">
        <Link to={`/`}>Home</Link>
        <Link to={`/expenses`}>expenses</Link>
        <Link to={`/expenses/new`}>create expenses</Link>
        <Link to={`/expenses/:id`}>detail expenses</Link>
        <Link to={`/expenses/:id/edit`}>edit expenses</Link>
      </div>
      <Router />
    </>
  );
}

export default App;
