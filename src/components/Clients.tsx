import { Box, Container, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion, useInView } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import { useRef } from "react";
import {
  ambevLogo,
  campoBomLogo,
  dmaeLogo,
  dolphinLogo,
  gestampLogo,
  glpLogo,
  gmLogo,
  grizaLogo,
  hdsLogo,
  heinekenLogo,
  inBettaLogo,
  lambLogo,
  pirelliLogo,
  potencialLogo,
  prometeonLogo,
  randomLogo,
  rennerLogo,
  spmLogo,
  unifertilLogo,
  xppLogo,
  zaffariLogo,
} from "@/assets";

const ACCENT = "#00bbf0";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Gostaria de ser cliente da RSI Engenharia.";

const clients = [
  { id: 1, name: "Ambev", image: ambevLogo },
  { id: 2, name: "Campo Bom", image: campoBomLogo },
  { id: 3, name: "DMAE", image: dmaeLogo },
  { id: 4, name: "Dolphin", image: dolphinLogo },
  { id: 5, name: "Gestamp", image: gestampLogo },
  { id: 6, name: "GLP", image: glpLogo },
  { id: 7, name: "GM", image: gmLogo },
  { id: 8, name: "Griza", image: grizaLogo },
  { id: 9, name: "HDS", image: hdsLogo },
  { id: 10, name: "Heineken", image: heinekenLogo },
  { id: 11, name: "InBetta", image: inBettaLogo },
  { id: 12, name: "Lamb", image: lambLogo },
  { id: 13, name: "Pirelli", image: pirelliLogo },
  { id: 14, name: "Potencial", image: potencialLogo },
  { id: 15, name: "Prometeon", image: prometeonLogo },
  { id: 16, name: "Random", image: randomLogo },
  { id: 17, name: "Renner", image: rennerLogo },
  { id: 18, name: "SPM", image: spmLogo },
  { id: 19, name: "Unifertil", image: unifertilLogo },
  { id: 20, name: "XPP", image: xppLogo },
  { id: 21, name: "Zaffari", image: zaffariLogo },
];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const LogoCard = ({ name, image }: { name: string; image: string }) => (
  <Box
    component={motion.div}
    whileHover={{ y: -6, scale: 1.04 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    sx={{
      flexShrink: 0,
      width: { xs: 160, sm: 200, md: 220 },
      height: { xs: 100, sm: 120 },
      mx: 1.5,
      borderRadius: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      p: 2,
      bgcolor: "rgba(255, 255, 255, 0.04)",
      backdropFilter: "blur(16px)",
      border: "1px solid rgba(0, 187, 240, 0.12)",
      boxShadow: "0 4px 24px rgba(0, 0, 0, 0.2)",
      transition: "border-color 0.35s ease, box-shadow 0.35s ease",
      "&:hover": {
        borderColor: "rgba(0, 187, 240, 0.4)",
        boxShadow: `
          0 12px 32px rgba(0, 0, 0, 0.3),
          0 0 20px rgba(0, 187, 240, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.08)
        `,
      },
    }}
  >
    <Box
      component="img"
      src={image}
      alt={name}
      sx={{
        maxWidth: "85%",
        maxHeight: 72,
        objectFit: "contain",
        filter: "brightness(0.95) contrast(1.05)",
        transition: "filter 0.3s ease",
        ".MuiBox-root:hover &": { filter: "brightness(1.1) contrast(1.1)" },
      }}
    />
  </Box>
);

const MarqueeRow = ({ reverse = false }: { reverse?: boolean }) => (
  <Box
    sx={{
      display: "flex",
      width: "fit-content",
      animation: `${reverse ? "scrollReverse" : "scroll"} 45s linear infinite`,
      "&:hover": { animationPlayState: "paused" },
      "@keyframes scroll": {
        "0%": { transform: "translateX(0)" },
        "100%": { transform: "translateX(-50%)" },
      },
      "@keyframes scrollReverse": {
        "0%": { transform: "translateX(-50%)" },
        "100%": { transform: "translateX(0)" },
      },
    }}
  >
    {[...clients, ...clients].map((client, index) => (
      <LogoCard key={`${client.id}-${index}`} name={client.name} image={client.image} />
    ))}
  </Box>
);

const Clients = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });

  return (
    <Box
      ref={sectionRef}
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(to bottom, #121629 0%, #0a0d18 100%)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: "url('/images/circuit-pattern.png')",
          opacity: 0.06,
          zIndex: 0,
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: "40%",
          background: `radial-gradient(ellipse, rgba(0, 187, 240, 0.06) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2, mb: { xs: 5, md: 7 } }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0)}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              mb: 2.5,
              px: 2,
              py: 0.75,
              borderRadius: "100px",
              border: "1px solid rgba(0, 187, 240, 0.3)",
              bgcolor: "rgba(0, 187, 240, 0.06)",
              backdropFilter: "blur(8px)",
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: ACCENT,
                boxShadow: `0 0 8px ${ACCENT}`,
              }}
            />
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontSize: { xs: "0.65rem", sm: "0.75rem" },
                color: "rgba(255,255,255,0.85)",
              }}
            >
              Confiança comprovada
            </Typography>
          </Box>

          <Box sx={{ position: "relative", display: "inline-block", mb: 3 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                color: "white",
                fontWeight: 600,
                fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Nossos Clientes
            </Typography>
            <Box
              sx={{
                position: "absolute",
                bottom: -14,
                left: "50%",
                transform: "translateX(-50%)",
                width: 80,
                height: 3,
                background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
                boxShadow: `0 0 12px rgba(0, 187, 240, 0.5)`,
                borderRadius: 2,
              }}
            />
          </Box>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.75)",
              fontSize: { xs: "1rem", md: "1.15rem" },
              maxWidth: 640,
              mx: "auto",
              mb: 2,
              lineHeight: 1.7,
            }}
          >
            Empresas que confiam na RSI Engenharia para soluções inovadoras e
            resultados de excelência.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: { xs: 3, md: 6 },
              justifyContent: "center",
              flexWrap: "wrap",
              mt: 2,
            }}
          >
            {[
              { value: "21+", label: "Grandes marcas" },
              { value: "100%", label: "Comprometimento" },
              { value: "RS", label: "Base nacional" },
            ].map((stat) => (
              <Box key={stat.label} sx={{ textAlign: "center" }}>
                <Typography
                  sx={{
                    color: ACCENT,
                    fontWeight: 700,
                    fontSize: { xs: "1.5rem", md: "1.75rem" },
                    textShadow: `0 0 20px rgba(0, 187, 240, 0.35)`,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", mt: 0.5 }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      {/* Marquee with edge fade */}
      <Box
        component={motion.div}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeUp(0.15)}
        sx={{ position: "relative", zIndex: 2, mb: 3 }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background: `
              linear-gradient(90deg, #121629 0%, transparent 12%, transparent 88%, #121629 100%)
            `,
          }}
        />
        <MarqueeRow />
      </Box>

      <Box
        component={motion.div}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeUp(0.2)}
        sx={{ position: "relative", zIndex: 2, mb: { xs: 5, md: 6 } }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background: `
              linear-gradient(90deg, #0a0d18 0%, transparent 12%, transparent 88%, #0a0d18 100%)
            `,
          }}
        />
        <MarqueeRow reverse />
      </Box>

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.3)}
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
            Sua empresa pode ser a próxima
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.65)",
              mb: 3,
              maxWidth: 480,
              mx: "auto",
              lineHeight: 1.7,
              fontSize: { xs: "0.9rem", md: "1rem" },
            }}
          >
            Junte-se a marcas líderes que confiam na RSI para projetos de
            engenharia com excelência técnica e entrega garantida.
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              justifyContent: "center",
            }}
          >
            <Button
              component={RouterLink}
              to="/clientes"
              variant="outlined"
              sx={{
                px: 3,
                py: 1.25,
                color: ACCENT,
                borderColor: "rgba(0, 187, 240, 0.45)",
                fontWeight: 600,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                fontSize: "0.8rem",
                "&:hover": { borderColor: ACCENT, bgcolor: "rgba(0, 187, 240, 0.08)" },
              }}
            >
              Ver todos os clientes
            </Button>
            <Button
              variant="contained"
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
              Quero ser cliente
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Clients;
