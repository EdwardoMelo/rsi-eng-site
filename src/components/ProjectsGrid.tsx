import { Box, Container, Skeleton, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import ProjectGridCard from "./ProjectGridCard";
import projectsService from "@/services/projectsService";

type ProjectsGridProps = {
  limit?: number;
};

export default function ProjectsGrid({ limit }: ProjectsGridProps) {
  const { data: projects = [], isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: projectsService.fetchProjects,
  });

  const visibleProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <Box>
      {isLoading && (
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "grid",
              gap: { xs: 2.5, md: 3 },
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
                lg: "repeat(5, 1fr)",
                xl: "repeat(6, 1fr)",
              },
            }}
          >
            {Array.from({ length: limit ?? 8 }).map((_, index) => (
              <Skeleton
                key={index}
                variant="rectangular"
                sx={{ aspectRatio: "4 / 5", bgcolor: "rgba(255,255,255,0.06)" }}
              />
            ))}
          </Box>
        </Container>
      )}

      {isError && (
        <Typography sx={{ color: "rgba(255,255,255,0.7)", textAlign: "center", py: 8 }}>
          Não foi possível carregar os projetos no momento.
        </Typography>
      )}

      {!isLoading && !isError && visibleProjects.length === 0 && (
        <Typography sx={{ color: "rgba(255,255,255,0.7)", textAlign: "center", py: 8 }}>
          Nenhum projeto cadastrado ainda.
        </Typography>
      )}

      {!isLoading && !isError && visibleProjects.length > 0 && (
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "grid",
              gap: { xs: 2.5, md: 3 },
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
                lg: "repeat(5, 1fr)",
                xl: "repeat(6, 1fr)",
              },
            }}
          >
            {visibleProjects.map((project, index) => (
              <ProjectGridCard key={project.id} project={project} index={index} />
            ))}
          </Box>
        </Container>
      )}
    </Box>
  );
}
