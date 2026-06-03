import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  List,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { motion } from "framer-motion";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const ACCENT = "#00bbf0";

const SolutionCard = ({
  title,
  description,
  image,
  items,
}: {
  title: string;
  description?: string;
  image: string;
  items: string[];
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card
        component={motion.div}
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        sx={{
          color: "white",
          borderRadius: 2,
          margin: { xs: 1, sm: 1.5 },
          p: 0,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: { xs: 520, sm: 480 },
          position: "relative",
          cursor: "pointer",
          border: "1px solid rgba(0, 187, 240, 0.15)",
          bgcolor: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
          transition: "border-color 0.35s ease, box-shadow 0.35s ease",
          "&:hover": {
            borderColor: "rgba(0, 187, 240, 0.4)",
            boxShadow: `
              0 16px 48px rgba(0, 0, 0, 0.35),
              0 0 24px rgba(0, 187, 240, 0.12),
              inset 0 1px 0 rgba(255, 255, 255, 0.08)
            `,
          },
        }}
        onClick={() => setOpen(true)}
      >
        <Box sx={{ height: "100%", overflow: "hidden", position: "absolute", inset: 0 }}>
          <CardMedia
            component="img"
            image={image}
            alt={title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.6s ease, filter 0.4s ease",
              ".MuiCard-root:hover &": {
                transform: "scale(1.06)",
                filter: "brightness(0.85)",
              },
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: `
                linear-gradient(180deg, rgba(6,6,8,0.2) 0%, rgba(6,6,8,0.55) 50%, rgba(6,6,8,0.92) 100%)
              `,
              zIndex: 1,
            }}
          />
        </Box>

        {/* Glass content panel */}
        <CardContent
          sx={{
            flexGrow: 1,
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            position: "absolute",
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
            p: 2.5,
          }}
        >
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: "rgba(6, 6, 8, 0.55)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
              transition: "border-color 0.35s ease, background-color 0.35s ease",
              ".MuiCard-root:hover &": {
                borderColor: "rgba(0, 187, 240, 0.25)",
                bgcolor: "rgba(6, 6, 8, 0.65)",
              },
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: "white",
                fontWeight: 700,
                mb: 1.5,
                fontSize: "1rem",
                lineHeight: 1.3,
                transition: "color 0.3s ease",
                ".MuiCard-root:hover &": { color: ACCENT },
              }}
            >
              {title}
            </Typography>

            <List sx={{ p: 0, m: 0, mb: 2 }}>
              {items.slice(0, 4).map((item, idx) => (
                <ListItem key={idx} sx={{ color: "#e0e0e0", pl: 0, py: 0.4, px: 0 }}>
                  <Stack direction="row" alignItems="flex-start" spacing={1}>
                    <FiberManualRecordIcon
                      sx={{
                        height: 8,
                        width: 8,
                        color: ACCENT,
                        mt: 0.7,
                        filter: "drop-shadow(0 0 4px rgba(0,187,240,0.6))",
                      }}
                    />
                    <Typography sx={{ fontWeight: 500, fontSize: "0.8rem", lineHeight: 1.45 }}>
                      {item}
                    </Typography>
                  </Stack>
                </ListItem>
              ))}
              {items.length > 4 && (
                <Typography
                  sx={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", pl: 2, mt: 0.5 }}
                >
                  +{items.length - 4} serviços
                </Typography>
              )}
            </List>

            <Button
              variant="contained"
              size="small"
              endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }}
              sx={{
                px: 2,
                py: 0.75,
                width: "fit-content",
                borderRadius: 1.5,
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                bgcolor: "rgba(0, 187, 240, 0.15)",
                color: ACCENT,
                border: "1px solid rgba(0, 187, 240, 0.35)",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: ACCENT,
                  color: "#060608",
                  borderColor: ACCENT,
                  boxShadow: `0 4px 16px rgba(0, 187, 240, 0.35)`,
                },
              }}
            >
              Saiba mais
            </Button>
          </Box>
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
            fontSize: { xs: 22, md: 28 },
            color: "white",
            borderBottom: "1px solid rgba(0, 187, 240, 0.15)",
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
          </Box>
          <Box sx={{ flex: 2, color: "white" }}>
            {description && (
              <Typography sx={{ mb: 2, color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
                {description}
              </Typography>
            )}
            <List>
              {items.map((item, idx) => (
                <ListItem key={idx} sx={{ color: "#e0e0e0", pl: 0, py: 0.5 }}>
                  <Stack direction="row" alignItems="flex-start" spacing={1}>
                    <FiberManualRecordIcon
                      sx={{ color: ACCENT, height: 8, width: 8, mt: 0.8 }}
                    />
                    <Typography sx={{ fontSize: "0.9rem" }}>{item}</Typography>
                  </Stack>
                </ListItem>
              ))}
            </List>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button
            onClick={() => setOpen(false)}
            sx={{ color: "rgba(255,255,255,0.6)" }}
          >
            Fechar
          </Button>
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={() =>
              window.open(
                "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Tenho interesse em: " +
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

export default SolutionCard;
