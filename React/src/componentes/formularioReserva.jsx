import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../estilos/formulario.css';
import 'bootstrap/dist/css/bootstrap.css';

const useReservaForm = (initialValues) => {
    const [values, setValues] = useState(initialValues);
    const [canchas, setCanchas] = useState([]);

    useEffect(() => {
        const fetchCanchas = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:8000/canchas');
                setCanchas(response.data);
            } catch (error) {
                console.error("Error al obtener las canchas:", error);
            }
        };
        fetchCanchas();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value,
        });
    };

    const resetForm = () => {
        setValues(initialValues);
    };

    return [values, handleChange, resetForm, setValues, canchas];
};

const ReservaForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [resValues, handleInputChange, resetForm, setValues, canchas] = useReservaForm({
        cancha_id: '',
        fecha: '',
        hora: '',
        duracion: '',
        nombre_cliente: '',
        contacto: '',
    });

    useEffect(() => {
        if (id) {
            const fetchReserva = async () => {
                try {
                    const response = await axios.get(`http://127.0.0.1:8000/reserva/${id}`);
                    setValues(response.data);
                } catch (error) {
                    console.error('Error al obtener la reserva:', error);
                }
            };
            fetchReserva();
        }
    }, [id, setValues]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let response;
            if (id) {
                response = await axios.put(`http://127.0.0.1:8000/reserva/${id}`, resValues);
            } else {
                response = await axios.post(`http://127.0.0.1:8000/reserva`, resValues);
            }
            navigate("/reservas");
            resetForm();
        } catch (error) {
            if (error.response) {
                const backendMessage = error.response.data?.detail || "";
                if (backendMessage.includes("El horario escogido ya fue reservado para esa cancha")) {
                    alert("El horario escogido ya fue reservado para esa cancha");
                } else {
                    alert("Error: Todos los campos son obligatorios");
                }
            }
        }
    };

    return (
        <div className="contenedor">
            <h3 className='reservah3'>Nueva Reserva</h3>

            <form className="row g-3" onSubmit={handleSubmit}>
                <div className="col-md-6 mb-3">
                    <label htmlFor="cancha" className="form-label">Cancha</label>
                    <select
                        name="cancha_id"
                        value={resValues.cancha_id}
                        onChange={handleInputChange}
                        className="form-control"
                    >
                        <option value="">Seleccione una cancha</option>
                        {canchas.map((can) => (
                            <option key={can.id} value={can.id}>
                                {can.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-12 mb-3">
                    <label htmlFor="fecha" className="form-label">Fecha</label>
                    <input
                        type="date"
                        name="fecha"
                        value={resValues.fecha}
                        onChange={handleInputChange}
                        className="form-control"
                    />
                </div>

                <div className="col-12 mb-3">
                    <label htmlFor="hora" className="form-label">Hora</label>
                    <input
                        type="time"
                        name="hora"
                        value={resValues.hora}
                        onChange={handleInputChange}
                        className="form-control"
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label htmlFor="duracion" className="form-label">Duración</label>
                    <input
                        type="number"
                        name="duracion"
                        value={resValues.duracion}
                        onChange={handleInputChange}
                        className="form-control"
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label htmlFor="nombre_cliente" className="form-label">Cliente</label>
                    <input
                        type="text"
                        name="nombre_cliente"
                        value={resValues.nombre_cliente}
                        onChange={handleInputChange}
                        className="form-control"
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label htmlFor="contacto" className="form-label">Contacto</label>
                    <input
                        type="text"
                        name="contacto"
                        value={resValues.contacto}
                        onChange={handleInputChange}
                        className="form-control"
                    />
                </div>

                <div className="col-12 mb-3">
                    <button type="submit" className="btn btn-primary">
                        Guardar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ReservaForm;
