import { Box, Container, Typography, Button, Skeleton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { motion } from "framer-motion";
import { Link as RouterLink, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { formatProjectDate } from "@/lib/projectUtils";
import projectsService from "@/services/projectsService";

const ACCENT = "#00bbf0";
const WHATSAPP_BASE =
  "https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI! Tenho interesse no projeto: ";

function getVideoEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtube.com")) {
      const videoId = parsed.searchParams.get("v");
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    if (parsed.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${parsed.pathname.replace("/", "")}`;
    }
  } catch {
    return null;
  }

  return null;
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const projectId = Number(id);

  const { data: project, isLoading, isError } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => projectsService.fetchProject(projectId),
    enabled: Number.isFinite(projectId) && projectId > 0,
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#060608" }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, pt: `${64 + 24}px` }}>
        <Container maxWidth="lg" sx={{ mb: 3 }}>
          <Button
            component={RouterLink}
            to="/projetos"
            startIcon={<ArrowBackIcon />}
            sx={{ color: "rgba(255,255,255,0.7)", "&:hover": { color: ACCENT } }}
          >
            Voltar aos projetos
          </Button>
        </Container>

        {isLoading && (
          <Container maxWidth="md">
            <Skeleton
              variant="rounded"
              height={420}
              sx={{ mb: 4, bgcolor: "rgba(255,255,255,0.06)" }}
            />
            <Skeleton height={48} width="80%" sx={{ mb: 2, bgcolor: "rgba(255,255,255,0.06)" }} />
            <Skeleton height={24} width="40%" sx={{ mb: 4, bgcolor: "rgba(255,255,255,0.06)" }} />
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={index}
                height={18}
                sx={{ mb: 1.2, bgcolor: "rgba(255,255,255,0.06)" }}
              />
            ))}
          </Container>
        )}

        {isError && (
          <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Projeto não encontrado
            </Typography>
            <Button component={RouterLink} to="/projetos" variant="outlined" sx={{ color: ACCENT }}>
              Ver todos os projetos
            </Button>
          </Container>
        )}

        {project && (
          <>
            <Box
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              sx={{
                position: "relative",
                width: "100%",
                maxHeight: { xs: 320, md: 520 },
                overflow: "hidden",
                mb: { xs: 4, md: 6 },
              }}
            >
              <Box
                component="img"
                src={project.image}
                alt={project.name}
                sx={{
                  width: "100%",
                  height: { xs: 320, md: 520 },
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(6,6,8,0.15) 0%, rgba(6,6,8,0.55) 55%, #060608 100%)",
                }}
              />
            </Box>

            <Container maxWidth="md" sx={{ pb: { xs: 8, md: 10 } }}>
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: ACCENT, letterSpacing: "0.18em", fontWeight: 600 }}
                >
                  {formatProjectDate(project.conclusionDate)}
                </Typography>

                <Typography
                  component="h1"
                  sx={{
                    color: "white",
                    fontWeight: 700,
                    fontSize: { xs: "1.85rem", md: "2.6rem" },
                    lineHeight: 1.2,
                    mt: 1.5,
                    mb: 2,
                  }}
                >
                  {project.name}
                </Typography>

                <Box
                  sx={{
                    width: 72,
                    height: 3,
                    mb: 4,
                    borderRadius: 2,
                    background: `linear-gradient(90deg, ${ACCENT}, transparent)`,
                    boxShadow: `0 0 16px ${ACCENT}80`,
                  }}
                />

                <Typography
                  component="article"
                  sx={{
                    color: "rgba(255,255,255,0.78)",
                    fontSize: { xs: "1rem", md: "1.08rem" },
                    lineHeight: 1.9,
                    whiteSpace: "pre-line",
                    mb: 6,
                  }}
                >
                  {project.description}
                </Typography>
              </Box>

              {project.images.length > 0 && (
                <Box component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <Typography
                    variant="h5"
                    sx={{ color: "white", fontWeight: 700, mb: 1 }}
                  >
                    Galeria
                  </Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.55)", mb: 3 }}>
                    Imagens complementares deste projeto.
                  </Typography>

                  <Box
                    sx={{
                      display: "grid",
                      gap: 2,
                      gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                    }}
                  >
                    {project.images.map((image) => (
                      <Box
                        key={image.id}
                        component="img"
                        src={image.url}
                        alt={`${project.name} — imagem ${image.sortOrder + 1}`}
                        sx={{
                          width: "100%",
                          aspectRatio: "16 / 10",
                          objectFit: "cover",
                          borderRadius: 2,
                          border: "1px solid rgba(0, 187, 240, 0.12)",
                          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {project.videos.length > 0 && (
                <Box
                  component={motion.section}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  sx={{ mt: 6 }}
                >
                  <Typography variant="h5" sx={{ color: "white", fontWeight: 700, mb: 3 }}>
                    Vídeos
                  </Typography>

                  <Box sx={{ display: "grid", gap: 3 }}>
                    {project.videos.map((video) => {
                      const embedUrl = getVideoEmbedUrl(video.url);

                      return (
                        <Box
                          key={video.id}
                          sx={{
                            borderRadius: 2,
                            overflow: "hidden",
                            border: "1px solid rgba(0, 187, 240, 0.12)",
                            bgcolor: "rgba(255,255,255,0.02)",
                          }}
                        >
                          {embedUrl ? (
                            <Box
                              component="iframe"
                              src={embedUrl}
                              title={`${project.name} — vídeo`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              sx={{
                                width: "100%",
                                aspectRatio: "16 / 9",
                                border: 0,
                                display: "block",
                              }}
                            />
                          ) : (
                            <Box
                              component="video"
                              src={video.url}
                              controls
                              sx={{ width: "100%", display: "block" }}
                            />
                          )}
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              )}

              <Box
                sx={{
                  mt: 8,
                  p: { xs: 3, md: 4 },
                  borderRadius: 3,
                  textAlign: "center",
                  border: "1px solid rgba(0, 187, 240, 0.2)",
                  bgcolor: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(16px)",
                }}
              >
                <Typography variant="h6" sx={{ color: "white", fontWeight: 600, mb: 1.5 }}>
                  Quer um projeto como este?
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.65)", mb: 3 }}>
                  Fale com nossa equipe e receba uma proposta personalizada.
                </Typography>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() =>
                    window.open(`${WHATSAPP_BASE}${encodeURIComponent(project.name)}`, "_blank")
                  }
                  sx={{
                    bgcolor: ACCENT,
                    color: "#060608",
                    fontWeight: 700,
                    px: 4,
                    "&:hover": { bgcolor: "#4dd4ff" },
                  }}
                >
                  Solicitar orçamento
                </Button>
              </Box>
            </Container>
          </>
        )}
      </Box>

      <Footer />
    </Box>
  );
}
