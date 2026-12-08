import React, { useEffect, useMemo } from "react";
import {
  Card, CardMedia, CardContent, Typography, Box,
  Stack, Chip, Divider, Button, Skeleton
} from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import { getAllListings } from "../../actions/listing.Action";

const AllHomes = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { listings = [], loading } = useSelector((state) => state.listing || {});

  const locationFilter = searchParams.get("location") || "";
  const categoryFilter = searchParams.get("category") || "";

  useEffect(() => {
    dispatch(getAllListings());
  }, [dispatch]);

  // Filter listings from Homepage Search Bar, Tabs, or Category Cards
  const filteredListings = useMemo(() => {
    if (!Array.isArray(listings)) return [];
    return listings.filter((home) => {
      const matchesLocation =
        !locationFilter ||
        home.location?.toLowerCase().includes(locationFilter.toLowerCase()) ||
        home.address?.toLowerCase().includes(locationFilter.toLowerCase());

      const matchesCategory =
        !categoryFilter ||
        home.category?.toLowerCase().includes(categoryFilter.toLowerCase()) ||
        home.propertyType?.toLowerCase().includes(categoryFilter.toLowerCase()) ||
        home.title?.toLowerCase().includes(categoryFilter.toLowerCase());

      return matchesLocation && matchesCategory;
    });
  }, [listings, locationFilter, categoryFilter]);

  const clearFilters = () => {
    setSearchParams({});
  };

  // --- MODERN SKELETON LOADING STATE ---
  if (loading) {
    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
          gap: 3.5,
        }}
      >
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Card key={item} sx={{ borderRadius: 4, overflow: "hidden" }}>
            <Skeleton variant="rectangular" height={240} animation="wave" />
            <CardContent sx={{ p: 3 }}>
              <Skeleton variant="text" width="45%" height={36} />
              <Skeleton variant="text" width="80%" height={28} sx={{ mt: 0.5 }} />
              <Skeleton variant="text" width="60%" height={20} sx={{ mt: 1, mb: 2 }} />
              <Skeleton variant="rectangular" height={40} sx={{ borderRadius: 2 }} />
            </CardContent>
          </Card>
        ))}
      </Box>
    );
  }

  return (
    <Box>
      {/* --- ACTIVE FILTER BAR (IF SEARCHED FROM HOME) --- */}
      {(locationFilter || categoryFilter) && (
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          flexWrap="wrap"
          sx={{ mb: 3.5 }}
        >
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            Active filters:
          </Typography>
          {locationFilter && (
            <Chip
              label={`City: ${locationFilter}`}
              size="small"
              sx={{ bgcolor: "#E0F2FE", color: "#0369A1", fontWeight: 700 }}
            />
          )}
          {categoryFilter && (
            <Chip
              label={`Filter: ${categoryFilter}`}
              size="small"
              sx={{ bgcolor: "#E0F2FE", color: "#0369A1", fontWeight: 700 }}
            />
          )}
          <Button size="small" onClick={clearFilters} sx={{ color: "#0284C7", fontWeight: 700 }}>
            Reset all
          </Button>
        </Stack>
      )}

      {/* --- EMPTY STATE --- */}
      {filteredListings.length === 0 ? (
        <Box
          sx={{
            textAlign: "center",
            py: 10,
            px: 3,
            bgcolor: "#FFFFFF",
            borderRadius: 4,
            border: "1px solid rgba(15, 23, 42, 0.08)",
          }}
        >
          <SearchOffIcon sx={{ fontSize: 48, color: "#94A3B8", mb: 1.5 }} />
          <Typography variant="h6" fontWeight={700} color="#0F172A">
            No matching properties found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
            Try clearing your search filters to view all available listings.
          </Typography>
          {(locationFilter || categoryFilter) && (
            <Button variant="contained" onClick={clearFilters}>
              Show All Properties
            </Button>
          )}
        </Box>
      ) : (
        /* --- 3-COLUMN ARCHITECTURAL PROPERTY GRID --- */
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 3.5,
          }}
        >
          {filteredListings.map((home) => {
            const isRent = home.category?.toLowerCase() === "rent";
            const firstImg = home.images?.[0];
            const coverImage =
              (typeof firstImg === "string" ? firstImg : firstImg?.img) ||
              home.image ||
              "/placeholder.jpg";

            return (
              <Card
                key={home._id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 4,
                  bgcolor: "#FFFFFF",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  overflow: "hidden",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    borderColor: "#0284C7",
                    boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.14)",
                  },
                  "&:hover .property-img": {
                    transform: "scale(1.06)",
                  },
                }}
              >
                {/* --- IMAGE HEADER WITH GLASS BADGES --- */}
                <Box sx={{ position: "relative", height: 240, overflow: "hidden", bgcolor: "#E2E8F0" }}>
                  <Chip
                    label={home.category?.toUpperCase() || "FOR SALE"}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 16,
                      left: 16,
                      zIndex: 2,
                      bgcolor: isRent ? "rgba(2, 132, 199, 0.92)" : "rgba(15, 23, 42, 0.9)",
                      backdropFilter: "blur(8px)",
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "0.7rem",
                      letterSpacing: "0.06em",
                      borderRadius: "8px",
                    }}
                  />

                  <CardMedia
                    className="property-img"
                    component="img"
                    image={coverImage}
                    alt={home.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/placeholder.jpg";
                    }}
                    sx={{
                      height: "100%",
                      width: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                  />
                </Box>

                {/* --- CARD DETAILS --- */}
                <CardContent
                  sx={{
                    p: 3,
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Price Row */}
                  <Stack direction="row" alignItems="baseline" spacing={0.5} mb={0.75}>
                    <Typography
                      variant="h5"
                      fontWeight={800}
                      color="#0F172A"
                      sx={{ letterSpacing: "-0.02em" }}
                    >
                      ₦{Number(home.price).toLocaleString()}
                    </Typography>
                    {isRent && (
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        / yr
                      </Typography>
                    )}
                  </Stack>

                  {/* Title */}
                  <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    color="#1E293B"
                    noWrap
                    sx={{ mb: 0.75 }}
                  >
                    {home.title}
                  </Typography>

                  {/* Location */}
                  <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 2.5 }}>
                    <LocationOnOutlinedIcon sx={{ fontSize: 17, color: "#0284C7", flexShrink: 0 }} />
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {home.address}, {home.location}
                    </Typography>
                  </Stack>

                  <Box sx={{ mt: "auto" }}>
                    <Divider sx={{ mb: 2 }} />

                    {/* Specs Row */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 2.5, px: 0.5 }}
                    >
                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <BedOutlinedIcon sx={{ fontSize: 18, color: "#64748B" }} />
                        <Typography variant="caption" fontWeight={700} color="#334155">
                          {home.bedrooms} Beds
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <BathtubOutlinedIcon sx={{ fontSize: 18, color: "#64748B" }} />
                        <Typography variant="caption" fontWeight={700} color="#334155">
                          {home.bathrooms} Baths
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <DirectionsCarOutlinedIcon sx={{ fontSize: 18, color: "#64748B" }} />
                        <Typography variant="caption" fontWeight={700} color="#334155">
                          {home.garage || 0} Parking
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Action Button */}
                    <Button
                      component={Link}
                      to={`/property/${home._id}`}
                      variant="outlined"
                      fullWidth
                      endIcon={<ArrowOutwardIcon fontSize="small" />}
                      sx={{
                        borderColor: "rgba(15, 23, 42, 0.16)",
                        color: "#0F172A",
                        fontWeight: 700,
                        py: 1,
                        "&:hover": {
                          bgcolor: "#0F172A",
                          color: "#FFFFFF",
                          borderColor: "#0F172A",
                        },
                      }}
                    >
                      View Details
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default AllHomes;