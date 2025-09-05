import axios from 'axios'
import React, {useState ,
                useEffect
} from 'react'

export default function ListaCategorias() {

    const [marcas , setMarcas] = useState([])

    useEffect(() => {
        //definir funcion
        //para traer datos marcas desde
        // el backend
        async function traerMarcas(){
               //traer response desde backend
              const response = await axios.get("http://localhost:3010/marcas")
              //almacenar los datos en el estado 
              setMarcas(response.data)
        }     
        //llamar a la funcion
        traerMarcas()  
            
    }, [])
  return (
    <>
        <h1>ListaCategorias</h1>
        <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Nombre Productos</th>
                    <th>Tipo Productos</th>
                    <th>Precio</th>
                    <th>Marca</th>
                    <th>Fecha Fabricación</th>
                    <th>Garantia</th>
                    <th>Id Proveedores</th>
                </tr>
            </thead>
            <tbody>
                { marcas.map(( m:any ) => (
                    <tr>
                        <td>{ m.id }</td>
                        <td>{ m.nombre_producto  }</td>
                        <td>{ m.tipo_producto  }</td>
                        <td>{ m.precio  }</td>
                        <td>{ m.marca }</td>
                        <td>{ m.fecha_fabricacion }</td>
                        <td>{ m.garantia }</td>
                        <td>{ m.proveedors_id }</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </>
    
  )
}
