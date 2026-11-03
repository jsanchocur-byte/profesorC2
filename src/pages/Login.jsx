import BotonGeneral from './../components/BotonGeneral.jsx'

function Login({cambiarValorRegistro, cambiarValorHome}){
    return(
        <>
        <h1>My app</h1>
        <div>
            <form>
                <label for="nombre">Nombre completo *</label>
                <input type="text" id="nombre" name="nombre" placeholder="Nombre completo" required></input>
                
                <br />
                
                <label for="contrasena">Contrasena *</label>
                <input type="password" id="contrasena" name="contrasena" placeholder="Contrasena" required></input>
                <br />
            </form>
        </div>
        <img src="src/assets/images.png" alt="Descripcion de la imagen" height="100" width="100"></img>
        <BotonGeneral cambiarValor={cambiarValorHome} nombre={"Iniciar Sesion"}/>
        <BotonGeneral cambiarValor={cambiarValorRegistro} nombre={"Registrarme"}/>
        
        </>

    )
}

export default Login