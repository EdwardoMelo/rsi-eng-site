import { Card, CardContent, Typography, Box, Grid } from "@mui/material";
import {
  EmojiPeople,
  Handshake,
  MenuBook,
  Star,
} from "@mui/icons-material";
import { motion } from "framer-motion";

const ACCENT = "#00bbf0";
const ACCENT_GLOW = "rgba(0, 187, 240, 0.55)";
const ACCENT_SOFT = "rgba(0, 187, 240, 0.12)";

const values = [
  {
    icon: "commitment",
    title: "COMPROMETIMENTO",
    description: "Somos comprometidos em atender todos os requisitos do cliente",
  },
  {
    icon: "honesty",
    title: "HONESTIDADE E TRANSPARÊNCIA",
    description: "Prezamos pela honestidade e transparência para com nosso cliente.",
  },
  {
    icon: "knowledge",
    title: "CONHECIMENTO",
    description: "Desenvolver soluções baseadas no conhecimento.",
  },
  {
    icon: "excellence",
    title: "EXCELÊNCIA E QUALIDADE",
    description: "Prezamos pela qualidade no serviço realizado.",
  },
];

const iconMap: Record<string, React.ReactNode> = {
  commitment: <Handshake sx={{ fontSize: 40, color: "white", filter: "drop-shadow(0 0 6px rgba(255,255,255,0.6))" }} />,
  honesty: <EmojiPeople sx={{ fontSize: 40, color: "white", filter: "drop-shadow(0 0 6px rgba(255,255,255,0.6))" }} />,
  knowledge: <MenuBook sx={{ fontSize: 40, color: "white", filter: "drop-shadow(0 0 6px rgba(255,255,255,0.6))" }} />,
  excellence: <Star sx={{ fontSize: 40, color: "white", filter: "drop-shadow(0 0 6px rgba(255,255,255,0.6))" }} />,
};

const NeonIcon = ({ children }: { children: React.ReactNode }) => (
  <Box sx={{ position: "relative", display: "inline-flex", mb: 2.5 }}>
    {/* Ambient light pool */}
    <Box
      component={motion.div}
      animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.08, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      sx={{
        position: "absolute",
        inset: -28,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${ACCENT_SOFT} 0%, transparent 65%)`,
        pointerEvents: "none",
      }}
    />

    {/* Outer pulsing ring */}
    <Box
      component={motion.div}
      animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.12, 1] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      sx={{
        position: "absolute",
        inset: -6,
        borderRadius: "50%",
        border: `1px solid ${ACCENT_GLOW}`,
        boxShadow: `0 0 12px ${ACCENT_GLOW}, inset 0 0 8px rgba(0, 187, 240, 0.1)`,
        pointerEvents: "none",
      }}
    />

    {/* Icon core */}
    <Box
      component={motion.div}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      sx={{
        position: "relative",
        width: 72,
        height: 72,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(145deg, ${ACCENT} 0%, #0090c8 55%, #0077aa 100%)`,
        boxShadow: `
          0 0 20px rgba(0, 187, 240, 0.55),
          0 0 40px rgba(0, 187, 240, 0.2),
          inset 0 1px 0 rgba(255, 255, 255, 0.35),
          inset 0 -2px 8px rgba(0, 0, 0, 0.2)
        `,
        "&::before": {
          content: '""',
          position: "absolute",
          top: "8%",
          left: "18%",
          width: "35%",
          height: "22%",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.25)",
          filter: "blur(2px)",
        },
      }}
    >
      {children}
    </Box>
  </Box>
);

const ValueCard = ({
  icon,
  title,
  description,
  index,
}: {
  icon: string;
  title: string;
  description: string;
  index: number;
}) => (
  <Card
    component={motion.div}
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: 0.85 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    whileHover="hover"
    sx={{
      position: "relative",
      backgroundColor: "rgba(255, 255, 255, 0.02)",
      color: "white",
      border: "1px solid rgba(0, 187, 240, 0.1)",
      boxShadow: "none",
      maxWidth: 280,
      borderRadius: 3,
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      overflow: "hidden",
      backdropFilter: "blur(8px)",
      transition: "border-color 0.35s ease, box-shadow 0.35s ease, background-color 0.35s ease",
      "&:hover": {
        borderColor: "rgba(0, 187, 240, 0.35)",
        backgroundColor: "rgba(0, 187, 240, 0.04)",
        boxShadow: `
          0 0 30px rgba(0, 187, 240, 0.12),
          inset 0 1px 0 rgba(0, 187, 240, 0.15)
        `,
      },
      "&::after": {
        content: '""',
        position: "absolute",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "0%",
        height: 2,
        background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
        boxShadow: `0 0 12px ${ACCENT}`,
        transition: "width 0.4s ease",
      },
      "&:hover::after": {
        width: "70%",
      },
    }}
  >
    {/* Light sweep on hover */}
    <Box
      component={motion.div}
      variants={{
        hover: { x: ["-120%", "220%"] },
      }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      sx={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(105deg, transparent 40%, rgba(0, 187, 240, 0.08) 50%, transparent 60%)",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />

    <CardContent
      sx={{
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        px: 2.5,
        py: 3,
        position: "relative",
        zIndex: 2,
      }}
    >
      <NeonIcon>{iconMap[icon]}</NeonIcon>

      <Typography
        component="h3"
        sx={{
          fontWeight: 700,
          mb: 1,
          fontSize: "0.85rem",
          letterSpacing: "0.06em",
          transition: "text-shadow 0.35s ease, color 0.35s ease",
          ".MuiCard-root:hover &": {
            color: ACCENT,
            textShadow: `0 0 20px ${ACCENT_GLOW}`,
          },
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: "rgba(255, 255, 255, 0.65)",
          lineHeight: 1.65,
          fontSize: "0.85rem",
          transition: "color 0.35s ease",
          ".MuiCard-root:hover &": {
            color: "rgba(255, 255, 255, 0.82)",
          },
        }}
      >
        {description}
      </Typography>
    </CardContent>
  </Card>
);

const Values = () => (
  <Box sx={{ height: "fit-content", py: { xs: 5, md: 2 }, px: { xs: 1, md: 0 } }}>
    {/* Neon divider line */}
    <Box
      component={motion.div}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      sx={{
        width: { xs: "70%", md: "55%" },
        maxWidth: 520,
        height: 1,
        mx: "auto",
        mb: { xs: 4, md: 5 },
        transformOrigin: "center",
        background: `linear-gradient(90deg, transparent 0%, ${ACCENT} 50%, transparent 100%)`,
        boxShadow: `0 0 16px ${ACCENT_GLOW}, 0 0 32px rgba(0, 187, 240, 0.15)`,
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: ACCENT,
          boxShadow: `0 0 12px ${ACCENT}, 0 0 24px ${ACCENT_GLOW}`,
        },
      }}
    />

    <Grid container spacing={{ xs: 3, md: 2 }} justifyContent="center" alignItems="stretch">
      {values.map((value, index) => (
        <Grid item xs={12} sm={6} md={3} key={value.title} sx={{ display: "flex", justifyContent: "center" }}>
          <ValueCard
            icon={value.icon}
            title={value.title}
            description={value.description}
            index={index}
          />
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default Values;
