import { Link, Route, Routes } from 'react-router-dom';

import { HomePage } from './pages/HomePage';
import { VariablesPage } from './pages/VariablesPage';
import { VariableDetailsPage } from './pages/VariableDetailsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  return (
    <>
      <header>
        <nav aria-label="Головна навігація">
          <Link to="/">VIN Decoder</Link>
          <Link to="/variables">Змінні</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/variables" element={<VariablesPage />} />
        <Route
          path="/variables/:variableId"
          element={<VariableDetailsPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;