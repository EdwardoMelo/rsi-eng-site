import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Grid,
  Chip,
  Avatar,
  Stack,
  Button,
} from "@mui/material";
import { School, Zap, Shield, Building2, CheckCircle } from "lucide-react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion, useInView } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import { useRef } from "react";
import rodrigoRegis from "../assets/rodrigoRegis.jpg";
import { faixadaRsi } from "@/assets";

const ACCENT = "#00bbf0";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Gostaria de conversar com a equipe de engenharia.";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const glassCard = {
  background: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(0, 187, 240, 0.12)",
  borderRadius: 3,
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
  transition: "border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease",
  "&:hover": {
    borderColor: "rgba(0, 187, 240, 0.3)",
    boxShadow: `
      0 16px 48px rgba(0, 0, 0, 0.3),
      0 0 24px rgba(0, 187, 240, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.06)
    `,
  },
};

const AboutUs = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });

  const qualifications = [
    "Mestrando em Sistemas Elétricos de Potência - UFRGS (2025)",
    "Pós-graduação em Sistemas Elétricos de Potência - UTFPR (2026)",
    "Pós-graduação em Engenharia de Segurança Contra Incêndio - UFRGS (2022)",
    "Pós-graduação em Engenharia de Segurança do Trabalho - Feevale (2020)",
    "Graduação em Engenharia Elétrica - UNISINOS (2017)",
    "Técnico em Eletrotécnica (2008)",
    "Técnico em Mecatrônica (2007)",
  ];

  const expertise = [
    {
      icon: Zap,
      title: "Sistemas Elétricos de Potência",
      desc: "Projetos de subestações de alta tensão",
    },
    {
      icon: Shield,
      title: "Segurança do Trabalho",
      desc: "PGR, LTCAT, LIP e perícias técnicas",
    },
    {
      icon: Building2,
      title: "Projetos Multidisciplinares",
      desc: "Elétricos, mecânicos, hidrossanitários e arquitetônicos",
    },
    {
      icon: Zap,
      title: "Automação Industrial",
      desc: "Protocolos IEC 61850, DNP3, IEC104",
    },
  ];

  const stats = [
    { value: "20+", label: "Anos de Experiência", glow: "rgba(0, 187, 240, 0.15)" },
    { value: "138kV", label: "Máxima Tensão", glow: "rgba(77, 212, 255, 0.12)" },
  ];

  return (
    <Box
      ref={sectionRef}
      sx={{
        bgcolor: "#121629",
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "15%",
          right: "-12%",
          width: "45%",
          height: "50%",
          background: `radial-gradient(ellipse, rgba(0, 187, 240, 0.06) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, position: "relative", zIndex: 1 }}>
        {/* Section intro */}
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
            mb: { xs: 6, md: 8 },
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
              Quem somos
            </Typography>
          </Box>

          <Box sx={{ position: "relative", display: "inline-block", mb: 3 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                color: "#fff",
                fontWeight: 600,
                fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Sobre a RSI Engenharia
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
              color: "rgba(255,255,255,0.6)",
              maxWidth: 640,
              lineHeight: 1.75,
              fontSize: { xs: "0.95rem", md: "1.05rem" },
            }}
          >
            Engenharia de ponta liderada por quem entende de potência, automação
            e segurança — do projeto à execução.
          </Typography>
        </Box>

        {/* Company card */}
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.1)}
          mb={{ xs: 6, md: 8 }}
        >
          <Card sx={{ ...glassCard, overflow: "hidden" }}>
            <CardContent sx={{ p: { xs: 3, lg: 5 } }}>
              <Grid container spacing={{ xs: 4, lg: 6 }} alignItems="center">
                <Grid size={{ xs: 12, lg: 6 }}>
                  <Typography
                    variant="h4"
                    sx={{ color: "#fff", fontWeight: 700, mb: 2.5, fontSize: { xs: "1.5rem", md: "1.75rem" } }}
                  >
                    Excelência em cada projeto
                  </Typography>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.72)",
                      fontSize: { xs: "0.95rem", md: "1.05rem" },
                      mb: 3,
                      lineHeight: 1.75,
                    }}
                  >
                    Empresa líder em soluções de engenharia, especializada em
                    projetos elétricos, mecânicos, hidrossanitários e
                    arquitetônicos. Desenvolvemos projetos de subestações,
                    cálculos de curto-circuito e estudos de seletividade para
                    sistemas de potência.
                  </Typography>
                  <Stack spacing={1.5} mb={3}>
                    {[
                      "Projetos de Subestações de alta tensão",
                      "Automação com Protocolos IEC 61850, DNP3",
                      "Consultoria em Segurança do Trabalho",
                    ].map((item) => (
                      <Stack direction="row" alignItems="center" spacing={1.5} key={item}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 22,
                            height: 22,
                            borderRadius: "50%",
                            bgcolor: "rgba(0, 187, 240, 0.12)",
                            border: "1px solid rgba(0, 187, 240, 0.3)",
                            flexShrink: 0,
                          }}
                        >
                          <CheckCircle color={ACCENT} size={14} />
                        </Box>
                        <Typography sx={{ color: "rgba(255,255,255,0.78)", fontSize: "0.92rem" }}>
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                  <Button
                    component={RouterLink}
                    to="/sobre"
                    variant="outlined"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      color: ACCENT,
                      borderColor: "rgba(0, 187, 240, 0.4)",
                      fontWeight: 600,
                      fontSize: "0.8rem",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      "&:hover": {
                        borderColor: ACCENT,
                        bgcolor: "rgba(0, 187, 240, 0.08)",
                      },
                    }}
                  >
                    Conheça nossa história
                  </Button>
                </Grid>
                <Grid size={{ xs: 12, lg: 6 }}>
                  <Box
                    component={motion.div}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    sx={{
                      borderRadius: 2,
                      overflow: "hidden",
                      border: "1px solid rgba(0, 187, 240, 0.2)",
                      boxShadow: `0 8px 32px rgba(0, 0, 0, 0.35), 0 0 20px rgba(0, 187, 240, 0.08)`,
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={faixadaRsi}
                      alt="Escritório da RSI Engenharia"
                      sx={{
                        width: "100%",
                        height: { xs: 220, lg: 320 },
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>

        {/* CEO card */}
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.2)}
          mb={{ xs: 6, md: 8 }}
        >
          <Card sx={{ ...glassCard, overflow: "hidden" }}>
            <Grid container>
              <Grid size={{ xs: 12, lg: 6 }}>
                <CardContent sx={{ p: { xs: 3, lg: 5 } }}>
                  <Chip
                    label="CEO & Fundador"
                    sx={{
                      background: `linear-gradient(135deg, ${ACCENT} 0%, #0D47A1 100%)`,
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      letterSpacing: "0.06em",
                      mb: 2,
                      boxShadow: `0 4px 16px rgba(0, 187, 240, 0.25)`,
                    }}
                  />
                  <Typography
                    variant="h3"
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      mb: 1.5,
                      fontSize: { xs: "1.75rem", md: "2.25rem" },
                      lineHeight: 1.15,
                    }}
                  >
                    Rodrigo Regis
                  </Typography>
                  <Typography
                    sx={{
                      color: ACCENT,
                      fontWeight: 600,
                      mb: 2.5,
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                  >
                    Engenheiro Eletricista | Mestrando em Engenharia | MBA
                  </Typography>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.65)",
                      fontSize: { xs: "0.92rem", md: "1rem" },
                      mb: 3,
                      lineHeight: 1.75,
                    }}
                  >
                    Líder visionário com mais de 20 anos de experiência em
                    engenharia elétrica, especializado em sistemas de potência,
                    automação de subestações e segurança do trabalho.
                  </Typography>

                  <Grid container spacing={2} mb={3}>
                    {stats.map((stat) => (
                      <Grid size={{ xs: 6 }} key={stat.label}>
                        <Box
                          component={motion.div}
                          whileHover={{ y: -4, scale: 1.03 }}
                          transition={{ type: "spring", stiffness: 300, damping: 18 }}
                          sx={{
                            textAlign: "center",
                            p: 2,
                            borderRadius: 2,
                            bgcolor: stat.glow,
                            border: "1px solid rgba(0, 187, 240, 0.2)",
                            backdropFilter: "blur(8px)",
                            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                          }}
                        >
                          <Typography
                            variant="h4"
                            sx={{
                              color: ACCENT,
                              fontWeight: 700,
                              fontSize: { xs: "1.75rem", md: "2rem" },
                              textShadow: `0 0 20px rgba(0, 187, 240, 0.4)`,
                            }}
                          >
                            {stat.value}
                          </Typography>
                          <Typography
                            sx={{ color: "rgba(255,255,255,0.55)", fontSize: "0.75rem", mt: 0.5 }}
                          >
                            {stat.label}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => window.open(WHATSAPP_URL, "_blank")}
                    sx={{
                      bgcolor: ACCENT,
                      color: "#060608",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      boxShadow: `0 4px 20px rgba(0, 187, 240, 0.35)`,
                      "&:hover": {
                        bgcolor: "#4dd4ff",
                        boxShadow: `0 8px 28px rgba(0, 187, 240, 0.45)`,
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Falar com Rodrigo
                  </Button>
                </CardContent>
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                <Box
                  component={motion.div}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                  sx={{ height: "100%", minHeight: { xs: 280, lg: 420 }, position: "relative" }}
                >
                  <CardMedia
                    component="img"
                    image={rodrigoRegis}
                    alt="Rodrigo Regis - CEO da RSI Engenharia"
                    sx={{
                      width: "100%",
                      height: "100%",
                      minHeight: { xs: 280, lg: 420 },
                      objectFit: "cover",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background: `linear-gradient(90deg, rgba(18,22,41,0.6) 0%, transparent 40%)`,
                      display: { xs: "none", lg: "block" },
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Card>
        </Box>

        {/* Qualifications */}
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.25)}
          mb={{ xs: 6, md: 8 }}
        >
          <Box textAlign="center" mb={5}>
            <Typography
              variant="h4"
              sx={{ color: "#fff", fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "1.75rem" } }}
            >
              Formação Acadêmica
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.95rem" }}>
              Excelência educacional e especialização técnica
            </Typography>
          </Box>
          <Grid container spacing={2.5}>
            {qualifications.map((qual, index) => (
              <Grid size={{ xs: 12, lg: 6, xl: 4 }} key={qual}>
                <Card
                  component={motion.div}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  sx={{ ...glassCard, height: "100%" }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar
                        sx={{
                          background: `linear-gradient(135deg, ${ACCENT}, #0D47A1)`,
                          width: 44,
                          height: 44,
                          boxShadow: `0 4px 12px rgba(0, 187, 240, 0.3)`,
                        }}
                      >
                        <School color="white" size={22} />
                      </Avatar>
                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.75)",
                          fontWeight: 500,
                          fontSize: "0.88rem",
                          lineHeight: 1.5,
                        }}
                      >
                        {qual}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Expertise */}
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.3)}
          mb={{ xs: 6, md: 8 }}
        >
          <Box textAlign="center" mb={5}>
            <Typography
              variant="h4"
              sx={{ color: "#fff", fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "1.75rem" } }}
            >
              Áreas de Especialização
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.95rem" }}>
              Soluções técnicas de alta qualidade e inovação
            </Typography>
          </Box>
          <Grid container spacing={2.5}>
            {expertise.map((item) => (
              <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={item.title}>
                <Card
                  component={motion.div}
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  sx={{ ...glassCard, textAlign: "center", height: "100%" }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      component={motion.div}
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      sx={{
                        width: 56,
                        height: 56,
                        mx: "auto",
                        mb: 2.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "50%",
                        background: `linear-gradient(135deg, ${ACCENT}, #0D47A1)`,
                        boxShadow: `0 4px 20px rgba(0, 187, 240, 0.35)`,
                      }}
                    >
                      <item.icon color="#fff" size={26} />
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{ color: "#fff", fontWeight: 700, mb: 1, fontSize: "0.95rem" }}
                    >
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: 1.6 }}>
                      {item.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Section CTA */}
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.35)}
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
            Pronto para elevar o padrão do seu projeto?
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.65)",
              mb: 3,
              maxWidth: 520,
              mx: "auto",
              lineHeight: 1.7,
              fontSize: { xs: "0.9rem", md: "1rem" },
            }}
          >
            Conte com a RSI Engenharia e com a liderança técnica de Rodrigo Regis
            para transformar desafios complexos em soluções seguras e eficientes.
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
              to="/contato"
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
              Entrar em contato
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
              Solicitar orçamento
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AboutUs;
