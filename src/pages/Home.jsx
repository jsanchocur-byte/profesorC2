import { Container, Card, CardContent, Typography, Avatar, Box, Button } from "@mui/material";

function Home({ usuarioActivo, cambiarValorLogin }) {
  return (
    <Container maxWidth="xs">
      <Box 
        display="flex" 
        flexDirection="column" 
        alignItems="center" 
        justifyContent="center" 
        minHeight="100vh"
      >
        <Card sx={{ maxWidth: 400, width: "100%", padding: 3, boxShadow: 3, textAlign: "center" }}>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" color="primary">
              Página Principal
            </Typography>
            
            <Typography variant="h6" color="textSecondary" gutterBottom>
              ¡Bienvenido/a, {usuarioActivo?.nombreUsuario || "Usuario"}!
            </Typography>

            <Box display="flex" justifyContent="center" my={3}>
              <Avatar 
                src={usuarioActivo?.imagen || "src/assets/inicio.png"} 
                alt="Foto de perfil" 
                sx={{ width: 130, height: 130, border: "3px solid #1976d2" }} 
              />
            </Box>

            <Box textAlign="left" sx={{ backgroundColor: "#f5f5f5", padding: 2, borderRadius: 2, mb: 3 }}>
              <Typography variant="body1"><strong>Edad:</strong> {usuarioActivo?.edad}</Typography>
              <Typography variant="body1"><strong>Sexo:</strong> {usuarioActivo?.sexo}</Typography>
              <Typography variant="body1"><strong>Provincia:</strong> {usuarioActivo?.provincia}</Typography>
              <Typography variant="body1"><strong>Términos aceptados:</strong> {usuarioActivo?.terminos}</Typography>
            </Box>

            <Button 
              variant="contained" 
              fullWidth 
              onClick={cambiarValorLogin} 
              sx={{ py: 1.2, fontWeight: "bold" }}
            >
              Volver
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}

Home.displayName = "Home";

export default Home;