import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  Chip,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import { getMyListings, deleteListing } from "../../actions/listing.Action";

const MyListings = () => {
  const dispatch = useDispatch();
  const { myListings = [], loading, error, message } = useSelector(
    (state) => state.listing || {}
  );

  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(getMyListings());
    return () => {
      dispatch({ type: "CLEAR_LISTING_MESSAGES" });
    };
  }, [dispatch]);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    dispatch(deleteListing(deleteTarget._id));
    setDeleteTarget(null);
  };

  return (
    <Box sx={{ bgcolor: "#FAFAFA", minHeight: "100vh", pb: 10 }}>
      {/* --- ARCHITECTURAL HEADER --- */}
      <Box
        sx={{
          bgcolor: "#0F172A",
          color: "#F8FAFC",
          pt: { xs: 5, md: 7 },
          pb: { xs: 8, md: 10 },
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2.5}
          >
            <Box>
              <Chip
                label="PORTFOLIO MANAGEMENT"
                size="small"
                sx={{
                  bgcolor: "rgba(56, 189, 248, 0.12)",
                  color: "#38BDF8",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  letterSpacing: "0.06em",
                  borderRadius: "6px",
                  mb: 1.5,
                }}
              />
              <Typography
                variant="h3"
                fontWeight={800}
                sx={{
                  fontSize: { xs: "1.9rem", md: "2.5rem" },
                  letterSpacing: "-0.025em",
                }}
              >
                My Property Listings
              </Typography>
              <Typography variant="body2" sx={{ color: "#94A3B8", mt: 0.75 }}>
                Manage, update, or remove properties you have published on
                Propex.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/create-listing"
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                px: 3,
                py: 1.3,
                fontWeight: 700,
                bgcolor: "#0284C7",
                "&:hover": { bgcolor: "#0369A1" },
              }}
            >
              Add New Property
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* --- LISTINGS CONTENT --- */}
      <Container maxWidth="lg" sx={{ mt: -4 }}>
        {message && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2.5 }}>
            {message}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
            {error}
          </Alert>
        )}

        {loading && myListings.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 8,
              borderRadius: 4,
              textAlign: "center",
              border: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            <CircularProgress size={32} />
            <Typography variant="body2" color="text.secondary" mt={2}>
              Loading your properties...
            </Typography>
          </Paper>
        ) : myListings.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 5, md: 8 },
              borderRadius: 4,
              textAlign: "center",
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "16px",
                bgcolor: "#F1F5F9",
                color: "#0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <HomeWorkOutlinedIcon fontSize="medium" />
            </Box>
            <Typography variant="h6" fontWeight={800} color="#0F172A" mb={1}>
              No properties listed yet
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              maxWidth={420}
              mx="auto"
              mb={3}
            >
              Publish your first property to connect directly with verified
              buyers and tenants via phone and WhatsApp.
            </Typography>
            <Button
              component={Link}
              to="/create-listing"
              variant="contained"
              startIcon={<AddIcon />}
              sx={{ px: 3.5, py: 1.3, fontWeight: 700 }}
            >
              Publish First Property
            </Button>
          </Paper>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 3,
            }}
          >
            {myListings.map((home) => {
              const coverImage =
                home.image ||
                home.images?.[0]?.img ||
                "/pexels-artbovich-7031407.jpg";

              return (
                <Paper
                  key={home._id}
                  elevation={0}
                  sx={{
                    borderRadius: 3.5,
                    overflow: "hidden",
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(15, 23, 42, 0.08)",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      boxShadow: "0 16px 32px -12px rgba(15, 23, 42, 0.12)",
                    },
                  }}
                >
                  {/* Thumbnail */}
                  <Box sx={{ position: "relative", height: 195 }}>
                    <Box
                      component="img"
                      src={coverImage}
                      alt={home.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ position: "absolute", top: 12, left: 12 }}
                    >
                      <Chip
                        label={home.category === "sale" ? "For Sale" : "For Rent"}
                        size="small"
                        sx={{
                          bgcolor: "#0F172A",
                          color: "#FFFFFF",
                          fontWeight: 700,
                          fontSize: "0.72rem",
                        }}
                      />
                      {home.propertyType && (
                        <Chip
                          label={home.propertyType}
                          size="small"
                          sx={{
                            bgcolor: "rgba(255, 255, 255, 0.92)",
                            color: "#0F172A",
                            fontWeight: 700,
                            fontSize: "0.72rem",
                          }}
                        />
                      )}
                    </Stack>
                  </Box>

                  {/* Body */}
                  <Box sx={{ p: 2.5, flexGrow: 1 }}>
                    <Typography
                      variant="h6"
                      fontWeight={800}
                      color="#0284C7"
                      sx={{ mb: 0.5 }}
                    >
                      ₦{Number(home.price || 0).toLocaleString()}
                    </Typography>

                    <Typography
                      variant="subtitle1"
                      fontWeight={700}
                      color="#0F172A"
                      noWrap
                      sx={{ mb: 0.75 }}
                    >
                      {home.title}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={0.5}
                      alignItems="center"
                      color="text.secondary"
                    >
                      <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
                      <Typography variant="caption" noWrap>
                        {[home.address, home.location].filter(Boolean).join(", ")}
                      </Typography>
                    </Stack>
                  </Box>

                  <Divider />

                  {/* Action Footer */}
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ p: 1.75, bgcolor: "#F8FAFC" }}
                  >
                    <Button
                      component={Link}
                      to={`/property/${home._id}`}
                      size="small"
                      variant="outlined"
                      startIcon={<VisibilityOutlinedIcon fontSize="small" />}
                      sx={{
                        flex: 1,
                        fontWeight: 700,
                        borderColor: "rgba(15, 23, 42, 0.16)",
                        color: "#0F172A",
                      }}
                    >
                      View
                    </Button>

                    <Button
                      component={Link}
                      to={`/edit-listing/${home._id}`}
                      size="small"
                      variant="outlined"
                      startIcon={<EditOutlinedIcon fontSize="small" />}
                      sx={{
                        flex: 1,
                        fontWeight: 700,
                        borderColor: "rgba(2, 132, 199, 0.35)",
                        color: "#0284C7",
                      }}
                    >
                      Edit
                    </Button>

                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteOutlineIcon fontSize="small" />}
                      onClick={() => setDeleteTarget(home)}
                      sx={{ flex: 1, fontWeight: 700 }}
                    >
                      Delete
                    </Button>
                  </Stack>
                </Paper>
              );
            })}
          </Box>
        )}
      </Container>

      {/* --- DELETE CONFIRMATION DIALOG --- */}
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle fontWeight={800}>Delete Property Listing?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently remove{" "}
            <strong>{deleteTarget?.title}</strong>? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button
            onClick={() => setDeleteTarget(null)}
            sx={{ color: "#64748B", fontWeight: 700 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            color="error"
            sx={{ fontWeight: 700 }}
          >
            Delete Property
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyListings;