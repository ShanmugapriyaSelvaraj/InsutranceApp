import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import View from './View';
import Edit from './Edit';

function App() {
  return (
    <Router>
      <Routes>
<<<<<<< Updated upstream
        <Route path="/" element={<Home />} />  {/* Corrected */}
        {/* <Route path="/create" element={<Create />} />
        <Route path="/read/:id" element={<Read />} />
        <Route path="/edit/:id" element={<Update />} /> */}
=======
        <Route path="/" element={<Home />} /> 
        <Route path="/view" element={<View />} />
        <Route path="/edit/:id" element={<Edit />} />
>>>>>>> Stashed changes
      </Routes>
    </Router>
  );
}

<<<<<<< Updated upstream

=======
>>>>>>> Stashed changes
export default App;
