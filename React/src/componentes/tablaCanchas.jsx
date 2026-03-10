import { useEffect, useState } from 'react';
import {Link} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';


import axios from 'axios';
import '../estilos/tablaCEstilo.css'


const CanchasTabla = () => {

    const [listaCanchas, setListaCanchas] = useState([]);
    useEffect(() => {
        const fetchCanchas = async () => {
            try {
              const response = await axios.get('http://127.0.0.1:8000/canchas');
              setListaCanchas(response.data);
            } catch (err) {
              setError('Hubo un error al cargar la lista de canchas');
            }
        };
        fetchCanchas();
    
    }, []);

    const borrarCancha = (id)=>{
        axios.delete(`http://127.0.0.1:8000/cancha/${id}`);
        window.location.reload(true);
    };
    

    return (
        <div className="contenedor">           
            <h1>Canchas</h1>
            <table  className="table table-bordered border-primary">
                <thead>
                    <tr>
                    <th>Número</th>
                    <th>Nombre</th>
                    <th>Techada</th>
                    <th>Editar</th>
                    <th>Eliminar</th>
                </tr>
                </thead>

                <tbody>
                {listaCanchas.map((can, index) => (                       
                        <tr key={index}>
                        <td >{can.id}</td>
                        <td >{can.nombre}</td>
                        {can.techada ? <td >SI</td> : <td>NO</td>}
                        <td style={{width:'20px'}}><button className="btn btn-success">
                            <Link className="boton"  to={`/cancha/${can.id}`}>Editar</Link>
                            </button></td>
                        <td style={{width:'20px'}}><button className="btn btn-danger" onClick={()=> borrarCancha(can.id)}>Eliminar</button></td>
                        </tr>
                ))}
                </tbody>
            </table>
            <div className="botones">
            <button className="btn btn-primary"><Link className="boton" to={`/cancha`}>Nueva cancha</Link></button>
            </div>        
        </div>
    );
};

export default CanchasTabla;
