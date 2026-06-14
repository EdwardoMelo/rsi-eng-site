import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import type { Project } from "@/services/projectsService";
import { formatProjectDate } from "@/lib/projectUtils";

const ACCENT = "#00bbf0";

type ProjectGridCardProps = {
  project: Project;
  index?: number;
};

export default function ProjectGridCard({ project, index = 0 }: ProjectGridCardProps) {
  const dateLabel = formatProjectDate(project.conclusionDate);

  return (
    <Box
      component={motion.article}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.36) }}
    >
      <Box
        component={RouterLink}
        to={`/projetos/${project.id}`}
        sx={{
          display: "block",
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            aspectRatio: "4 / 5",
            mb: 1.5,
            border: "1px solid rgba(0, 187, 240, 0.22)",
            bgcolor: "rgba(255,255,255,0.02)",
            boxShadow: [
              "0 6px 20px rgba(0, 0, 0, 0.32)",
              "0 14px 40px rgba(0, 0, 0, 0.18)",
              "inset 0 1px 0 rgba(255, 255, 255, 0.1)",
              "inset 0 -2px 0 rgba(0, 0, 0, 0.45)",
              "inset 1px 0 0 rgba(255, 255, 255, 0.05)",
              "inset -1px 0 0 rgba(0, 0, 0, 0.25)",
            ].join(", "),
            transition:
              "border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease",
            "&:hover": {
              borderColor: "rgba(0, 187, 240, 0.55)",
              boxShadow: [
                "0 12px 28px rgba(0, 0, 0, 0.42)",
                "0 24px 56px rgba(0, 0, 0, 0.28)",
                "0 0 32px rgba(0, 187, 240, 0.18)",
                "inset 0 1px 0 rgba(255, 255, 255, 0.16)",
                "inset 0 -3px 0 rgba(0, 0, 0, 0.55)",
                "inset 1px 0 0 rgba(255, 255, 255, 0.08)",
                "inset -1px 0 0 rgba(0, 0, 0, 0.35)",
              ].join(", "),
              transform: "translateY(-6px)",
              "& .project-grid-frame": {
                borderColor: "rgba(0, 187, 240, 0.35)",
                boxShadow: [
                  "inset 0 1px 0 rgba(255, 255, 255, 0.12)",
                  "inset 0 0 0 1px rgba(0, 187, 240, 0.15)",
                ].join(", "),
              },
              "& .project-grid-image": {
                transform: "scale(1.05)",
                filter: "grayscale(0%)",
              },
              "& .project-grid-title": {
                color: ACCENT,
              },
              "& .project-grid-arrow": {
                opacity: 1,
                transform: "translateX(0)",
              },
            },
          }}
        >
          <Box
            component="img"
            className="project-grid-image"
            src={project.image}
            alt={project.name}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(100%)",
              transition: "transform 0.6s ease, filter 0.5s ease",
            }}
          />
          <Box
            className="project-grid-frame"
            sx={{
              position: "absolute",
              inset: 6,
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: [
                "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
                "inset 0 0 0 1px rgba(0, 0, 0, 0.2)",
              ].join(", "),
              pointerEvents: "none",
              zIndex: 2,
              transition: "border-color 0.35s ease, box-shadow 0.35s ease",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 70%, rgba(6,6,8,0.45) 100%)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
          <Box
            className="project-grid-arrow"
            sx={{
              position: "absolute",
              right: 14,
              bottom: 14,
              width: 36,
              height: 36,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(6,6,8,0.7)",
              border: "1px solid rgba(0, 187, 240, 0.35)",
              opacity: 0,
              transform: "translateX(-8px)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
              zIndex: 3,
            }}
          >
            <ArrowForwardIcon sx={{ fontSize: 18, color: ACCENT }} />
          </Box>
        </Box>

        <Typography
          className="project-grid-title"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "0.92rem", md: "0.98rem" },
            lineHeight: 1.35,
            mb: 0.35,
            transition: "color 0.3s ease",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.name}
        </Typography>

        <Typography
          sx={{
            color: "rgba(255,255,255,0.4)",
            fontSize: "0.72rem",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {dateLabel}
        </Typography>
      </Box>
    </Box>
  );
}
