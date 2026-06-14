import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Alert,
  Avatar,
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
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { slugify } from "@/lib/projectUtils";
import firebaseService from "@/services/firebaseService";
import feedbacksService, { type Feedback } from "@/services/feedbacksService";

const ACCENT = "#00bbf0";

type FormState = {
  name: string;
  company: string;
  description: string;
  sortOrder: string;
  imagePreview: string;
  imageFile: File | null;
};

const emptyForm = (): FormState => ({
  name: "",
  company: "",
  description: "",
  sortOrder: "0",
  imagePreview: "",
  imageFile: null,
});

export default function AdminFeedbacksPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Feedback | null>(null);
  const [editing, setEditing] = useState<Feedback | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const { data: feedbacks = [], isLoading, isError } = useQuery({
    queryKey: ["feedbacks"],
    queryFn: feedbacksService.fetchFeedbacks,
  });

  const deleteMutation = useMutation({
    mutationFn: feedbacksService.deleteFeedback,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feedbacks"] });
      toast.success("Depoimento excluído.");
      setDeleteTarget(null);
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const filteredFeedbacks = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return feedbacks;

    return feedbacks.filter(
      (feedback) =>
        feedback.name.toLowerCase().includes(term) ||
        feedback.company.toLowerCase().includes(term) ||
        feedback.description.toLowerCase().includes(term),
    );
  }, [feedbacks, search]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...emptyForm(),
      sortOrder: String(feedbacks.length + 1),
    });
    setDialogOpen(true);
  };

  const openEdit = (feedback: Feedback) => {
    setEditing(feedback);
    setForm({
      name: feedback.name,
      company: feedback.company,
      description: feedback.description,
      sortOrder: String(feedback.sortOrder),
      imagePreview: feedback.image,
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
      const slug = slugify(form.name || "depoimento");
      const path = `feedbacks/${slug}/avatar-${Date.now()}.${extension}`;
      return firebaseService.uploadFile({ path, file: form.imageFile });
    }

    if (form.imagePreview) {
      return form.imagePreview;
    }

    throw new Error("Selecione a foto do autor do depoimento.");
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.description.trim()) {
      toast.error("Preencha nome e depoimento.");
      return;
    }

    const sortOrder = Number(form.sortOrder);
    if (Number.isNaN(sortOrder) || sortOrder < 0) {
      toast.error("Informe uma ordem de exibição válida (0 ou maior).");
      return;
    }

    setSubmitting(true);

    try {
      const image = await resolveImageUrl();
      const payload = {
        name: form.name.trim(),
        company: form.company.trim(),
        description: form.description.trim(),
        image,
        sortOrder,
      };

      if (editing) {
        await feedbacksService.updateFeedback(editing.id, payload);
        toast.success("Depoimento atualizado.");
      } else {
        await feedbacksService.createFeedback(payload);
        toast.success("Depoimento criado.");
      }

      queryClient.invalidateQueries({ queryKey: ["feedbacks"] });
      closeDialog();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar depoimento.");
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
            Depoimentos
          </Typography>
          <Typography color="text.secondary">
            Gerencie os feedbacks exibidos no site. {feedbacks.length} depoimento(s)
            cadastrado(s).
          </Typography>
        </Box>

        {isAdmin && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreate}
            sx={{ bgcolor: ACCENT, color: "#060608", "&:hover": { bgcolor: "#0099cc" } }}
          >
            Novo depoimento
          </Button>
        )}
      </Stack>

      <TextField
        fullWidth
        placeholder="Buscar por nome, empresa ou texto..."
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
          Seu perfil é <strong>viewer</strong> — você pode visualizar, mas não editar
          depoimentos.
        </Alert>
      )}

      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress sx={{ color: ACCENT }} />
        </Box>
      )}

      {isError && <Alert severity="error">Não foi possível carregar os depoimentos.</Alert>}

      {!isLoading && !isError && filteredFeedbacks.length === 0 && (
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
            Nenhum depoimento encontrado
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {search
              ? "Tente outro termo de busca."
              : "Comece adicionando o primeiro depoimento de cliente."}
          </Typography>
          {isAdmin && !search && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
              Criar primeiro depoimento
            </Button>
          )}
        </Paper>
      )}

      {!isLoading && !isError && filteredFeedbacks.length > 0 && (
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
                <TableCell width={72}>Foto</TableCell>
                <TableCell>Autor</TableCell>
                <TableCell>Depoimento</TableCell>
                <TableCell width={100}>Ordem</TableCell>
                {isAdmin && <TableCell width={120} align="right">Ações</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredFeedbacks.map((feedback) => (
                <TableRow key={feedback.id} hover>
                  <TableCell>
                    <Avatar src={feedback.image} alt={feedback.name} sx={{ width: 44, height: 44 }} />
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600 }}>{feedback.name}</Typography>
                    {feedback.company && (
                      <Typography variant="body2" color="text.secondary">
                        {feedback.company}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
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
                      {feedback.description}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={feedback.sortOrder}
                      size="small"
                      sx={{ bgcolor: "rgba(0, 187, 240, 0.1)", color: ACCENT }}
                    />
                  </TableCell>
                  {isAdmin && (
                    <TableCell align="right">
                      <Tooltip title="Editar">
                        <IconButton onClick={() => openEdit(feedback)} sx={{ color: ACCENT }}>
                          <EditOutlinedIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Excluir">
                        <IconButton
                          onClick={() => setDeleteTarget(feedback)}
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
        <DialogTitle>{editing ? "Editar depoimento" : "Novo depoimento"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              label="Nome do autor"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              fullWidth
              required
            />
            <TextField
              label="Empresa / cargo"
              value={form.company}
              onChange={(event) => setForm({ ...form, company: event.target.value })}
              fullWidth
              placeholder="Ex.: Paysage Corpal"
            />
            <TextField
              label="Depoimento"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              fullWidth
              required
              multiline
              minRows={4}
            />
            <TextField
              label="Ordem de exibição"
              type="number"
              value={form.sortOrder}
              onChange={(event) => setForm({ ...form, sortOrder: event.target.value })}
              fullWidth
              required
              inputProps={{ min: 0 }}
              helperText="Menor número aparece primeiro no carrossel."
            />

            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Foto do autor
              </Typography>
              {form.imagePreview && (
                <Avatar
                  src={form.imagePreview}
                  alt="Pré-visualização"
                  sx={{ width: 88, height: 88, mb: 1.5, border: "2px solid rgba(0, 187, 240, 0.3)" }}
                />
              )}
              <Button variant="outlined" component="label" startIcon={<ImageOutlinedIcon />}>
                {form.imagePreview ? "Trocar foto" : "Selecionar foto"}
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
            {submitting ? "Salvando..." : editing ? "Salvar alterações" : "Criar depoimento"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Excluir depoimento?</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary">
            Esta ação remove o depoimento de <strong>{deleteTarget?.name}</strong>. A foto no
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
