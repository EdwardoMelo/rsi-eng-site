import { useCallback, useEffect, useState } from "react";
import { Box, Dialog, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import type { ProjectMedia } from "@/services/projectsService";

const ACCENT = "#00bbf0";

type ProjectGalleryProps = {
  images: ProjectMedia[];
  projectName: string;
};

export default function ProjectGallery({ images, projectName }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + 1) % images.length;
    });
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  const activeImage = lightboxIndex !== null ? images[lightboxIndex] : null;

  return (
    <>
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
        }}
      >
        {images.map((image, index) => (
          <Box
            key={image.id}
            component="button"
            type="button"
            aria-label={`Ver imagem ${index + 1} em tela cheia`}
            onClick={() => setLightboxIndex(index)}
            sx={{
              position: "relative",
              p: 0,
              border: "1px solid rgba(0, 187, 240, 0.12)",
              borderRadius: 2,
              overflow: "hidden",
              cursor: "pointer",
              bgcolor: "transparent",
              boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
              transition:
                "border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease",
              "&:hover": {
                borderColor: "rgba(0, 187, 240, 0.5)",
                boxShadow: `0 14px 40px rgba(0,0,0,0.38), 0 0 28px ${ACCENT}28`,
                transform: "translateY(-3px)",
                "& .gallery-thumb": {
                  transform: "scale(1.06)",
                  filter: "brightness(0.72)",
                },
                "& .gallery-overlay": {
                  opacity: 1,
                },
                "& .gallery-zoom-icon": {
                  opacity: 1,
                  transform: "translate(-50%, -50%) scale(1)",
                },
              },
            }}
          >
            <Box
              component="img"
              className="gallery-thumb"
              src={image.url}
              alt={`${projectName} — imagem ${image.sortOrder + 1}`}
              sx={{
                width: "100%",
                aspectRatio: "16 / 10",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.45s ease, filter 0.35s ease",
              }}
            />
            <Box
              className="gallery-overlay"
              sx={{
                position: "absolute",
                inset: 0,
                bgcolor: "rgba(6, 6, 8, 0.35)",
                opacity: 0,
                transition: "opacity 0.35s ease",
                pointerEvents: "none",
              }}
            />
            <Box
              className="gallery-zoom-icon"
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) scale(0.85)",
                opacity: 0,
                width: 52,
                height: 52,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(6, 6, 8, 0.75)",
                border: `1px solid ${ACCENT}66`,
                color: ACCENT,
                boxShadow: `0 0 20px ${ACCENT}40`,
                transition: "opacity 0.35s ease, transform 0.35s ease",
                pointerEvents: "none",
              }}
            >
              <ZoomInIcon sx={{ fontSize: 26 }} />
            </Box>
          </Box>
        ))}
      </Box>

      <Dialog
        open={lightboxIndex !== null}
        onClose={closeLightbox}
        fullScreen
        PaperProps={{
          sx: {
            bgcolor: "rgba(4, 4, 6, 0.98)",
            backgroundImage: "none",
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: { xs: 2, md: 3 },
              py: 2,
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <Typography
              sx={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "0.9rem",
                fontWeight: 500,
              }}
            >
              {projectName}
              {lightboxIndex !== null && images.length > 1 && (
                <Box component="span" sx={{ color: "rgba(255,255,255,0.4)", ml: 1.5 }}>
                  {lightboxIndex + 1} / {images.length}
                </Box>
              )}
            </Typography>
            <IconButton
              onClick={closeLightbox}
              aria-label="Fechar visualização"
              sx={{
                color: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(255,255,255,0.1)",
                "&:hover": {
                  color: ACCENT,
                  borderColor: `${ACCENT}55`,
                  bgcolor: "rgba(0, 187, 240, 0.08)",
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              px: { xs: 2, md: 6 },
              py: { xs: 2, md: 4 },
            }}
            onClick={closeLightbox}
          >
            {activeImage && (
              <Box
                component="img"
                src={activeImage.url}
                alt={`${projectName} — imagem ${activeImage.sortOrder + 1}`}
                onClick={(event) => event.stopPropagation()}
                sx={{
                  maxWidth: "100%",
                  maxHeight: "calc(100vh - 120px)",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  borderRadius: 1,
                  boxShadow: "0 24px 80px rgba(0,0,0,0.55)",
                }}
              />
            )}

            {images.length > 1 && (
              <>
                <IconButton
                  onClick={(event) => {
                    event.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Imagem anterior"
                  sx={{
                    position: "absolute",
                    left: { xs: 8, md: 24 },
                    color: "white",
                    bgcolor: "rgba(6, 6, 8, 0.7)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    "&:hover": {
                      bgcolor: "rgba(0, 187, 240, 0.15)",
                      borderColor: `${ACCENT}55`,
                      color: ACCENT,
                    },
                  }}
                >
                  <ChevronLeftIcon />
                </IconButton>
                <IconButton
                  onClick={(event) => {
                    event.stopPropagation();
                    goNext();
                  }}
                  aria-label="Próxima imagem"
                  sx={{
                    position: "absolute",
                    right: { xs: 8, md: 24 },
                    color: "white",
                    bgcolor: "rgba(6, 6, 8, 0.7)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    "&:hover": {
                      bgcolor: "rgba(0, 187, 240, 0.15)",
                      borderColor: `${ACCENT}55`,
                      color: ACCENT,
                    },
                  }}
                >
                  <ChevronRightIcon />
                </IconButton>
              </>
            )}
          </Box>
        </Box>
      </Dialog>
    </>
  );
}
