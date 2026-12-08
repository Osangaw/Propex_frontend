import React, { useEffect } from "react";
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
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import { getBookmarks } from "../../actions/listing.Action";
import BookmarkButton from "../bookmark"; 

const SavedListings = () => {
  const dispatch = useDispatch();
  const { bookmarks = [], loading, error, message } = useSelector(
    (state) => state.listing || {}
  );

  useEffect(() => {
    dispatch(getBookmarks());
    return () => {
      dispatch({ type: "CLEAR_LISTING_MESSAGES" });
    };
  }, [dispatch]);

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
                label="SAVED COLLECTION"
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
                Bookmarked Properties
              </Typography>
              <Typography variant="body2" sx={{ color: "#94A3B8", mt: 0.75 }}>
                Compare your shortlisted homes and contact agents directly when
                you are ready.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/properties"
              variant="contained"
              startIcon={<ExploreOutlinedIcon />}
              sx={{
                px: 3,
                py: 1.3,
                fontWeight: 700,
                bgcolor: "#0284C7",
                "&:hover": { bgcolor: "#0369A1" },
              }}
            >
              Explore More Homes
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* --- SAVED LISTINGS GRID --- */}
      <Container maxWidth="lg" sx={{ mt: -4 }}>
        {message && (
          <Alert severity="info" sx={{ mb: 3, borderRadius: 2.5 }}>
            {message}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
            {error}
          </Alert>
        )}

        {loading && bookmarks.length === 0 ? (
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
              Loading your saved properties...
            </Typography>
          </Paper>
        ) : bookmarks.length === 0 ? (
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
              <BookmarkBorderOutlinedIcon fontSize="medium" />
            </Box>
            <Typography variant="h6" fontWeight={800} color="#0F172A" mb={1}>
              No bookmarked properties yet
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              maxWidth={420}
              mx="auto"
              mb={3}
            >
              Tap the bookmark icon on any listing while browsing to save it
              here for quick comparison and agent outreach.
            </Typography>
            <Button
              component={Link}
              to="/properties"
              variant="contained"
              startIcon={<ExploreOutlinedIcon />}
              sx={{ px: 3.5, py: 1.3, fontWeight: 700 }}
            >
              Browse Properties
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
            {bookmarks.map((home) => {
              const coverImage =
                home.image ||
                home.images?.[0]?.img ||
                "/pexels-artbovich-7031407.jpg";

              const hasBeds = Number(home.bedrooms) > 0;
              const hasBaths = Number(home.bathrooms) > 0;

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
                  {/* Thumbnail + Bookmark Toggle */}
                  <Box sx={{ position: "relative", height: 200 }}>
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

                    <Box sx={{ position: "absolute", top: 10, right: 10 }}>
                      <BookmarkButton homeId={home._id} />
                    </Box>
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
                      mb={hasBeds || hasBaths ? 1.5 : 0}
                    >
                      <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
                      <Typography variant="caption" noWrap>
                        {[home.address, home.location].filter(Boolean).join(", ")}
                      </Typography>
                    </Stack>

                    {(hasBeds || hasBaths) && (
                      <Stack direction="row" spacing={2} color="#475569">
                        {hasBeds && (
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <BedOutlinedIcon sx={{ fontSize: 16 }} />
                            <Typography variant="caption" fontWeight={600}>
                              {home.bedrooms} {Number(home.bedrooms) === 1 ? "Bed" : "Beds"}
                            </Typography>
                          </Stack>
                        )}
                        {hasBaths && (
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <BathtubOutlinedIcon sx={{ fontSize: 16 }} />
                            <Typography variant="caption" fontWeight={600}>
                              {home.bathrooms} {Number(home.bathrooms) === 1 ? "Bath" : "Baths"}
                            </Typography>
                          </Stack>
                        )}
                      </Stack>
                    )}
                  </Box>

                  <Divider />

                  {/* Action Footer */}
                  <Box sx={{ p: 1.75, bgcolor: "#F8FAFC" }}>
                    <Button
                      component={Link}
                      to={`/property/${home._id}`}
                      fullWidth
                      size="small"
                      variant="contained"
                      startIcon={<VisibilityOutlinedIcon fontSize="small" />}
                      sx={{
                        fontWeight: 700,
                        bgcolor: "#0F172A",
                        "&:hover": { bgcolor: "#1E293B" },
                      }}
                    >
                      View Property Details
                    </Button>
                  </Box>
                </Paper>
              );
            })}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default SavedListings;