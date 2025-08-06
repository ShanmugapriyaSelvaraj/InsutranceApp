import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import View from './View';
import Edit from './Edit';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/view" element={<View />} />
        <Route path="/edit" element={<Edit />} /> 
      </Routes>
    </Router>
  );
}

export default App;

 