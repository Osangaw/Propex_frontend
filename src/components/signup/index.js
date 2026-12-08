import React, { useState, useEffect } from "react";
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
  ToggleButtonGroup,
  ToggleButton,
  Collapse,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../../actions/auth.Action";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

const Signup = () => {
  const [role, setRole] = useState("user"); // "user" or "agent"
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth || {});

  const handleRoleChange = (event, newRole) => {
    if (newRole !== null) {
      setRole(newRole);
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const user = {
      name: `${firstName.trim()} ${lastName.trim()}`,
      email,
      password,
      phoneNumber,
      role,
      ...(role === "agent" && { agencyName }),
    };
    dispatch(signup(user));
  };

  useEffect(() => {
    if (auth?.message) {
      const timer = setTimeout(() => {
        navigate("/login", { state: { msg: auth.message } });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [auth?.message, navigate]);

  const autofillFix = {
    "& input:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
      WebkitTextFillColor: "#0F172A",
    },
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 76px)",
        width: "100%",
        bgcolor: "#FAFAFA",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1.1fr" },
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
          backgroundImage: `linear-gradient(180deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.94) 100%), url("/pexels-pixabay-221540.jpg")`,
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
            DIRECT PROPERTY NETWORK
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 440 }}>
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{ lineHeight: 1.15, letterSpacing: "-0.03em", mb: 2 }}
          >
            {role === "agent"
              ? "Showcase your portfolio to serious buyers."
              : "Discover verified homes across Nigeria."}
          </Typography>
          <Typography variant="body1" sx={{ color: "#CBD5E1", lineHeight: 1.7 }}>
            {role === "agent"
              ? "Create an agent account to publish verified residential or commercial listings and chat directly with prospective tenants."
              : "Create a free account to message verified property agents directly and schedule inspections with confidence."}
          </Typography>
        </Box>
      </Box>

      {/* --- RIGHT PANEL: REGISTRATION FORM --- */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 3, sm: 6 },
          py: { xs: 5, md: 7 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 460 }}>
          <Typography
            variant="h4"
            fontWeight={800}
            color="#0F172A"
            sx={{ letterSpacing: "-0.025em", mb: 1 }}
          >
            Create your account
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Select your account type below to get started.
          </Typography>

          {/* --- ROLE SWITCHER --- */}
          <ToggleButtonGroup
            value={role}
            exclusive
            onChange={handleRoleChange}
            fullWidth
            sx={{
              mb: 3.5,
              p: 0.5,
              bgcolor: "#F1F5F9",
              borderRadius: 3,
              border: "1px solid rgba(15, 23, 42, 0.08)",
              "& .MuiToggleButton-root": {
                border: "none",
                borderRadius: "10px !important",
                py: 1.1,
                fontWeight: 700,
                fontSize: "0.875rem",
                color: "#64748B",
                gap: 1,
                "&.Mui-selected": {
                  bgcolor: "#FFFFFF",
                  color: "#0F172A",
                  boxShadow: "0 2px 8px rgba(15, 23, 42, 0.08)",
                  "&:hover": { bgcolor: "#FFFFFF" },
                },
              },
            }}
          >
            <ToggleButton value="user">
              <PersonOutlineIcon fontSize="small" />
              Home Seeker
            </ToggleButton>
            <ToggleButton value="agent">
              <BusinessCenterOutlinedIcon fontSize="small" />
              Property Agent
            </ToggleButton>
          </ToggleButtonGroup>

          {auth?.error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
              {auth.error}
            </Alert>
          )}
          {auth?.message && (
            <Alert severity="success" sx={{ mb: 3, borderRadius: 2.5 }}>
              {auth.message}. Redirecting to sign in...
            </Alert>
          )}

          <Box component="form" onSubmit={handleSignup}>
            <Stack spacing={2.25}>
              {/* First & Last Name */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <TextField
                  label="First Name"
                  fullWidth
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  sx={autofillFix}
                />
                <TextField
                  label="Last Name"
                  fullWidth
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  sx={autofillFix}
                />
              </Box>

              {/* Agent-Only Field */}
              <Collapse in={role === "agent"} unmountOnExit>
                <TextField
                  label="Agency / Company Name"
                  fullWidth
                  placeholder="e.g. Dans Prime Realty"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  required={role === "agent"}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <ApartmentOutlinedIcon sx={{ color: "#64748B", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={autofillFix}
                />
              </Collapse>

              {/* Phone Number */}
              <TextField
                label="Phone / WhatsApp Number"
                fullWidth
                placeholder="08012345678"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneOutlinedIcon sx={{ color: "#64748B", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={autofillFix}
              />

              {/* Email */}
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
                sx={autofillFix}
              />

              {/* Password */}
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
                sx={autofillFix}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={auth?.loading}
                sx={{
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  mt: 0.5,
                }}
              >
                {auth?.loading ? (
                  <CircularProgress size={22} color="inherit" />
                ) : role === "agent" ? (
                  "Create Agent Account"
                ) : (
                  "Create Account"
                )}
              </Button>

              <Divider sx={{ my: 0.5 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  ALREADY REGISTERED?
                </Typography>
              </Divider>

              <Button
                component={Link}
                to="/login"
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
                Sign in instead
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Signup;