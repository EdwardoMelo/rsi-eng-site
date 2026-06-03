import {
  Typography,
  Box,
  Button,
  Container,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  projetosEletricos,
  projetosArquitetonicos,
  projetosAutomacao,
  projetosHidraulicos,
  projetosMecanicos,
  projetosPpci,
  projetosTelecom,
  estudos,
  documentacao,
  engenhariaSeguranca,
  paineisEletricos,
  comissionamentoSubestacoes,
} from "@/assets";
import SolutionCard from "./ui/SolutionCard";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ACCENT = "#00bbf0";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Gostaria de saber mais sobre as soluções de engenharia.";

const solutions = [
  {
    id: 1,
    title: "Projetos Elétricos",
    description: "Nossas soluções em projetos elétricos:",
    image: projetosEletricos,
    items: [
      "Subestações de média e alta tensão;",
      "Projetos e dimensionamento de aterramento para subestações de médio e grande porte com simulação gráfica;",
      "projeto de dimensionamento de distribuíção de força;",
      "Sistemas de iluminação, tomadas, energia estabilizada, CFTV e telecomunicações;",
      "Painéis elétricos de pequenos a grande porte, QGBT's, QTA's, CCM's e painéis de automação;",
      "Projeto luminotécnico;",
      "Certificação LEED;",
      "SPDA conforme NBR5419/2015;",
      "Automação e controle;",
      "Projetos de instrumentação;",
      "Dimensionamento de arquiteturas redes de automação;",
      "Prontuário de instalações elétricas;",
      "Projeto em BIM de instalações elétricas;",
      "Aprovação de projetos em concessionária de energia;",
      "Acessoria e gerenciamento de obras elétricas;",
      "Laudos de sistemas elétricos;",
      "Cálculo de curto circuito e seletividade com o PTW32.",
    ],
  },
  {
    id: 2,
    title: "Projetos Hidráulicos",
    description: "Nossas soluções em projetos hidráulicos:",
    image: projetosHidraulicos,
    items: [
      "Sistemas pluviais;",
      "Sistemas cloacais;",
      "Hidrossanitários;",
      "Drenagem;",
      "Projeto de água de reuso;",
      "Ar comprimido;",
    ],
  },
  {
    id: 3,
    title: "Projetos PPCI",
    description: "Nossas soluções em projetos PPCI:",
    image: projetosPpci,
    items: [
      "Desenvolvimento de projetos padrão ABNT;",
      "Desenvolvimento de projetos AON;",
      "Desenvolvimento de projetos NFPA;",
      "Projetos com rede de hidrantes;",
    ],
  },
  {
    id: 4,
    title: "Projetos Mecânicos",
    description: "Nossas soluções em projetos mecânicos:",
    image: projetosMecanicos,
    items: [
      "Projetos de peças;",
      "Projetos de máquinas e adequações de NR's;",
      "Elaboração de layout fabril;",
      "Elaboração de plantas industriais;",
      "Elaboração e dimensionamento de serviços de utilidades;",
      "Dimensionamento 3D de projeto;",
      "Dimensionamento 2D de projeto;",
      "Laudos de estanqueidades;",
      "Teste Hidrostático;",
      "Plano de Rigging;",
      "Retrofiting de máquinas;",
      "Projeto mecânico de linha de vida;",
      "Ensaio de esforços mecânicos;",
      "Projeto e dimensionamento de tubulações;",
      "Instrumentação para utilidades;",
    ],
  },
  {
    id: 5,
    title: "Projetos de Telecom e Segurança",
    description: "Nossas soluções em projetos de telecom e segurança:",
    image: projetosTelecom,
    items: [
      "Projeto de cabeamento estruturado;",
      "Projeto de telefonia;",
      "Projeto de CFTV;",
      "Projeto de controle de acesso;",
      "Projeto de rede de fibra ótica;",
      "Projeto de infra;",
    ],
  },
  {
    id: 6,
    title: "Projetos Arquitetônicos",
    description: "Nossas soluções em projetos arquitetônicos:",
    image: projetosArquitetonicos,
    items: [
      "Elaboração de projetos em BIM;",
      "Projetos de arquiteturas residenciais;",
      "Projetos de arquiteturas industriais;",
      "Projetos para nível de concorrência;",
      "Pré projeto arquitetônico;",
    ],
  },
  {
    id: 7,
    title: "Projeto de Automação Industrial",
    description: "Nossas soluções em projetos de automação industrial:",
    image: projetosAutomacao,
    items: [
      "Projetos de painéis de automação em EPLAN;",
      "Projetos com controladores lógicos programáveis – CLP;",
      "Projeto de arquitetura de redes industriais;",
      "Projeto com sensores de atuadores industriais;",
      "Projetos eletropneumáticos;",
      "Sistemas provisórios em ambiente SCADA;",
      "Automação de subestação em IEC 61850;",
      "Automação de sistema de iluminação DALI;",
      "Automação residencial;",
      "Projetos especiais de automação;",
    ],
  },
  {
    id: 8,
    title: "Projeto de Painéis Elétricos",
    description: "Nossas soluções em projetos de painéis elétricos:",
    image: paineisEletricos,
    items: [
      "Projetos QGBT;",
      "Projetos de CCM's;",
      "Projetos de quadro de distribuição;",
      "Projetos de painéis de automação;",
      "Projetos de painéis de medição;",
    ],
    note: "Projetos elaborados a partir de ferramenta Eplan Eletric P8.",
  },
  {
    id: 9,
    title: "Comissionamento de Subestações",
    image: comissionamentoSubestacoes,
    items: [
      "Parametrização de relés de proteção;",
      "Ensaios de cubículos;",
      "Start-up;",
      "Comissionamento de subestações de 13.8kV até 138kV;",
      "Rede IEC61850;",
      "Laudos e ensaios;",
      "Dimensionamento da concepção;",
      "Consultorias;",
      "Acompanhamento;",
      "Teste primário de relés de proteção com mala de teste;",
    ],
  },
  {
    id: 10,
    title: "Estudos",
    image: estudos,
    items: [
      "Estudos para subestações;",
      "Estudos de curto circuito;",
      "Estudos de seletividades – ECS;",
      "Estudo de desempenho térmico do Arco Elétrico – ATPV;",
      "Elaboração de etiquetas de estudo de ARC Flash;",
      "Estudo de topologia;",
      "Estudo de medida de proteção contra surtos (MPS) para aterramento de subestações;",
      "Estudo de medida de proteção contra surtos (MPS) para SPDA de subestações;",
      "Estudos de malhas de aterramento;",
      "Estudos de campo eletromagnético;",
      "Estratificação de solo a partir de método de Werner;",
      "Laudo de SPDA;",
      "Laudo de Aterramento;",
      "Os estudos de ECS e ATPV são desenvolvidos a partir da ferramenta PTW32.",
    ],
  },
  {
    id: 11,
    title: "Documentação Técnica",
    description:
      "Elaboração de documentos técnicos essenciais para a realização de obras:",
    image: documentacao,
    items: [
      "Documentação para abertura de concorrência;",
      "Elaboração de Databook de obra;",
      "Prontuário de instalação elétrico (PIE);",
      "Cronogramas de obras;",
      "Histogramas de obras;",
      "Memoriais descritivos de instalações;",
      "Anteprojeto para concorrência;",
      "Verificação de visibilidade ambiental;",
      "Verificação de visibilidade elétrica;",
    ],
  },
  {
    id: 12,
    title: "Engenharia de Segurança do Trabalho",
    description:
      "A RSI Engenharia conta com diversos serviços e soluções na área de engenharia de segurança do trabalho, fazendo com que nossos clientes tenham total confiança no nosso trabalho.",
    image: engenhariaSeguranca,
    items: [
      "Consultoria técnica;",
      "Acompanhamento como perito assistente;",
      "PPRA;",
      "LTCT;",
      "Laudo de NR12;",
      "Laudo de N10;",
      "Dosimetria de ruído;",
      "Dosimetria de vibração;",
      "Laudo de iluminamento;",
      "Avaliação de calor;",
      "Proteção de linha de vida;",
    ],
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

const Solutions = () => {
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
        bgcolor: "background.default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          right: "-15%",
          width: "45%",
          height: "50%",
          background: `radial-gradient(ellipse, rgba(0, 187, 240, 0.06) 0%, transparent 70%)`,
          pointerEvents: "none",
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
                lineHeight: 1.4,
              }}
            >
              Portfólio de engenharia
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
              Principais Soluções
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
            Conheça as áreas de atuação e soluções oferecidas pela RSI Engenharia.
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
            Da concepção à execução, entregamos projetos elétricos, hidráulicos,
            automação e segurança com precisão técnica, conformidade normativa e
            foco em reduzir custos e riscos para sua operação.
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
          {solutions.map((solution) => (
            <Box key={solution.id} sx={{ px: 0.5 }}>
              <SolutionCard
                title={solution.title}
                description={solution.description}
                image={solution.image}
                items={solution.items}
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
            Precisa de uma solução sob medida?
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
            Nossa equipe técnica analisa seu cenário e propõe a melhor estratégia
            de engenharia — com orçamento claro e prazo definido.
          </Typography>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => window.open(WHATSAPP_URL, "_blank")}
            sx={{
              px: 4,
              py: 1.5,
              bgcolor: ACCENT,
              color: "#060608",
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              fontSize: "0.85rem",
              boxShadow: `0 4px 24px rgba(0, 187, 240, 0.35)`,
              "&:hover": {
                bgcolor: "#4dd4ff",
                boxShadow: `0 8px 32px rgba(0, 187, 240, 0.45)`,
                transform: "translateY(-2px)",
              },
              transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            Falar com um especialista
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Solutions;
