import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { toast } from "sonner";
import { slugify } from "@/lib/projectUtils";
import firebaseService from "@/services/firebaseService";
import projectsService, { type ProjectMedia } from "@/services/projectsService";

const ACCENT = "#00bbf0";

type ProjectGalleryManagerProps = {
  projectId: number;
  projectName: string;
  open: boolean;
  onClose: () => void;
};

export default function ProjectGalleryManager({
  projectId,
  projectName,
  open,
  onClose,
}: ProjectGalleryManagerProps) {
  const queryClient = useQueryClient();
  const [uploading, setUploading] = useState(false);

  const { data: project, isLoading, isError } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => projectsService.fetchProject(projectId),
    enabled: open && projectId > 0,
  });

  const images = project?.images ?? [];

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["project", projectId] });
    queryClient.invalidateQueries({ queryKey: ["projects"] });
  };

  const deleteMutation = useMutation({
    mutationFn: (imageId: number) => projectsService.deleteProjectImage(projectId, imageId),
    onSuccess: () => {
      invalidate();
      toast.success("Imagem removida da galeria.");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const reorderMutation = useMutation({
    mutationFn: (payload: { imageId: number; sortOrder: number }) =>
      projectsService.updateProjectImage(projectId, payload.imageId, {
        sortOrder: payload.sortOrder,
      }),
    onSuccess: () => invalidate(),
    onError: (error: Error) => toast.error(error.message),
  });

  const moveImage = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= images.length) return;

    const current = images[index];
    const target = images[targetIndex];

    try {
      await projectsService.updateProjectImage(projectId, current.id, {
        sortOrder: target.sortOrder,
      });
      await projectsService.updateProjectImage(projectId, target.id, {
        sortOrder: current.sortOrder,
      });
      invalidate();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao reordenar imagens.");
    }
  };

  const handleSortOrderBlur = (image: ProjectMedia, value: string) => {
    const sortOrder = Number(value);
    if (Number.isNaN(sortOrder) || sortOrder < 0 || sortOrder === image.sortOrder) return;

    reorderMutation.mutate({ imageId: image.id, sortOrder });
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (files.length === 0) return;

    const invalid = files.find((file) => !file.type.startsWith("image/"));
    if (invalid) {
      toast.error("Selecione apenas arquivos de imagem.");
      return;
    }

    setUploading(true);
    const slug = slugify(projectName || "projeto");
    let nextSortOrder = images.length;

    try {
      for (const file of files) {
        const extension = file.name.split(".").pop() || "jpg";
        const path = `projects/${slug}/gallery-${Date.now()}-${nextSortOrder}.${extension}`;
        const url = await firebaseService.uploadFile({ path, file });
        await projectsService.addProjectImage(projectId, {
          url,
          sortOrder: nextSortOrder,
        });
        nextSortOrder += 1;
      }

      invalidate();
      toast.success(
        files.length === 1 ? "Imagem adicionada à galeria." : `${files.length} imagens adicionadas.`,
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao enviar imagens.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Galeria — {projectName}</DialogTitle>
      <DialogContent>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Fotos complementares exibidas na página do projeto. A capa é gerenciada na edição
          principal.
        </Typography>

        <Button
          variant="outlined"
          component="label"
          startIcon={
            uploading ? <CircularProgress size={18} sx={{ color: ACCENT }} /> : <AddPhotoAlternateIcon />
          }
          disabled={uploading}
          sx={{ mb: 3 }}
        >
          {uploading ? "Enviando..." : "Adicionar fotos"}
          <input hidden type="file" accept="image/*" multiple onChange={handleUpload} />
        </Button>

        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress sx={{ color: ACCENT }} />
          </Box>
        )}

        {isError && (
          <Typography color="error.light">Não foi possível carregar a galeria.</Typography>
        )}

        {!isLoading && !isError && images.length === 0 && (
          <Box
            sx={{
              py: 6,
              textAlign: "center",
              borderRadius: 2,
              border: "1px dashed rgba(0, 187, 240, 0.25)",
              bgcolor: "rgba(0, 187, 240, 0.03)",
            }}
          >
            <Typography color="text.secondary">
              Nenhuma foto na galeria. Use o botão acima para adicionar.
            </Typography>
          </Box>
        )}

        {!isLoading && !isError && images.length > 0 && (
          <Stack spacing={2}>
            {images.map((image, index) => (
              <Stack
                key={image.id}
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems={{ xs: "stretch", sm: "center" }}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  border: "1px solid rgba(0, 187, 240, 0.12)",
                  bgcolor: "rgba(255,255,255,0.02)",
                }}
              >
                <Box
                  component="img"
                  src={image.url}
                  alt={`Galeria ${index + 1}`}
                  sx={{
                    width: { xs: "100%", sm: 160 },
                    height: 100,
                    objectFit: "cover",
                    borderRadius: 1.5,
                    border: "1px solid rgba(255,255,255,0.08)",
                    flexShrink: 0,
                  }}
                />

                <TextField
                  label="Ordem"
                  type="number"
                  size="small"
                  defaultValue={image.sortOrder}
                  key={`${image.id}-${image.sortOrder}`}
                  onBlur={(event) => handleSortOrderBlur(image, event.target.value)}
                  inputProps={{ min: 0 }}
                  sx={{ width: { xs: "100%", sm: 100 } }}
                />

                <Stack direction="row" spacing={0.5} sx={{ ml: { sm: "auto" } }}>
                  <Tooltip title="Subir">
                    <span>
                      <IconButton
                        size="small"
                        disabled={index === 0 || uploading}
                        onClick={() => moveImage(index, -1)}
                      >
                        <ArrowUpwardIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>
                  <Tooltip title="Descer">
                    <span>
                      <IconButton
                        size="small"
                        disabled={index === images.length - 1 || uploading}
                        onClick={() => moveImage(index, 1)}
                      >
                        <ArrowDownwardIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>
                  <Tooltip title="Excluir">
                    <IconButton
                      size="small"
                      sx={{ color: "#ff6b6b" }}
                      disabled={deleteMutation.isPending}
                      onClick={() => deleteMutation.mutate(image.id)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Stack>
            ))}
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}
