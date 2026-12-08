import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Chip,
  Button,
  Alert,
} from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AddHomeWorkOutlinedIcon from "@mui/icons-material/AddHomeWorkOutlined";
import AllHomes from "../allhomes";

const PropertiesPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState(location.state?.msg || "");

  // Clear router state after reading so refreshing doesn't re-trigger the banner
  useEffect(() => {
    if (location.state?.msg) {
      setSuccessMsg(location.state.msg);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  return (
    <Box sx={{ bgcolor: "#FAFAFA", minHeight: "100vh", overflowX: "hidden" }}>
      {/* --- ARCHITECTURAL DIRECTORY HEADER --- */}
      <Box
        sx={{
          bgcolor: "#0F172A",
          color: "#F8FAFC",
          pt: { xs: 6, md: 8 },
          pb: { xs: 7, md: 9 },
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(2, 132, 199, 0.22) 0%, rgba(15, 23, 42, 0) 50%)",
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "flex-end" }}
            spacing={3}
          >
            <Box sx={{ maxWidth: 660 }}>
              <Chip
                icon={
                  <VerifiedUserOutlinedIcon
                    sx={{ fontSize: 15, color: "#38BDF8 !important" }}
                  />
                }
                label="VERIFIED PROPERTY DIRECTORY"
                size="small"
                sx={{
                  bgcolor: "rgba(56, 189, 248, 0.12)",
                  color: "#38BDF8",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  letterSpacing: "0.06em",
                  borderRadius: "6px",
                  mb: 2,
                }}
              />

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2.25rem", sm: "2.85rem", md: "3.4rem" },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                  mb: 1.5,
                }}
              >
                Explore Properties
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#94A3B8",
                  fontSize: { xs: "1rem", md: "1.1rem" },
                  lineHeight: 1.65,
                }}
              >
                Browse verified residential and commercial listings across Jos,
                Abuja, and Lagos—with direct access to vetted agents.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/create-listing"
              variant="contained"
              startIcon={<AddHomeWorkOutlinedIcon fontSize="small" />}
              sx={{
                bgcolor: "#0284C7",
                color: "#FFFFFF",
                fontWeight: 700,
                px: 3,
                py: 1.3,
                borderRadius: "10px",
                whiteSpace: "nowrap",
                "&:hover": { bgcolor: "#0369A1" },
              }}
            >
              List a Property
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* --- LISTINGS GRID SECTION --- */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        {successMsg && (
          <Alert
            severity="success"
            onClose={() => setSuccessMsg("")}
            sx={{ mb: 4, borderRadius: 2.5 }}
          >
            {successMsg}
          </Alert>
        )}

        <AllHomes />
      </Container>
    </Box>
  );
};

export default PropertiesPage;