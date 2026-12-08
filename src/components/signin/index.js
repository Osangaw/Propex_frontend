import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Stack,
  Alert,
  Divider,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";
import { login } from "../../actions/auth.Action";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const location = useLocation();
  const auth = useSelector((state) => state.auth || {});
  const redirectTo = location.state?.from || "/";

  const userLogin = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  if (auth.authenticate) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 76px)",
        width: "100%",
        bgcolor: "#FAFAFA",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1.05fr" },
      }}
    >
      {/* --- LEFT PANEL: ARCHITECTURAL VISUAL SHOWCASE (Desktop) --- */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: 6,
          color: "#FFFFFF",
          backgroundImage: `linear-gradient(180deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.92) 100%), url("/pexels-artbovich-7031407.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            bgcolor: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(10px)",
            px: 2,
            py: 0.8,
            borderRadius: "999px",
            width: "fit-content",
            border: "1px solid rgba(255, 255, 255, 0.18)",
          }}
        >
          <VerifiedUserOutlinedIcon sx={{ fontSize: 16, color: "#38BDF8" }} />
          <Typography variant="caption" fontWeight={700} letterSpacing="0.04em">
            VERIFIED REAL ESTATE PORTAL
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 440 }}>
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{ lineHeight: 1.15, letterSpacing: "-0.03em", mb: 2 }}
          >
            Direct access to verified luxury homes.
          </Typography>
          <Typography variant="body1" sx={{ color: "#CBD5E1", lineHeight: 1.7 }}>
            Sign in to manage property listings, connect directly with agents,
            and track inquiries in real time.
          </Typography>
        </Box>
      </Box>

      {/* --- RIGHT PANEL: CLEAN LOGIN FORM --- */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 3, sm: 6 },
          py: { xs: 6, md: 8 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 420 }}>
          <Typography
            variant="h4"
            fontWeight={800}
            color="#0F172A"
            sx={{ letterSpacing: "-0.025em", mb: 1 }}
          >
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Enter your credentials to access your Propex account.
          </Typography>

          {location.state?.msg && !auth.error && (
            <Alert severity="success" sx={{ mb: 3, borderRadius: 2.5 }}>
              {location.state.msg}
            </Alert>
          )}

          {auth.error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
              {auth.error}
            </Alert>
          )}

          <Box component="form" onSubmit={userLogin}>
            <Stack spacing={2.5}>
              <TextField
                label="Email Address"
                fullWidth
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon sx={{ color: "#64748B", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& input:-webkit-autofill": {
                    WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
                    WebkitTextFillColor: "#0F172A",
                  },
                }}
              />

              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: "#64748B", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        size="small"
                        aria-label="toggle password visibility"
                      >
                        {showPassword ? (
                          <VisibilityOffOutlinedIcon fontSize="small" />
                        ) : (
                          <VisibilityOutlinedIcon fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& input:-webkit-autofill": {
                    WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
                    WebkitTextFillColor: "#0F172A",
                  },
                }}
              />

              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: -1.5 }}>
                <Typography
                  component={Link}
                  to="/forgot-password"
                  variant="caption"
                  fontWeight={700}
                  sx={{
                    color: "#0284C7",
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  Forgot password?
                </Typography>
              </Box>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={auth.authenticating}
                sx={{
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  mt: 0.5,
                }}
              >
                {auth.authenticating ? (
                  <CircularProgress size={22} color="inherit" />
                ) : (
                  "Sign in"
                )}
              </Button>

              <Divider sx={{ my: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  NEW TO PROPEX.NG?
                </Typography>
              </Divider>

              <Button
                component={Link}
                to="/signup"
                variant="outlined"
                fullWidth
                sx={{
                  py: 1.25,
                  borderColor: "rgba(15, 23, 42, 0.16)",
                  color: "#0F172A",
                  fontWeight: 700,
                  "&:hover": {
                    borderColor: "#0F172A",
                    bgcolor: "rgba(15, 23, 42, 0.03)",
                  },
                }}
              >
                Create an account
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;