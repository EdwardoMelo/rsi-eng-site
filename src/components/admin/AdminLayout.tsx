import { Outlet, NavLink, Link as RouterLink, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import FolderIcon from "@mui/icons-material/Folder";
import BusinessIcon from "@mui/icons-material/Business";
import MenuIcon from "@mui/icons-material/Menu";
import RateReviewIcon from "@mui/icons-material/RateReview";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const ACCENT = "#00bbf0";
const DRAWER_WIDTH = 260;

const navItems = [
  { to: "/admin/projects", label: "Projetos", icon: FolderIcon },
  { to: "/admin/clients", label: "Clientes", icon: BusinessIcon },
  { to: "/admin/feedbacks", label: "Depoimentos", icon: RateReviewIcon },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ p: 3, borderBottom: "1px solid rgba(0, 187, 240, 0.12)" }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: ACCENT }}>
          RSI Admin
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {user?.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {user?.role}
        </Typography>
      </Box>

      <List sx={{ flex: 1, px: 1.5, py: 2 }}>
        {navItems.map(({ to, label, icon: Icon, disabled }) => (
          <ListItemButton
            key={to}
            component={disabled ? "div" : NavLink}
            to={disabled ? undefined : to}
            disabled={disabled}
            onClick={() => setMobileOpen(false)}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              "&.active": {
                bgcolor: "rgba(0, 187, 240, 0.12)",
                color: ACCENT,
                "& .MuiListItemIcon-root": { color: ACCENT },
              },
              "&.Mui-disabled": { opacity: 0.45 },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Icon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ p: 2, borderTop: "1px solid rgba(0, 187, 240, 0.12)" }}>
        <Button
          component={RouterLink}
          to="/"
          fullWidth
          variant="outlined"
          startIcon={<HomeOutlinedIcon />}
          onClick={() => setMobileOpen(false)}
          sx={{
            mb: 1,
            py: 1,
            borderColor: "rgba(0, 187, 240, 0.4)",
            color: ACCENT,
            fontWeight: 600,
            "&:hover": {
              borderColor: ACCENT,
              bgcolor: "rgba(0, 187, 240, 0.1)",
            },
          }}
        >
          Voltar ao site
        </Button>
        <Button
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ color: ACCENT, justifyContent: "flex-start" }}
        >
          Sair
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#060608" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: { md: "none" },
          bgcolor: "rgba(16, 19, 26, 0.95)",
          borderBottom: "1px solid rgba(0, 187, 240, 0.15)",
        }}
      >
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(true)}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 700, ml: 1 }}>
            RSI Admin
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? mobileOpen : true}
        onClose={() => setMobileOpen(false)}
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            bgcolor: "#10131a",
            borderRight: "1px solid rgba(0, 187, 240, 0.12)",
          },
        }}
      >
        {drawer}
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          pt: { xs: 8, md: 0 },
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 3, md: 4 } }}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
}
