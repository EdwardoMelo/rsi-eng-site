import { Box, Container, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion, useInView } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import ProjectsGrid from "./ProjectsGrid";
import { useRef } from "react";

const ACCENT = "#00bbf0";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Gostaria de conversar sobre um projeto de engenharia.";

const headerVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const gridVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

const Projects = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <Box
      ref={sectionRef}
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(to bottom, #060608 0%, #0a0d18 50%, #121629 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={headerVariants}
          sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}
        >
          <Typography
            variant="overline"
            sx={{
              color: ACCENT,
              letterSpacing: "0.2em",
              fontWeight: 600,
              display: "block",
              mb: 2,
            }}
          >
            Portfólio
          </Typography>
          <Typography
            variant="h2"
            sx={{
              color: "white",
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: "1.75rem", md: "2.5rem" },
            }}
          >
            Projetos de Engenharia
          </Typography>
          <Box
            sx={{
              width: 80,
              height: 3,
              mx: "auto",
              mb: 3,
              borderRadius: 2,
              background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
              boxShadow: `0 0 20px ${ACCENT}80`,
            }}
          />
          <Typography
            sx={{
              color: "rgba(255,255,255,0.7)",
              maxWidth: 720,
              mx: "auto",
              lineHeight: 1.8,
              fontSize: { xs: "0.95rem", md: "1.05rem" },
            }}
          >
            Projetos entregues para indústrias, varejo e infraestrutura — com
            rigor técnico, prazos cumpridos e resultados que geram valor real
            para nossos clientes.
          </Typography>
        </Box>
      </Container>

      <Box
        component={motion.div}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={gridVariants}
        sx={{ position: "relative", zIndex: 2, px: { xs: 2, md: 0 } }}
      >
        <ProjectsGrid limit={8} />
      </Box>

      <Container maxWidth="md" sx={{ mt: { xs: 6, md: 8 }, position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={ctaVariants}
          sx={{
            textAlign: "center",
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            border: "1px solid rgba(0, 187, 240, 0.2)",
            bgcolor: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(16px)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              color: "white",
              fontWeight: 600,
              mb: 1.5,
              fontSize: { xs: "1.15rem", md: "1.35rem" },
            }}
          >
            Quer resultados como estes no seu projeto?
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.65)",
              mb: 3,
              maxWidth: 500,
              mx: "auto",
              lineHeight: 1.7,
              fontSize: { xs: "0.9rem", md: "1rem" },
            }}
          >
            Veja o portfólio completo ou fale diretamente com nossa equipe para
            entender como podemos aplicar a mesma excelência ao seu desafio.
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Button
              component={RouterLink}
              to="/projetos"
              variant="outlined"
              size="large"
              sx={{
                px: 3,
                py: 1.25,
                color: ACCENT,
                borderColor: "rgba(0, 187, 240, 0.45)",
                fontWeight: 600,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                fontSize: "0.8rem",
                "&:hover": {
                  borderColor: ACCENT,
                  bgcolor: "rgba(0, 187, 240, 0.08)",
                },
              }}
            >
              Ver todos os projetos
            </Button>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => window.open(WHATSAPP_URL, "_blank")}
              sx={{
                px: 4,
                py: 1.25,
                bgcolor: ACCENT,
                color: "#060608",
                fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                fontSize: "0.8rem",
                boxShadow: `0 4px 24px rgba(0, 187, 240, 0.35)`,
                "&:hover": {
                  bgcolor: "#4dd4ff",
                  boxShadow: `0 8px 32px rgba(0, 187, 240, 0.45)`,
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              Iniciar meu projeto
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;
