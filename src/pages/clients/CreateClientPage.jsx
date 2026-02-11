import { createClient } from '../../services/clientService';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateClientPage = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre:'',
    apellido:'',
    email:'',
    telefono:'',
    direccion:'',
    dui:'',
    edad:''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createClient(formData);
    navigate('/clients');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Nombre" onChange={e=>setFormData({...formData,nombre:e.target.value})}/>
      <input placeholder="Apellido" onChange={e=>setFormData({...formData,apellido:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setFormData({...formData,email:e.target.value})}/>
      <input placeholder="Telefono" onChange={e=>setFormData({...formData,telefono:e.target.value})}/>
      <input placeholder="Direccion" onChange={e=>setFormData({...formData,direccion:e.target.value})}/>
      <input placeholder="DUI" onChange={e=>setFormData({...formData,dui:e.target.value})}/>
      <input type="number" placeholder="Edad" onChange={e=>setFormData({...formData,edad:e.target.value})}/>

      <button>Guardar</button>
    </form>
  );
};

export default CreateClientPage;
