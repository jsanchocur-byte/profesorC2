import { useState } from 'react'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import './App.css'

function App() {
  const [valorBoton, setValorBoton] = useState("login");   
  const [listaUsuarios, setListaUsuarios] = useState([]);
  let context;

  function registrarUsuario(nuevoUsuario) {
    setListaUsuarios([...listaUsuarios,nuevoUsuario]);

    const copiaUsuarios = listaUsuarios.slice(); //Copio
    copiaUsuarios.push(nuevoUsuario); //Añado el nuevo
    setListaUsuarios(copiaUsuarios); //Asigno

    alert(`contraseña: ${nuevoUsuario.contraseñaUsuario}`);
  }

  function buscarUsuario(nombre, contrasena) {
      const usuarioEncontrado = listaUsuarios.find(
        (user) => user.nombre == nombre && user.contrasena == contrasena
      );
      
    if (usuarioEncontrado) {
      alert(`Bienvenido ${usuarioEncontrado.nombre}`);
    } else {
      alert(`Usuario o contraseña incorrectos`);
    }
  }

  function cambiarValorBotonRegistro() {
    setValorBoton("register") //Cambia valor y actualiza
  }

  function cambiarValorBotonLogin() {
    setValorBoton("login")
  }

  function cambiarValorBotonHome() {
    setValorBoton("home")
  }

  if(valorBoton === "home"){
    context = <Home cambiarValor={cambiarValorBotonLogin}/>
  }  else if(valorBoton === "register"){
    context = <RegisterPage cambiarValor={cambiarValorBotonLogin} registrarUsuario={registrarUsuario}/>
  } else {
    context  = <Login cambiarValorRegistro={cambiarValorBotonRegistro}  cambiarValorHome={cambiarValorBotonHome} cambiarValor={cambiarValorBotonLogin} />
  }
  return context
}

export default App
