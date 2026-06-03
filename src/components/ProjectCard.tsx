import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Button,
  DialogActions,
  DialogContent,
  Dialog,
  DialogTitle,
  Chip,
} from "@mui/material";
import { useState } from "react";
import { motion } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EngineeringIcon from "@mui/icons-material/Engineering";

const ACCENT = "#00bbf0";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  date?: string;
}

const ProjectCard = ({ title, description, image, date }: ProjectCardProps) => {
  const [open, setOpen] = useState(false);
  const preview =
    description.length > 130 ? description.slice(0, 130).trim() + "…" : description;

  return (
    <>
      <Card
        component={motion.div}
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        sx={{
          color: "white",
          borderRadius: 2,
          p: 0,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: { xs: 480, sm: 460 },
          margin: { xs: 1, sm: 1.5 },
          cursor: "pointer",
          bgcolor: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(0, 187, 240, 0.12)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
          transition: "border-color 0.35s ease, box-shadow 0.35s ease",
          "&:hover": {
            borderColor: "rgba(0, 187, 240, 0.38)",
            boxShadow: `
              0 16px 48px rgba(0, 0, 0, 0.35),
              0 0 24px rgba(0, 187, 240, 0.1),
              inset 0 1px 0 rgba(255, 255, 255, 0.08)
            `,
          },
        }}
        onClick={() => setOpen(true)}
      >
        <Box sx={{ position: "relative", overflow: "hidden", flexShrink: 0 }}>
          <CardMedia
            component="img"
            image={image}
            alt={title}
            sx={{
              width: "100%",
              height: 200,
              objectFit: "cover",
              transition: "transform 0.6s ease, filter 0.4s ease",
              ".MuiCard-root:hover &": {
                transform: "scale(1.06)",
                filter: "brightness(0.88)",
              },
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, transparent 40%, rgba(6,6,8,0.75) 100%)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              left: 14,
              bottom: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              borderRadius: "50%",
              bgcolor: "rgba(6, 6, 8, 0.65)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(0, 187, 240, 0.35)",
              boxShadow: `0 0 12px rgba(0, 187, 240, 0.25)`,
            }}
          >
            <EngineeringIcon sx={{ fontSize: 18, color: ACCENT }} />
          </Box>
        </Box>

        <CardContent
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            p: 2.5,
            pt: 2,
          }}
        >
          {date && (
            <Chip
              label={date}
              size="small"
              sx={{
                alignSelf: "flex-start",
                mb: 1.5,
                height: 22,
                fontSize: "0.65rem",
                fontWeight: 500,
                bgcolor: "rgba(0, 187, 240, 0.1)",
                color: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(0, 187, 240, 0.2)",
                "& .MuiChip-label": { px: 1 },
              }}
            />
          )}

          <Typography
            sx={{
              color: "white",
              fontWeight: 700,
              lineHeight: 1.35,
              fontSize: "0.95rem",
              mb: 1,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              transition: "color 0.3s ease",
              ".MuiCard-root:hover &": { color: ACCENT },
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.65,
              fontSize: "0.82rem",
              flexGrow: 1,
              display: "-webkit-box",
              WebkitLineClamp: 4,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {preview}
          </Typography>

          <Button
            variant="contained"
            size="small"
            endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
            sx={{
              mt: 2,
              alignSelf: "stretch",
              py: 1,
              borderRadius: 1.5,
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              bgcolor: "rgba(0, 187, 240, 0.12)",
              color: ACCENT,
              border: "1px solid rgba(0, 187, 240, 0.3)",
              boxShadow: "none",
              "&:hover": {
                bgcolor: ACCENT,
                color: "#060608",
                borderColor: ACCENT,
                boxShadow: `0 4px 16px rgba(0, 187, 240, 0.35)`,
              },
            }}
          >
            Ver mais
          </Button>
        </CardContent>
      </Card>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: "rgba(16, 19, 26, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(0, 187, 240, 0.15)",
            borderRadius: 2,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            fontSize: { xs: 20, md: 26 },
            color: "white",
            borderBottom: "1px solid rgba(0, 187, 240, 0.15)",
            lineHeight: 1.3,
          }}
        >
          {title}
        </DialogTitle>
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
            pt: 3,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <img
              src={image}
              alt={title}
              style={{
                width: "100%",
                borderRadius: 8,
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            />
            {date && (
              <Typography
                sx={{ mt: 1.5, color: "rgba(255,255,255,0.45)", fontSize: "0.85rem" }}
              >
                {date}
              </Typography>
            )}
          </Box>
          <Box sx={{ flex: 2, color: "white", display: "flex", alignItems: "center" }}>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.78)", fontSize: "0.95rem", lineHeight: 1.75 }}
            >
              {description}
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button onClick={() => setOpen(false)} sx={{ color: "rgba(255,255,255,0.6)" }}>
            Fechar
          </Button>
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={() =>
              window.open(
                "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Tenho interesse no projeto: " +
                  title,
                "_blank"
              )
            }
            sx={{
              px: 3,
              bgcolor: ACCENT,
              color: "#060608",
              fontWeight: 600,
              "&:hover": { bgcolor: "#4dd4ff" },
            }}
          >
            Solicitar orçamento
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ProjectCard;
