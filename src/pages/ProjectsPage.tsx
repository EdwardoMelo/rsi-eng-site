import { Box, Container, Typography } from "@mui/material";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsGrid from "@/components/ProjectsGrid";

const ACCENT = "#00bbf0";

const ProjectsPage = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#060608" }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, pt: "80px" }}>
        <Box
          sx={{
            py: { xs: 6, md: 8 },
            background: "linear-gradient(to bottom, #060608 0%, #0a0d18 100%)",
          }}
        >
          <Container maxWidth="lg">
            <Typography
              variant="overline"
              sx={{ color: ACCENT, letterSpacing: "0.2em", fontWeight: 600, display: "block", mb: 2 }}
            >
              Portfólio completo
            </Typography>
            <Typography
              variant="h2"
              sx={{
                color: "white",
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: "2rem", md: "2.75rem" },
              }}
            >
              Nossos Projetos
            </Typography>
            <Box
              sx={{
                width: 72,
                height: 3,
                mb: 3,
                borderRadius: 2,
                background: `linear-gradient(90deg, ${ACCENT}, transparent)`,
              }}
            />
            <Typography sx={{ color: "rgba(255,255,255,0.7)", maxWidth: 720, lineHeight: 1.8 }}>
              Explore cases de engenharia entregues pela RSI. Clique em um projeto para ver
              detalhes, galeria de imagens e vídeos.
            </Typography>
          </Container>
        </Box>

        <Box sx={{ pb: { xs: 8, md: 10 }, px: { xs: 2, md: 0 } }}>
          <ProjectsGrid />
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default ProjectsPage;
