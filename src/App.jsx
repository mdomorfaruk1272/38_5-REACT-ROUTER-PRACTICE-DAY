import './App.css'
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./components/Home/Home.jsx";
import NotFound from "./components/NotFound/NotFound.jsx";
import CountryDetails from "./components/CountryDetails/CountryDetails.jsx";

function App() {

  return (
      <BrowserRouter>
          <Routes>
              <Route path='/' exact Component={Home} />
              <Route path='/home' Component={Home} />
              <Route path='/country/:name' Component={CountryDetails} />
              <Route path='*' Component={NotFound} />
          </Routes>
      </BrowserRouter>
  )
}

export default App
