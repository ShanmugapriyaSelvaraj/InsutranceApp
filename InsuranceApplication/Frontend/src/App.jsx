import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import InsurancePage from "./InsurancePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<InsurancePage />} />
      </Routes>
    </Router>
  );
}

export default App;
