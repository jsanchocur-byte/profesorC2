import { useState } from "react";
import BotonGeneral from "./../components/BotonGeneral.jsx";
import TextField from "@mui/material/TextField";
import Button from '@mui/material/Button';

function RegisterPage({ cambiarValor, registrarUsuario }) {
  let [nombre, setNombre] = useState("");
  let [contrasena, setContrasena] = useState("");
  //let [apellido, setApellido] = useState("");
  //let [nombreActualizado, setNombreActualizado] = useState("");

  function cambiarNombre(e) {
    setNombre(e.target.value);
  }
  
  function cambiarContrasena(e) {
    setContrasena(e.target.value);
  }
  function cambiarApellido(e) {
    setApellido(e.target.value);
  }
  function cambiarNombreActualizado(e) {
    setNombreActualizado(e.target.value);
  }

  function guardarDatos() {
    //Crear Objeto (nombre, apellido, ...)
    let datosUsuario = {
      nombreUsuario: nombre,
      //apellido: apellido,
      contraseñaUsuario: contrasena,
      //nombreActualizado: nombreActualizado,
    };

    alert(`Nombre: ${datosUsuario.nombreUsuario}`);
    registrarUsuario(datosUsuario);
    cambiarValor();
    //Guardo a lista
    //setNombreActualizado(nombre);
  }

  return (
    <>
      <h1>Pantalla RegisterPage</h1>

      <TextField
        id="outline-bassic"
        label="Nombre"
        variant="outlined"
        value={nombre}
        onChange={cambiarNombre}
      />
      <TextField
        id="outline-bassic"
        label="Contraseña"
        variant="outlined"
        value={contrasena}
        onChange={cambiarContrasena}
      />
      {/*
      <TextField
        id="outline-bassic"
        label="Contraseña"
        variant="outline"
        value={contrasena}
        onChange={cambiarContrasena}
      />
      
            <form>
            <label for="nombre">Nombre completo *</label>
            <input type="text" id="nombre" name="nombre" placeholder="Nombre completo" required></input>
            
            <br />
            
            <label for="contrasena">Contraseña *</label>
            <input type="password" id="contrasena" name="contrasena" placeholder="Contraseña" required></input>
            <br />
            
            <label for="edad">Edad *</label>
            <input type="number" id="edad" name="edad" placeholder="Edad" required></input>

            <br />

            <label>Sexo</label>
            <input type="radio" id="femenino" name="sexo" value="femenino" checked></input>
            <label for="femenino">Femenino</label>
            <input type="radio" id="masculino" name="sexo" value="masculino" checked></input>
            <label for="masculino">Masculino</label>
            <input type="radio" id="otro" name="sexo" value="otro" checked></input>
            <label for="otro">Otro</label>

            <br />
            <label for="provincia">Provincia de Andalucía</label>
                <select id="provincia" name="provincia" required>
                    <option value="" disabled selected>Provincia de Andalucía *</option>
                    <option value="almeria">Almería</option>
                    <option value="cadiz">Cádiz</option>
                    <option value="cordoba">Córdoba</option>
                    <option value="granada">Granada</option>
                    <option value="huelva">Huelva</option>
                    <option value="jaen">Jaén</option>
                    <option value="malaga">Málaga</option>
                    <option value="sevilla">Sevilla</option>
                </select>

            <br />

            <label for="foto">CARGAR FOTO DE PERFIL</label>
            <input type="file" id="foto" name="foto" accept="image/*"></input>

            <br />

            <input type="checkbox" id="terminos" name="terminos" required></input>
            <label for="terminos">Acepto términos y condiciones</label>
           </form>
        */}
        
        <Button onClick={guardarDatos} variant="contained">Aceptar</Button>
        <Button onClick={cambiarValor} variant="contained">Cancelar</Button>
        
    </>
  );
}

export default RegisterPage;
