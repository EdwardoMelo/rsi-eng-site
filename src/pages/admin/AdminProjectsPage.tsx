import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import PhotoLibraryOutlinedIcon from "@mui/icons-material/PhotoLibraryOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { formatProjectDate, slugify, toInputDate } from "@/lib/projectUtils";
import firebaseService from "@/services/firebaseService";
import projectsService, { type Project } from "@/services/projectsService";
import ProjectGalleryManager from "@/components/admin/ProjectGalleryManager";

const ACCENT = "#00bbf0";

type FormState = {
  name: string;
  description: string;
  conclusionDate: string;
  imagePreview: string;
  imageFile: File | null;
};

const emptyForm = (): FormState => ({
  name: "",
  description: "",
  conclusionDate: new Date().toISOString().slice(0, 10),
  imagePreview: "",
  imageFile: null,
});

export default function AdminProjectsPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);

  const { data: projects = [], isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: projectsService.fetchProjects,
  });

  const deleteMutation = useMutation({
    mutationFn: projectsService.deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Projeto excluído.");
      setDeleteTarget(null);
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const filteredProjects = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return projects;

    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(term) ||
        project.description.toLowerCase().includes(term),
    );
  }, [projects, search]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm());
    setDialogOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    setForm({
      name: project.name,
      description: project.description,
      conclusionDate: toInputDate(project.conclusionDate),
      imagePreview: project.image,
      imageFile: null,
    });
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (submitting) return;
    setDialogOpen(false);
    setEditing(null);
    setForm(emptyForm());
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Selecione um arquivo de imagem.");
      return;
    }

    setForm((current) => ({
      ...current,
      imageFile: file,
      imagePreview: URL.createObjectURL(file),
    }));
  };

  const resolveImageUrl = async (): Promise<string> => {
    if (form.imageFile) {
      const extension = form.imageFile.name.split(".").pop() || "jpg";
      const slug = slugify(form.name || "projeto");
      const path = `projects/${slug}/cover-${Date.now()}.${extension}`;
      return firebaseService.uploadFile({ path, file: form.imageFile });
    }

    if (form.imagePreview) {
      return form.imagePreview;
    }

    throw new Error("Selecione uma imagem de capa para o projeto.");
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.description.trim() || !form.conclusionDate) {
      toast.error("Preencha nome, descrição e data de conclusão.");
      return;
    }

    setSubmitting(true);

    try {
      const image = await resolveImageUrl();
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        conclusionDate: form.conclusionDate,
        image,
      };

      if (editing) {
        await projectsService.updateProject(editing.id, payload);
        toast.success("Projeto atualizado.");
      } else {
        await projectsService.createProject(payload);
        toast.success("Projeto criado.");
      }

      queryClient.invalidateQueries({ queryKey: ["projects"] });
      closeDialog();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar projeto.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
            Projetos
          </Typography>
          <Typography color="text.secondary">
            Gerencie o portfólio exibido no site. {projects.length} projeto(s) cadastrado(s).
          </Typography>
        </Box>

        {isAdmin && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreate}
            sx={{ bgcolor: ACCENT, color: "#060608", "&:hover": { bgcolor: "#0099cc" } }}
          >
            Novo projeto
          </Button>
        )}
      </Stack>

      <TextField
        fullWidth
        placeholder="Buscar por nome ou descrição..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
      />

      {!isAdmin && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Seu perfil é <strong>viewer</strong> — você pode visualizar, mas não editar projetos.
        </Alert>
      )}

      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress sx={{ color: ACCENT }} />
        </Box>
      )}

      {isError && (
        <Alert severity="error">Não foi possível carregar os projetos.</Alert>
      )}

      {!isLoading && !isError && filteredProjects.length === 0 && (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
            border: "1px dashed rgba(0, 187, 240, 0.25)",
            bgcolor: "rgba(0, 187, 240, 0.03)",
          }}
        >
          <Typography variant="h6" sx={{ mb: 1 }}>
            Nenhum projeto encontrado
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {search
              ? "Tente outro termo de busca."
              : "Comece adicionando o primeiro projeto ao portfólio."}
          </Typography>
          {isAdmin && !search && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
              Criar primeiro projeto
            </Button>
          )}
        </Paper>
      )}

      {!isLoading && !isError && filteredProjects.length > 0 && (
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            borderRadius: 3,
            border: "1px solid rgba(0, 187, 240, 0.12)",
            overflow: "hidden",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "rgba(0, 187, 240, 0.06)" }}>
                <TableCell width={88}>Capa</TableCell>
                <TableCell>Projeto</TableCell>
                <TableCell width={180}>Conclusão</TableCell>
                {isAdmin && <TableCell width={160} align="right">Ações</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProjects.map((project) => (
                <TableRow key={project.id} hover>
                  <TableCell>
                    <Box
                      component="img"
                      src={project.image}
                      alt={project.name}
                      sx={{
                        width: 64,
                        height: 48,
                        objectFit: "cover",
                        borderRadius: 1.5,
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600, mb: 0.5 }}>
                      {project.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {project.description}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={formatProjectDate(project.conclusionDate)}
                      size="small"
                      sx={{ bgcolor: "rgba(0, 187, 240, 0.1)", color: ACCENT }}
                    />
                  </TableCell>
                  {isAdmin && (
                    <TableCell align="right">
                      <Tooltip title="Galeria de fotos">
                        <IconButton
                          onClick={() => setGalleryProject(project)}
                          sx={{ color: "rgba(255,255,255,0.75)" }}
                        >
                          <PhotoLibraryOutlinedIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Editar">
                        <IconButton onClick={() => openEdit(project)} sx={{ color: ACCENT }}>
                          <EditOutlinedIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Excluir">
                        <IconButton
                          onClick={() => setDeleteTarget(project)}
                          sx={{ color: "#ff6b6b" }}
                        >
                          <DeleteOutlineIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={dialogOpen} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? "Editar projeto" : "Novo projeto"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              label="Nome do projeto"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              fullWidth
              required
            />
            <TextField
              label="Descrição"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              fullWidth
              required
              multiline
              minRows={4}
            />
            <TextField
              label="Data de conclusão"
              type="date"
              value={form.conclusionDate}
              onChange={(event) =>
                setForm({ ...form, conclusionDate: event.target.value })
              }
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
            />

            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Imagem de capa
              </Typography>
              {form.imagePreview && (
                <Box
                  component="img"
                  src={form.imagePreview}
                  alt="Pré-visualização"
                  sx={{
                    width: "100%",
                    maxHeight: 220,
                    objectFit: "cover",
                    borderRadius: 2,
                    mb: 1.5,
                    border: "1px solid rgba(0, 187, 240, 0.2)",
                  }}
                />
              )}
              <Button variant="outlined" component="label" startIcon={<ImageOutlinedIcon />}>
                {form.imagePreview ? "Trocar imagem" : "Selecionar imagem"}
                <input hidden type="file" accept="image/*" onChange={handleImageChange} />
              </Button>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeDialog} disabled={submitting}>
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={submitting}
            sx={{ bgcolor: ACCENT, color: "#060608" }}
          >
            {submitting ? "Salvando..." : editing ? "Salvar alterações" : "Criar projeto"}
          </Button>
        </DialogActions>
      </Dialog>

      {galleryProject && (
        <ProjectGalleryManager
          projectId={galleryProject.id}
          projectName={galleryProject.name}
          open={Boolean(galleryProject)}
          onClose={() => setGalleryProject(null)}
        />
      )}

      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Excluir projeto?</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary">
            Esta ação remove <strong>{deleteTarget?.name}</strong> do site. A imagem no
            Firebase também será excluída.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>Cancelar</Button>
          <Button
            color="error"
            variant="contained"
            disabled={deleteMutation.isPending}
            onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
          >
            {deleteMutation.isPending ? "Excluindo..." : "Excluir"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
