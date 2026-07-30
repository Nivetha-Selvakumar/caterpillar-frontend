import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/dashboard/Dashbaord';
import MainLayout from './common-components/layout/Mainlayout';

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<MainLayout />}>

          <Route index element={<Navigate to="/dashboard" />} />

          <Route path="dashboard" element={<Dashboard />} />

        </Route>

        <Route
          path="*"
          element={<Navigate to="/dashboard" />}
        />

      </Routes>
    </Router>
  );
}

export default App;