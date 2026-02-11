import { getClients, deleteClient } from '../../services/clientService';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ClientsPage = () => {

  const [clients, setClients] = useState([]);
  const navigate = useNavigate();

  const fetchClients = async () => {
    const res = await getClients();
    setClients(res.data);
  };

  const handleDelete = async (id) => {
    await deleteClient(id);
    fetchClients();
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <div>
      <h1>Clientes</h1>

      <button onClick={() => navigate('/clients/create')}>
        Nuevo Cliente
      </button>

      <table border="1">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {clients.map(c => (
            <tr key={c.id}>
              <td>{c.nombre}</td>
              <td>{c.apellido}</td>
              <td>{c.email}</td>
              <td>
                <button onClick={() => navigate(`/clients/edit/${c.id}`)}>Editar</button>
                <button onClick={() => handleDelete(c.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientsPage;
