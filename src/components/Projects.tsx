import { Box, Container, Typography, Button, useTheme, useMediaQuery } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion, useInView } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import {
  comissionamentoSe5500kvaMelhorado,
  comissionamentoSe69kvMelhorado,
  estudoDeCurtoCircuitoSe1500kvaMelhorado,
  hidraulicoEmBimMaristaSantoAntonioMelhorado,
  novaFabricaRandonTrielHtBannerMelhorado,
  ppciEmBimAgroIndustriaPrMelhorado,
  projetoAmpliacaoSlDoBrasilBannerMelhorado,
  projetoArCondionadosMelhorado,
  projetoEletricoHidraulicoNovaPlantaGlpBanner,
  projetoEletricoRennerOtavioRochaBanner,
  projetoFiltroDeMangaSouzaCruzBannerMelhorado,
  projetoNovaSubestacaoCiaZaffariBannerMelhorado,
  projetoSubestacaoYappAutomotiveBannerMelhorado,
  salaEletricaKlabinMelhorado,
} from "@/assets";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ProjectCard from "./ProjectCard";
import { useRef } from "react";

const ACCENT = "#00bbf0";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Gostaria de conversar sobre um projeto de engenharia.";

const projects = [
  {
    id: "ambev-se-69kv",
    title: "Comissionamento SE 69kV",
    description:
      "Estudo e Comissionamento SE's Ambev. A RSI Engenharia realizou o comissionamento e substituição do relé de proteção da subestação de 69kV da empresa Ambev, localizada em Itapissuma – Pernambuco.",
    image: comissionamentoSe69kvMelhorado,
    date: "novembro 28, 2020",
  },
  {
    id: "zaffari-se-5500kva",
    title: "Comissionamento SE 5.500 kVA",
    description:
      "Comissionamento Subestação 13.8kV. A RSI Engenharia realizou o comissionamento da subestação de 13.8kV da empresa Zaffari Teresópolis, localizada no Rio Grande do Sul. Como resultado, apresentamos um excelente trabalho.",
    image: comissionamentoSe5500kvaMelhorado,
    date: "novembro 28, 2020",
  },
  {
    id: "curto-circuito-1500kva",
    title: "Estudos de Curto Circuito e Seletividade 1.500kVA",
    description:
      "Estudos de curto circuito e seletividade para subestação de 1.500kVA / 13.8kV. Desenvolvimento de ECS de subesta; Elaboração de Coordenadogramas; Ajustes de Relé de Proteção de Fase e Neutro;",
    image: estudoDeCurtoCircuitoSe1500kvaMelhorado,
    date: "novembro 28, 2020",
  },
  {
    id: "hidraulico-bim",
    title: "Projeto Hidráulico em BIM",
    description:
      "A RSI Engenharia conta com diversas soluções em projeto Hidráulico em BIM Projeto Drenagem BIM; Projeto Hidráulico BIM; Projeto Pluvial BIM; Memorial Descritivo; Listagem de Material; Projeto Elétrico das Bombas.",
    image: hidraulicoEmBimMaristaSantoAntonioMelhorado,
    date: "novembro 28, 2020",
  },
  {
    id: "ppci-bim",
    title: "Projeto de PPCI em BIM",
    description:
      "Local: Agro Indústria – PR Elaboração de Projetos de PPCI em BIM Projeto de SPK em BIM; Projeto de Hidrantes em BIM; Projeto de Alarme de Incêndio em BIM;",
    image: ppciEmBimAgroIndustriaPrMelhorado,
    date: "novembro 28, 2020",
  },
  {
    id: "sala-eletrica-bim-klabin",
    title: "Projeto Sala Elétrica em BIM-1000kVA/690V",
    description:
      "Local: Klabin – PR Projeto Sala Elétrica em BIM-1000kVA/690V Projeto Elétrico da sala em BIM; Estudo de curto circuito e seletividade; Estudo de ATPV; Dimensionamento de condutores; Diagrama unifilar",
    image: salaEletricaKlabinMelhorado,
    date: "novembro 28, 2020",
  },
  {
    id: "nova-fabrica-randon-triel-ht",
    title: "Projeto de Nova Fábrica Randon Triel-HT",
    description:
      "Local: Erechim/RS Estudo luminotécnico realizado para nova fábrica da Triel-HT em Erechim/RS Área total em torno de 40.183,46m² Modelamento 3D de toda planta Avaliação dos índices luminotécnicos",
    image: novaFabricaRandonTrielHtBannerMelhorado,
    date: "novembro 28, 2020",
  },
  {
    id: "ar-condicionado-nova-salas",
    title: "Projeto de Ar Condicionados para Nova Salas",
    description:
      "Local: Campo Bom/RS Cargas Instaladas 100kVA Projeto elétrico completo para instalação Cálculo de alimentadores BT Projeto de painéis elétricos Adequação do QGBT",
    image: projetoArCondionadosMelhorado,
    date: "setembro 13, 2020",
  },
  {
    id: "renner-otavio-rocha",
    title: "Adequação de Projetos Elétricos Renner Otávio Rocha",
    description:
      "Local: Porto Alegre/RS Adequação dos projetos para elaboração de documentação para concorrência Elaboração de projetos elétricos Memorial descritivo para concorrência Cálculo de alimentadores BT e MT Levantamento de campo",
    image: projetoEletricoRennerOtavioRochaBanner,
    date: "setembro 13, 2020",
  },
  {
    id: "glp-suape-ii",
    title: "Projeto Elétrico e Hidráulico Nova Planta GLP Suape II",
    description:
      "Local: Ipojuca/PE Área total: 36.386,13m² Projeto elétrico e hidráulico Potência elétrica de BT completo para o empreendimento; Projetos eluviais e água potável completos para o empreendimento; Projetos hidrossanitários completos",
    image: projetoEletricoHidraulicoNovaPlantaGlpBanner,
    date: "setembro 13, 2020",
  },
  {
    id: "zaffari-500kva",
    title: "Projeto Nova Subestação 500kVA CIA Zaffari Comércio e Indústria – Central de Distribuição",
    description:
      "Local: São Paulo/SP Projeto Elétrico Nova Subestação Transformadora Potência Instalada 500kVA Projeto Elétrico Completo Cálculo de Alimentadores BT e MT Toda documentação técnica para aprovação na ENEL",
    image: projetoNovaSubestacaoCiaZaffariBannerMelhorado,
    date: "setembro 13, 2020",
  },
  {
    id: "yapp-3750kva",
    title: "Projeto Subestação 3,75MVA Yapp Automotive",
    description:
      "Local: Cachoeirinha/RS Projeto Elétrico Nova Subestação Transformadora Potenciada Instalada 3750kVA Projeto Elétrico Completo Cálculo de Alimentadores BT e MT Levantamento de Campo",
    image: projetoSubestacaoYappAutomotiveBannerMelhorado,
    date: "setembro 13, 2020",
  },
  {
    id: "souza-cruz-filtro-manga",
    title: "Projeto Filtro de Manga – Souza Cruz",
    description:
      "Local: Cachoeirinha/RS Projeto de filtro de manga – Solidworks Projeto Mecânico no Solidworks Detalhamento de peças para fabricação Levantamento de campo para projeto",
    image: projetoFiltroDeMangaSouzaCruzBannerMelhorado,
    date: "setembro 13, 2020",
  },
  {
    id: "sl-brasil-ampliacao",
    title: "Projeto de Ampliação da empresa SL do Brasil",
    description:
      "Local: Gravataí/RS Área total 5.769,86m² Área ampliada: 1.500m² Projeto de PPCI área total 5.769,86m² Aprovação nos Bombeiros Projetos Elétrico Projetos Luminotécnico Projetos de Aterramento Projetos Hidrossanitários Projetos de Utilidades",
    image: projetoAmpliacaoSlDoBrasilBannerMelhorado,
    date: "setembro 13, 2020",
  },
];

const headerVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const sliderVariants = {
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: !isMobile,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 960, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Box
      ref={sectionRef}
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(to bottom, #060608 0%, #0a0d18 50%, #121629 100%)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: "url('/images/circuit-pattern.png')",
          opacity: 0.08,
          zIndex: 0,
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "5%",
          left: "-10%",
          width: "40%",
          height: "45%",
          background: `radial-gradient(ellipse, rgba(0, 187, 240, 0.06) 0%, transparent 70%)`,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={headerVariants}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            mb: { xs: 5, md: 7 },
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
                flexShrink: 0,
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
              Cases de sucesso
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
              Nossos Projetos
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
            Conheça alguns dos nossos principais cases de sucesso em engenharia
            multidisciplinar.
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.55)",
              fontSize: { xs: "0.9rem", md: "1rem" },
              maxWidth: 720,
              mx: "auto",
              lineHeight: 1.75,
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
        variants={sliderVariants}
        sx={{
          position: "relative",
          zIndex: 2,
          mx: "auto",
          width: { xs: "100%", sm: "95%", lg: "92%" },
          px: { xs: 1, md: 2 },
          "& .slick-track": { display: "flex !important", alignItems: "stretch" },
          "& .slick-slide": { height: "auto", "& > div": { height: "100%" } },
          "& .slick-prev, & .slick-next": {
            zIndex: 3,
            width: 40,
            height: 40,
            "&::before": { fontSize: 28, color: ACCENT, opacity: 0.8 },
          },
          "& .slick-prev": { left: { xs: 4, md: -8 } },
          "& .slick-next": { right: { xs: 4, md: -8 } },
        }}
      >
        <Slider {...sliderSettings}>
          {projects.map((project) => (
            <Box key={project.id} sx={{ px: 0.5, height: "100%" }}>
              <ProjectCard
                title={project.title}
                description={project.description}
                image={project.image}
                date={project.date}
              />
            </Box>
          ))}
        </Slider>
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
