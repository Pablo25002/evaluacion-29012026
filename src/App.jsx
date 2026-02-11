import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ClientsPage from './pages/clients/ClientsPage';
import CreateClientPage from './pages/clients/CreateClientPage';
import EditClientPage from './pages/clients/EditClientPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/clients/create" element={<CreateClientPage />} />
        <Route path="/clients/edit/:id" element={<EditClientPage />} />
        <Route path="*" element={<Navigate to="/clients" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
