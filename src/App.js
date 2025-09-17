import logo from './logo.svg';
import './App.css';
import { Route,Routes } from 'react-router-dom';
import About from './project/About';
import Contact from './project/Contact';
import Vision_Mission from './project/Vision_Mission';
import { Navbar } from './project/Navbar';
function App() {
  return (
    <div className="App">
      <Navbar/>
       <hr></hr>
       <Routes>
        <Route path='/' element={<About/>}></Route>
        <Route path='about/next' element={<Contact/>}></Route>
        <Route path='/' element={<Vision_Mission/>}></Route>
       </Routes>

      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
    </div>
  );
}

export default App;
