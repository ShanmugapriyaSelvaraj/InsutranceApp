import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import View from './View';


// import Update from './Update';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/" element={<View />}/>
        {/* <Route path="/read/:id" element={<Read />} />
        <Route path="/edit/:id" element={<Update />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
 