import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Container,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import feedbacksService, { type Feedback } from "@/services/feedbacksService";

const ACCENT = "#00bbf0";
const AUTOPLAY_INTERVAL_MS = 20_000;
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Gostaria de conversar sobre um projeto de engenharia.";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

function FeedbackSlide({ feedback }: { feedback: Feedback }) {
  return (
    <Stack alignItems="center" spacing={3} sx={{ px: { xs: 1, md: 4 }, py: 2 }}>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 760,
          p: { xs: 3, md: 4.5 },
          borderRadius: 4,
          bgcolor: "rgba(255, 255, 255, 0.04)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(0, 187, 240, 0.18)",
          boxShadow: `
            0 24px 64px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.08)
          `,
        }}
      >
        <FormatQuoteIcon
          sx={{
            position: "absolute",
            top: 20,
            left: 24,
            fontSize: 48,
            color: "rgba(0, 187, 240, 0.2)",
            transform: "scaleX(-1)",
          }}
        />

        <Typography
          sx={{
            color: "rgba(255,255,255,0.92)",
            fontSize: { xs: "1.05rem", md: "1.25rem" },
            lineHeight: 1.85,
            textAlign: "center",
            fontStyle: "italic",
            position: "relative",
            zIndex: 1,
            px: { xs: 0, md: 2 },
          }}
        >
          “{feedback.description}”
        </Typography>
      </Box>

      <Stack alignItems="center" spacing={1.5}>
        <Box
          sx={{
            p: 0.5,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${ACCENT}, rgba(0, 187, 240, 0.35))`,
            boxShadow: `0 0 24px rgba(0, 187, 240, 0.35)`,
          }}
        >
          <Avatar
            src={feedback.image}
            alt={feedback.name}
            sx={{
              width: 88,
              height: 88,
              border: "3px solid #0a0d18",
              bgcolor: "rgba(255,255,255,0.08)",
            }}
          />
        </Box>

        <Box sx={{ textAlign: "center" }}>
          <Typography sx={{ color: "white", fontWeight: 700, fontSize: "1.05rem" }}>
            {feedback.name}
          </Typography>
          {feedback.company && (
            <Typography
              sx={{
                color: ACCENT,
                fontSize: "0.85rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mt: 0.5,
              }}
            >
              {feedback.company}
            </Typography>
          )}
        </Box>
      </Stack>
    </Stack>
  );
}

export default function Feedbacks() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { data: feedbacks = [], isLoading, isError } = useQuery({
    queryKey: ["feedbacks"],
    queryFn: feedbacksService.fetchFeedbacks,
  });

  const total = feedbacks.length;
  const current = total > 0 ? feedbacks[activeIndex % total] : null;

  useEffect(() => {
    if (total <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  useEffect(() => {
    if (activeIndex >= total && total > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const goPrev = () => {
    if (total === 0) return;
    setActiveIndex((index) => (index - 1 + total) % total);
  };

  const goNext = () => {
    if (total === 0) return;
    setActiveIndex((index) => (index + 1) % total);
  };

  return (
    <Box
      ref={sectionRef}
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0, 187, 240, 0.12) 0%, transparent 55%),
          linear-gradient(180deg, #0a0d18 0%, #060608 50%, #121629 100%)
        `,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(0, 187, 240, 0.08) 0%, transparent 25%),
            radial-gradient(circle at 80% 70%, rgba(0, 187, 240, 0.06) 0%, transparent 30%)
          `,
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "url('/images/circuit-pattern.png')",
          opacity: 0.05,
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0)}
          sx={{ textAlign: "center", mb: { xs: 5, md: 6 } }}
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
                color: "rgba(255,255,255,0.85)",
              }}
            >
              Depoimentos
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              color: "white",
              fontWeight: 700,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              mb: 2,
            }}
          >
            Quem confia na RSI,{" "}
            <Box component="span" sx={{ color: ACCENT }}>
              recomenda
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.7)",
              maxWidth: 620,
              mx: "auto",
              lineHeight: 1.75,
              fontSize: { xs: "1rem", md: "1.1rem" },
            }}
          >
            Histórias reais de parceiros que transformaram desafios técnicos em
            resultados concretos com nossa engenharia.
          </Typography>
        </Box>

        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: ACCENT }} />
          </Box>
        )}

        {isError && (
          <Typography color="error.light" textAlign="center" sx={{ py: 4 }}>
            Não foi possível carregar os depoimentos.
          </Typography>
        )}

        {!isLoading && !isError && total === 0 && (
          <Typography color="text.secondary" textAlign="center" sx={{ py: 4 }}>
            Em breve, novos depoimentos de clientes satisfeitos.
          </Typography>
        )}

        {!isLoading && !isError && current && (
          <Box
            component={motion.div}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.15)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            sx={{ position: "relative", maxWidth: 900, mx: "auto" }}
          >
            <IconButton
              onClick={goPrev}
              aria-label="Depoimento anterior"
              sx={{
                position: "absolute",
                left: { xs: -4, md: -56 },
                top: "42%",
                zIndex: 3,
                color: "white",
                border: "1px solid rgba(0, 187, 240, 0.25)",
                bgcolor: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(8px)",
                "&:hover": { bgcolor: "rgba(0, 187, 240, 0.12)", borderColor: ACCENT },
              }}
            >
              <ChevronLeftIcon />
            </IconButton>

            <IconButton
              onClick={goNext}
              aria-label="Próximo depoimento"
              sx={{
                position: "absolute",
                right: { xs: -4, md: -56 },
                top: "42%",
                zIndex: 3,
                color: "white",
                border: "1px solid rgba(0, 187, 240, 0.25)",
                bgcolor: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(8px)",
                "&:hover": { bgcolor: "rgba(0, 187, 240, 0.12)", borderColor: ACCENT },
              }}
            >
              <ChevronRightIcon />
            </IconButton>

            <AnimatePresence mode="wait">
              <Box
                key={current.id}
                component={motion.div}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <FeedbackSlide feedback={current} />
              </Box>
            </AnimatePresence>

            {total > 1 && (
              <Stack direction="row" justifyContent="center" spacing={1.5} sx={{ mt: 2 }}>
                {feedbacks.map((feedback, index) => (
                  <Box
                    key={feedback.id}
                    component="button"
                    type="button"
                    aria-label={`Ir para depoimento ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    sx={{
                      border: "none",
                      p: 0,
                      cursor: "pointer",
                      width: index === activeIndex ? 40 : 16,
                      height: 3,
                      borderRadius: 2,
                      bgcolor:
                        index === activeIndex ? ACCENT : "rgba(255,255,255,0.25)",
                      transition: "all 0.35s ease",
                      boxShadow:
                        index === activeIndex
                          ? `0 0 12px rgba(0, 187, 240, 0.5)`
                          : "none",
                    }}
                  />
                ))}
              </Stack>
            )}
          </Box>
        )}

        <Box
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.3)}
          sx={{
            mt: { xs: 6, md: 8 },
            textAlign: "center",
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            border: "1px solid rgba(0, 187, 240, 0.2)",
            bgcolor: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(16px)",
          }}
        >
          <Typography
            sx={{
              color: "white",
              fontWeight: 600,
              fontSize: { xs: "1.1rem", md: "1.3rem" },
              mb: 1,
            }}
          >
            Pronto para escrever a história da sua empresa conosco?
          </Typography>
          <Typography
            sx={{ color: "rgba(255,255,255,0.65)", mb: 3, maxWidth: 480, mx: "auto" }}
          >
            Fale com nosso time e descubra como a RSI pode elevar o padrão dos
            seus projetos de engenharia.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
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
                "&:hover": { borderColor: ACCENT, bgcolor: "rgba(0, 187, 240, 0.08)" },
              }}
            >
              Fale conosco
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
                boxShadow: `0 4px 24px rgba(0, 187, 240, 0.35)`,
                "&:hover": { bgcolor: "#4dd4ff" },
              }}
            >
              Iniciar conversa
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
