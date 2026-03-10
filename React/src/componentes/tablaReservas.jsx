import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../estilos/tablaEstilo.css'


const ReservasTabla = () => {
    const [selectCancha, setSelectCancha] = useState('');
    const [selectDia, setSelectDia] = useState('');
    const [error, setError] = useState('');
    const [canchas, setCanchas] = useState([]);
    const [shouldFetch, setShouldFetch] = useState(true);
    const handleCanchaChange = (event) => {
        setSelectCancha(event.target.value);
    };
    const handleDiaChange = (event) => {
        setSelectDia(event.target.value);
    };


    useEffect(() => {
        const fetchCanchas = async () => {
            if (canchas.length === 0) {
                try {
                    const response = await axios.get('http://127.0.0.1:8000/canchas');
                    setCanchas(response.data);
                } catch (error) {
                    console.error("Error al obtener las canchas:", error);
                }
            }
        };
        fetchCanchas();
    }, [canchas]);


    const [listaReservas, setListaReservas] = useState([]);
    useEffect(() => {
        const fetchReservas = async () => {
            try {
                let response = await axios.get('http://127.0.0.1:8000/reservas');
                let listaFiltrada = response.data;
                console.log(selectDia)
                console.log()
                if (selectCancha != '') {
                    listaFiltrada = listaFiltrada.filter(item => item.cancha_id == selectCancha)
                }
                if (selectDia !== '') {
                    listaFiltrada = listaFiltrada.filter(item => {
                        const fechaItem = new Date(item.fecha).toISOString().split('T')[0]; // Formatear como 'YYYY-MM-DD'
                        return fechaItem === selectDia;
                    });
                }

                actualizarReservas(listaFiltrada);
            } catch (err) {
                setError('Hubo un error al cargar la lista de reservas');
            }
        };
        fetchReservas();
        console.log(listaReservas)
    }, [shouldFetch, selectCancha, selectDia]);

    const actualizarReservas = (nuevasReservas) => {
        setListaReservas(nuevasReservas);
        setShouldFetch(true);
    };

    const borrarReserva = (id) => {
        const nuevaLista = listaReservas.filter(item => item.id != id);
        axios.delete(`http://127.0.0.1:8000/reserva/${id}`);
        actualizarReservas(nuevaLista);
    };

    return (
        <div className="contenedor">
            <h1>Lista de Reservas</h1>
            <div className="filtros">
                <div>
                    <p>Filtrar por cancha</p>
                    <select value={selectCancha} onChange={handleCanchaChange}>
                    <option value=''></option>
                        {canchas.map((can, index) => (                                                         
                             (<option value={can.id}>{can.id}</option>))               
                            
                        )}
                    </select>
                </div>
                <div>
                    <p>Filtrar por día</p>
                    <input type="date" value={selectDia} onChange={handleDiaChange}></input>
                </div>
            </div>
            <table className="table table-bordered border-primary">
                <thead>
                    <tr>
                        <th>Número</th>
                        <th>Cancha</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Duración</th>
                        <th>Cliente</th>
                        <th>Contacto</th>
                        <th>Editar</th>
                        <th>Eliminar</th>
                    </tr>
                </thead>

                <tbody>
                    {listaReservas.map((res, index) => (
                        <tr key={index}>
                            <td >{res.id}</td>
                            <td >{res.cancha_id}</td>
                            <td >{res.fecha}</td>
                            <td >{res.hora}</td>
                            <td >{res.duracion}</td>
                            <td >{res.nombre_cliente}</td>
                            <td >{res.contacto}</td>
                            <td style={{ width: '20px' }}><button className="btn btn-success"><Link className="boton" to={`/reserva/${res.id}`}>Editar</Link></button></td>
                            <td style={{ width: '20px' }}><button className="btn btn-danger" onClick={() => borrarReserva(res.id)}>Eliminar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>



            <div className="botones">
                <button class="btn btn-primary"><Link className="boton" to={`/reserva`}>Nueva Reserva</Link></button>
            </div>
        </div>
    );
};

export default ReservasTabla;
