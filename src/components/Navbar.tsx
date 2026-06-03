
import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Container,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import logo from '../assets/RSI-LOGO.png';

export const NAVBAR_HEIGHT = 64;

const pages = [
  { name: 'Início', path: '/' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Soluções', path: '/solucoes' },
  { name: 'Projetos', path: '/projetos' },
  { name: 'Clientes', path: '/clientes' },
  { name: 'Contato', path: '/contato' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      component={motion.div}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      sx={{
        height: NAVBAR_HEIGHT,
        justifyContent: 'center',
        bgcolor: scrolled ? 'rgba(0, 0, 0, 0.82)' : 'rgba(0, 0, 0, 0.55)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: scrolled
          ? '1px solid rgba(0, 187, 240, 0.12)'
          : '1px solid rgba(255, 255, 255, 0.06)',
        boxShadow: scrolled ? '0 4px 24px rgba(0, 0, 0, 0.4)' : 'none',
        transition: 'background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          display: 'flex',
          alignItems: 'center',
          height: '100%',
          px: { xs: 1.5, sm: 2, md: 3 },
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            width: '100%',
            minHeight: NAVBAR_HEIGHT,
            px: 0,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              mr: 2,
            }}
          >
            <RouterLink
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <Box
                component="img"
                src={logo}
                alt="RSI Engenharia Logo"
                sx={{
                  height: 44,
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </RouterLink>
          </Box>

          <Box
            sx={{
              display: { xs: 'flex', md: 'none' },
              alignItems: 'center',
              flexGrow: 0,
            }}
          >
            <IconButton
              size="medium"
              aria-label="menu"
              onClick={() => setMobileOpen(true)}
              sx={{ color: 'white', mr: 0.5 }}
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="left"
              open={mobileOpen}
              onClose={() => setMobileOpen(false)}
              sx={{
                '& .MuiDrawer-paper': {
                  boxSizing: 'border-box',
                  width: 260,
                  bgcolor: 'rgba(6, 6, 8, 0.97)',
                  backdropFilter: 'blur(20px)',
                  borderRight: '1px solid rgba(0, 187, 240, 0.1)',
                },
              }}
            >
              <Box sx={{ pt: 3, pb: 2, px: 1 }}>
                <Box
                  component="img"
                  src={logo}
                  alt="RSI Engenharia Logo"
                  sx={{ height: 40, width: 'auto', mb: 2, ml: 1 }}
                />
                <List>
                  {pages.map((page, index) => (
                    <ListItem key={page.name} disablePadding>
                      <ListItemButton
                        component={RouterLink}
                        to={page.path}
                        onClick={() => setMobileOpen(false)}
                        sx={{
                          borderRadius: 1,
                          mx: 0.5,
                          '&:hover': { bgcolor: 'rgba(0, 187, 240, 0.08)' },
                        }}
                      >
                        <ListItemText
                          primary={page.name}
                          primaryTypographyProps={{
                            fontSize: '0.95rem',
                            fontWeight: 500,
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Drawer>
          </Box>

          <RouterLink to="/" style={{ textDecoration: 'none' }}>
            <Box
              component="img"
              src={logo}
              alt="RSI Engenharia Logo"
              sx={{
                display: { xs: 'flex', md: 'none' },
                height: 38,
                width: 'auto',
                objectFit: 'contain',
              }}
            />
          </RouterLink>

          <Box
            sx={{
              flexGrow: 0,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.name}
                component={RouterLink}
                to={page.path}
                sx={{
                  color: 'rgba(255, 255, 255, 0.88)',
                  display: 'block',
                  px: 1.75,
                  py: 0.75,
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 4,
                    left: '50%',
                    transform: 'translateX(-50%) scaleX(0)',
                    width: '60%',
                    height: 2,
                    bgcolor: '#00bbf0',
                    borderRadius: 1,
                    transition: 'transform 0.25s ease',
                  },
                  '&:hover': {
                    color: '#00bbf0',
                    bgcolor: 'transparent',
                    '&::after': {
                      transform: 'translateX(-50%) scaleX(1)',
                    },
                  },
                }}
              >
                {page.name}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
