
import { Box, Typography, Button, Container } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { motion } from 'framer-motion';
import headerVideo from '../assets/header-video.mp4';
import Values from './Values';
import { NAVBAR_HEIGHT } from './Navbar';

const ACCENT = '#00bbf0';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.35,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  return (
    <Box
      sx={{
        position: 'relative',
        bgcolor: 'black',
        color: 'white',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: `${NAVBAR_HEIGHT}px`,
      }}
    >
      <Box
        component="video"
        muted
        autoPlay
        loop
        playsInline
        src={headerVideo}
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />

      {/* Gradient overlays for depth and readability */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          background: `
            linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.65) 100%),
            linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)
          `,
        }}
      />

      {/* Subtle accent glow */}
      <Box
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        sx={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: '50%',
          height: '60%',
          background: `radial-gradient(ellipse, rgba(0, 187, 240, 0.08) 0%, transparent 70%)`,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      <Box
        sx={{
          pb: 8,
          pt: { xs: 6, md: 8 },
          position: 'relative',
          zIndex: 10,
          minHeight: { xs: 'calc(100vh - 64px)', md: 'calc(100vh - 64px)' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <Container maxWidth="lg">
          <Box
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            sx={{ maxWidth: 780 }}
          >
            <Box
              component={motion.div}
              variants={itemVariants}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                mb: 2.5,
                px: 2,
                py: 0.75,
                borderRadius: '100px',
                border: '1px solid rgba(0, 187, 240, 0.35)',
                bgcolor: 'rgba(0, 187, 240, 0.08)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: ACCENT,
                  boxShadow: `0 0 8px ${ACCENT}`,
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontSize: { xs: '0.65rem', sm: '0.75rem' },
                  color: 'rgba(255,255,255,0.9)',
                }}
              >
                A solução completa em projetos para sua empresa
              </Typography>
            </Box>

            <Typography
              component={motion.h1}
              variants={itemVariants}
              sx={{
                fontWeight: 700,
                lineHeight: 1.08,
                mb: 3,
                fontSize: { xs: '2.25rem', sm: '3.25rem', md: '4rem' },
                letterSpacing: '-0.02em',
              }}
            >
              <Box component="span" sx={{ color: 'rgba(255,255,255,0.95)' }}>
                Energizando progresso
              </Box>
              <br />
              <Box component="span" sx={{ color: 'rgba(255,255,255,0.95)' }}>
                com enge
              </Box>
              <Box
                component="span"
                sx={{
                  background: `linear-gradient(135deg, ${ACCENT} 0%, #4dd4ff 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                nharia
              </Box>
            </Typography>

            <Box
              component={motion.div}
              variants={itemVariants}
              sx={{
                display: 'flex',
                gap: 2,
                alignItems: 'flex-start',
                mb: 4,
              }}
            >
              <Box
                sx={{
                  width: 3,
                  minHeight: 48,
                  borderRadius: 2,
                  bgcolor: ACCENT,
                  flexShrink: 0,
                  mt: 0.5,
                  boxShadow: `0 0 12px rgba(0, 187, 240, 0.4)`,
                }}
              />
              <Typography
                sx={{
                  maxWidth: 520,
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  fontWeight: 400,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.78)',
                }}
              >
                A RSI apresenta a seus clientes uma nova experiência relacionada a
                projetos. Com profissionais experientes e qualificados, elabora a
                melhor solução em projetos para você e seu bolso.
              </Typography>
            </Box>

            <Box component={motion.div} variants={itemVariants}>
              <Button
                variant="contained"
                size="large"
                onClick={() =>
                  window.open(
                    'https://api.whatsapp.com/send?phone=518191-1730&text=Olá, vim pelo site da RSI!',
                    '_blank'
                  )
                }
                endIcon={
                  <Box
                    component={motion.span}
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    sx={{ display: 'flex' }}
                  >
                    <ArrowForwardIcon />
                  </Box>
                }
                sx={{
                  px: 3.5,
                  py: 1.5,
                  borderRadius: '8px',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  bgcolor: '#0D47A1',
                  boxShadow: '0 4px 20px rgba(13, 71, 161, 0.4)',
                  '&:hover': {
                    bgcolor: ACCENT,
                    color: 'black',
                    boxShadow: `0 8px 32px rgba(0, 187, 240, 0.35)`,
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                Solicite seu orçamento
              </Button>
            </Box>
          </Box>
        </Container>

        <Box component={motion.div} variants={itemVariants} initial="hidden" animate="visible">
          <Values />
        </Box>
      </Box>

      {/* Scroll indicator */}
      <Box
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        sx={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0.5,
          color: 'rgba(255,255,255,0.4)',
        }}
      >
        <Typography variant="caption" sx={{ letterSpacing: '0.15em', fontSize: '0.65rem' }}>
          SCROLL
        </Typography>
        <Box
          component={motion.div}
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <KeyboardArrowDownIcon sx={{ fontSize: 20 }} />
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;
