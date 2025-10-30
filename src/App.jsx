import './App.css'
import Home from "./components/Home/Home.jsx";
import { BrowserRouter, Route, Routes } from "react-router";
import NoMatch from "./components/NoMatch/NoMatch.jsx";

function App() {

  return (
      <BrowserRouter>
          <Routes>
              <Route path="/home" Component={Home} />
              <Route exact path="/" Component={Home} />
              <Route path="*" Component={NoMatch} />
          </Routes>
      </BrowserRouter>
  )
}

export default App
