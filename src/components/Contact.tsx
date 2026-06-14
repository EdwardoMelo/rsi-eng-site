import { useState, useRef } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  CircularProgress,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { toast } from "sonner";
import contactBanner from "../assets/conatct-banner.jpg";
import { sendContactEmail } from "@/services/emailApi";

const ACCENT = "#00bbf0";

const emptyForm = { name: "", email: "", phone: "", message: "" };

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const glassCard = {
  bgcolor: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(16px)",
  border: "1px solid rgba(0, 187, 240, 0.12)",
  borderRadius: 3,
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
};

const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: "white",
    bgcolor: "rgba(255, 255, 255, 0.04)",
    borderRadius: 2,
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" },
    "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.45)" },
    "&.Mui-focused fieldset": {
      borderColor: "rgba(255, 255, 255, 0.9)",
      boxShadow: "0 0 0 3px rgba(255, 255, 255, 0.08)",
    },
  },
  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.5)" },
  "& .MuiInputLabel-root.Mui-focused": { color: "rgba(255, 255, 255, 0.95)" },
};

const contactInfo = [
  {
    icon: Phone,
    label: "Telefone / WhatsApp",
    value: "(51) 8191-1730",
    href: "https://api.whatsapp.com/send?phone=518191-1730",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "comercial@rsi-eng.com.br",
    href: "mailto:comercial@rsi-eng.com.br",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "Rio Grande do Sul, Brasil",
    href: undefined,
  },
];

const Contact = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Preencha nome, e-mail e mensagem.");
      return;
    }

    setSubmitting(true);

    try {
      await sendContactEmail(form);
      toast.success("Mensagem enviada com sucesso!", {
        description: "Entraremos em contato em breve.",
      });
      setForm(emptyForm);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Erro ao enviar. Tente novamente.";
      toast.error("Não foi possível enviar a mensagem", {
        description: message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      ref={sectionRef}
      sx={{
        background: "linear-gradient(to bottom, #0a0d18 0%, #060608 100%)",
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          left: "-10%",
          width: "45%",
          height: "50%",
          background: `radial-gradient(ellipse, rgba(0, 187, 240, 0.07) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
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
              Fale conosco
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
              Entre em Contato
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
              color: "rgba(255,255,255,0.65)",
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              maxWidth: 560,
              lineHeight: 1.75,
            }}
          >
            Transforme suas ideias em realidade. Nossa equipe está pronta para
            criar soluções de engenharia que superam expectativas.
          </Typography>
        </Box>

        {/* Contact info chips */}
        <Grid
          container
          spacing={2}
          component={motion.div}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp(0.1)}
          sx={{ mb: 4 }}
        >
          {contactInfo.map((item) => (
            <Grid size={{ xs: 12, sm: 4 }} key={item.label}>
              <Box
                component={motion.div}
                whileHover={{ y: -4 }}
                sx={{
                  ...glassCard,
                  p: 2.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  cursor: item.href ? "pointer" : "default",
                  transition: "border-color 0.3s ease",
                  "&:hover": item.href
                    ? { borderColor: "rgba(0, 187, 240, 0.35)" }
                    : {},
                }}
                onClick={() => item.href && window.open(item.href, "_blank")}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "rgba(0, 187, 240, 0.12)",
                    border: "1px solid rgba(0, 187, 240, 0.25)",
                    flexShrink: 0,
                  }}
                >
                  <item.icon size={20} color={ACCENT} />
                </Box>
                <Box>
                  <Typography sx={{ color: "rgba(255,255,255,0.45)", fontSize: "0.72rem", mb: 0.25 }}>
                    {item.label}
                  </Typography>
                  <Typography sx={{ color: "white", fontWeight: 600, fontSize: "0.88rem" }}>
                    {item.value}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Form + Image */}
        <Grid container spacing={3}>
          <Grid
            size={{ xs: 12, md: 7 }}
            component={motion.div}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.15)}
          >
            <Card sx={{ ...glassCard, overflow: "hidden" }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography
                  sx={{ color: "white", fontWeight: 700, mb: 0.5, fontSize: "1.1rem" }}
                >
                  Envie sua mensagem
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", mb: 3, fontSize: "0.88rem" }}>
                  Responderemos o mais breve possível.
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Stack spacing={2.5}>
                    <TextField
                      label="Nome"
                      name="name"
                      variant="outlined"
                      fullWidth
                      required
                      value={form.name}
                      onChange={handleChange}
                      sx={inputSx}
                      InputProps={{
                        startAdornment: (
                          <Box sx={{ mr: 1, display: "flex", color: ACCENT }}>
                            <MessageSquare size={18} />
                          </Box>
                        ),
                      }}
                    />
                    <TextField
                      label="E-mail"
                      name="email"
                      type="email"
                      variant="outlined"
                      fullWidth
                      required
                      value={form.email}
                      onChange={handleChange}
                      sx={inputSx}
                      InputProps={{
                        startAdornment: (
                          <Box sx={{ mr: 1, display: "flex", color: ACCENT }}>
                            <Mail size={18} />
                          </Box>
                        ),
                      }}
                    />
                    <TextField
                      label="Telefone"
                      name="phone"
                      type="tel"
                      variant="outlined"
                      fullWidth
                      value={form.phone}
                      onChange={handleChange}
                      sx={inputSx}
                      InputProps={{
                        startAdornment: (
                          <Box sx={{ mr: 1, display: "flex", color: ACCENT }}>
                            <Phone size={18} />
                          </Box>
                        ),
                      }}
                    />
                    <TextField
                      label="Mensagem"
                      name="message"
                      variant="outlined"
                      fullWidth
                      required
                      multiline
                      minRows={4}
                      value={form.message}
                      onChange={handleChange}
                      sx={inputSx}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={submitting}
                      endIcon={
                        submitting ? (
                          <CircularProgress size={18} sx={{ color: "#060608" }} />
                        ) : (
                          <Send size={18} />
                        )
                      }
                      sx={{
                        alignSelf: "flex-start",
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
                        transition: "all 0.3s ease",
                      }}
                    >
                      {submitting ? "Enviando..." : "Enviar mensagem"}
                    </Button>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid
            size={{ xs: 12, md: 5 }}
            component={motion.div}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.2)}
          >
            <Box
              component={motion.div}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              sx={{
                height: "100%",
                minHeight: { xs: 280, md: "100%" },
                borderRadius: 3,
                overflow: "hidden",
                border: "1px solid rgba(0, 187, 240, 0.2)",
                boxShadow: `
                  0 8px 32px rgba(0, 0, 0, 0.35),
                  0 0 24px rgba(0, 187, 240, 0.08)
                `,
                position: "relative",
              }}
            >
              <Box
                component="img"
                src={contactBanner}
                alt="Equipe RSI Engenharia"
                sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 50%, rgba(6,6,8,0.85) 100%)",
                }}
              />
              <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, p: 3 }}>
                <Typography sx={{ color: "white", fontWeight: 700, mb: 1, fontSize: "1.1rem" }}>
                  Resposta em até 24h
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.65)", fontSize: "0.85rem", mb: 2, lineHeight: 1.6 }}>
                  Prefere falar agora? Clique abaixo e fale direto com nossa equipe via WhatsApp.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  endIcon={<ArrowForwardIcon />}
                  onClick={() =>
                    window.open(
                      "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI!",
                      "_blank"
                    )
                  }
                  sx={{
                    bgcolor: ACCENT,
                    color: "#060608",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    "&:hover": { bgcolor: "#4dd4ff" },
                  }}
                >
                  Chamar no WhatsApp
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
