import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  Stack,
  Alert,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import api from "../../actions/axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [resetLink, setResetLink] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    setResetLink("");

    try {
      const res = await api.post("/auth/forgot-password", { email }); // Match your auth route prefix
      setMessage(res.data.message);
      if (res.data.resetUrl) setResetLink(res.data.resetUrl);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to process password reset."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 76px)",
        bgcolor: "#FAFAFA",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 3,
        py: 6,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 440,
          p: { xs: 3.5, sm: 4.5 },
          borderRadius: 4,
          bgcolor: "#FFFFFF",
          border: "1px solid rgba(15, 23, 42, 0.08)",
        }}
      >
        <Button
          component={Link}
          to="/login"
          startIcon={<ArrowBackIcon fontSize="small" />}
          sx={{ color: "#64748B", fontWeight: 700, px: 0, mb: 2 }}
        >
          Back to sign in
        </Button>

        <Typography variant="h4" fontWeight={800} color="#0F172A" mb={1}>
          Reset password
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3.5}>
          Enter the email linked to your Propex account and we will send you a
          password reset link.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
            {error}
          </Alert>
        )}

        {message && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2.5 }}>
            {message}
            {resetLink && (
              <Box mt={1}>
                <a
                  href={resetLink}
                  style={{ color: "#0369A1", fontWeight: 700 }}
                >
                  Click here to set a new password
                </a>
              </Box>
            )}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField
              label="Email Address"
              type="email"
              fullWidth
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon sx={{ color: "#64748B", fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={loading}
              sx={{ py: 1.45, fontWeight: 700 }}
            >
              {loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Send reset link"
              )}
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default ForgotPassword;