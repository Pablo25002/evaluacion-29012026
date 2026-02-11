import { getClientById, updateClient } from '../../services/clientService';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const EditClientPage = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetch = async () => {
      const res = await getClientById(id);
      setFormData(res.data);
    };
    fetch();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateClient(id, formData);
    navigate('/clients');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={formData.nombre || ''} onChange={e=>setFormData({...formData,nombre:e.target.value})}/>
      <input value={formData.apellido || ''} onChange={e=>setFormData({...formData,apellido:e.target.value})}/>
      <button>Actualizar</button>
    </form>
  );
};

export default EditClientPage;
