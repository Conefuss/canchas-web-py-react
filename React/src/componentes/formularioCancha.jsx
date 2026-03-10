import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../estilos/formulario.css';
import 'bootstrap/dist/css/bootstrap.css';


const useCanchaForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);
  

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues({
      ...values,
      [name]: type === 'checkbox' ? checked : value,
    });
  };


  const resetForm = () => {
    setValues(initialValues);
  };

  return [values, handleChange, resetForm, setValues];
};

const CanchaForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [canValues, handleInputChange, resetForm, setValues] = useCanchaForm({
    nombre: '',
    techada: false,
  });

  useEffect(() => {
    if (id) {
      const fetchCancha = async () => {
        try {
          const response = await axios.get(`http://127.0.0.1:8000/cancha/${id}`);
          setValues(response.data);

        } catch (error) {
          console.error(error.detail);
        }
      };
      fetchCancha();
    }
  }, [id, setValues]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let response;
      if (id) {
        response = await axios.put(`http://127.0.0.1:8000/cancha/${id}`, canValues);        
      } else {
        response = await axios.post('http://127.0.0.1:8000/cancha', canValues);        
      }
      console.log('Cancha guardada en el servidor:', response.data);

      navigate("/canchas");

      resetForm();
    } catch (error) {
      alert("Error: Todos los campos son obligatorios")
    }
  };

  return (
    <div className="contenedor">
      <h3 className='canchah3'>Nueva Cancha</h3>
      <form class="row g-3" onSubmit={handleSubmit}>
        <div class="col-md-6">
          <label for="inputEmail4" class="form-label">Nombre:</label>
          <input type="text" class="form-control" id="inputEmail4"

            name="nombre"
            value={canValues.nombre}
            onChange={handleInputChange} />
        </div>

        <div class="col-12">
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="gridCheck"
              name="techada"
              checked={canValues.techada}
              onChange={handleInputChange} />
            <label class="form-check-label" for="gridCheck">
              Techada
            </label>
          </div>
        </div>
        <div class="col-12">
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
      </form>
    </div>
  );
}

export default CanchaForm;
