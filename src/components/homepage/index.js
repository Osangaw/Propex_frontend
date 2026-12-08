import React, { useState, useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  MenuItem,
  TextField,
  Chip,
  Paper,
  Tabs,
  Tab,
  Card,
  CardMedia,
  CardContent,
  Divider,
  Skeleton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import VillaOutlinedIcon from "@mui/icons-material/VillaOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import HouseOutlinedIcon from "@mui/icons-material/HouseOutlined";
import LandscapeOutlinedIcon from "@mui/icons-material/LandscapeOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAllListings } from "../../actions/listing.Action";

const propertyCategories = [
  {
    label: "Duplexes",
    value: "Duplex",
    subtitle: "Detached & semi-detached homes",
    icon: <VillaOutlinedIcon sx={{ fontSize: 26 }} />,
  },
  {
    label: "Flats & Apartments",
    value: "Apartment",
    subtitle: "Serviced & modern residences",
    icon: <ApartmentOutlinedIcon sx={{ fontSize: 26 }} />,
  },
  {
    label: "Bungalows",
    value: "Bungalow",
    subtitle: "Single-story family homes",
    icon: <HouseOutlinedIcon sx={{ fontSize: 26 }} />,
  },
  {
    label: "Commercial & Halls",
    value: "Commercial",
    subtitle: "Event halls, shops & offices",
    icon: <StorefrontOutlinedIcon sx={{ fontSize: 26 }} />,
  },
  {
    label: "Land & Plots",
    value: "Land",
    subtitle: "Residential & commercial plots",
    icon: <LandscapeOutlinedIcon sx={{ fontSize: 26 }} />,
  },
];

const popularCities = [
  {
    name: "Jos",
    region: "Plateau State",
    tagline: "Rayfield, Lamingo & Wildlife Park",
  },
  {
    name: "Abuja",
    region: "Federal Capital Territory",
    tagline: "Maitama, Guzape, Wuse & Gwarinpa",
  },
  {
    name: "Lagos",
    region: "Lagos State",
    tagline: "Lekki, Victoria Island & Ikeja",
  },
];

const trustPillars = [
  {
    title: "Verified Listings",
    description:
      "Every property undergoes ownership and agent verification before going live on Propex.",
    icon: <ShieldOutlinedIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: "Direct Agent Access",
    description:
      "Connect directly with verified estate agents and developers without middleman markups.",
    icon: <SupportAgentOutlinedIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: "Precision Search",
    description:
      "Filter properties by city, listing type, and specifications to find your match fast.",
    icon: <TuneOutlinedIcon sx={{ fontSize: 24 }} />,
  },
  {
    title: "Zero Seeker Fees",
    description:
      "Browsing listings, comparing properties, and contacting agents is 100% free for seekers.",
    icon: <AccountBalanceWalletOutlinedIcon sx={{ fontSize: 24 }} />,
  },
];

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { listings = [], loading } = useSelector((state) => state.listing || {});

  const [listingType, setListingType] = useState("All"); // "All" | "rent" | "sale"
  const [location, setLocation] = useState("All");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    if (!listings || listings.length === 0) {
      dispatch(getAllListings());
    }
  }, [dispatch, listings]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location !== "All") params.append("location", location);
    if (category !== "All") params.append("category", category);
    else if (listingType !== "All") params.append("category", listingType);
    navigate(`/properties?${params.toString()}`);
  };

  // Top 3 featured listings from Redux store
  const featuredHomes = useMemo(() => {
    return Array.isArray(listings) ? listings.slice(0, 3) : [];
  }, [listings]);

  // Count listings per city dynamically
  const getCityCount = (cityName) => {
    if (!Array.isArray(listings)) return 0;
    return listings.filter((item) =>
      item.location?.toLowerCase().includes(cityName.toLowerCase())
    ).length;
  };

  return (
    <Box sx={{ bgcolor: "#FAFAFA", overflowX: "hidden" }}>
      {/* =========================================================
          1. DARK SLATE HERO & TABBED SEARCH WIDGET
      ========================================================== */}
      <Box
        sx={{
          bgcolor: "#0F172A",
          color: "#F8FAFC",
          pt: { xs: 7, md: 10 },
          pb: { xs: 8, md: 11 },
          position: "relative",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(2, 132, 199, 0.24) 0%, rgba(15, 23, 42, 0) 48%)",
        }}
      >
        <Container maxWidth="lg">
          <Stack alignItems="center" textAlign="center">
            <Chip
              icon={
                <VerifiedUserOutlinedIcon
                  sx={{ fontSize: 16, color: "#38BDF8 !important" }}
                />
              }
              label="Nigeria's Verified Property Exchange"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                color: "#E2E8F0",
                fontWeight: 700,
                fontSize: "0.78rem",
                mb: 3,
                borderRadius: "999px",
              }}
            />

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.25rem" },
                lineHeight: 1.08,
                color: "#FFFFFF",
                maxWidth: 780,
                mb: 2.5,
              }}
            >
              Find the right property{" "}
              <Box component="span" sx={{ color: "#38BDF8" }}>
                without guesswork.
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#94A3B8",
                fontSize: { xs: "1.02rem", md: "1.15rem" },
                lineHeight: 1.7,
                maxWidth: 620,
                mb: 5,
              }}
            >
              Search verified homes, commercial halls, and land for sale or rent across
              Jos, Abuja, and Lagos — with direct access to vetted agents.
            </Typography>

            {/* --- TABBED SEARCH CARD --- */}
            <Paper
              component="form"
              onSubmit={handleSearch}
              elevation={0}
              sx={{
                width: "100%",
                maxWidth: 860,
                p: { xs: 2, sm: 2.5 },
                borderRadius: 4,
                bgcolor: "#FFFFFF",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.45)",
                textAlign: "left",
                mb: 6,
              }}
            >
              <Tabs
                value={listingType}
                onChange={(e, val) => setListingType(val)}
                sx={{
                  mb: 2.5,
                  minHeight: 38,
                  borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
                  "& .MuiTab-root": {
                    minHeight: 38,
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    color: "#64748B",
                    px: 2.5,
                  },
                  "& .Mui-selected": {
                    color: "#0284C7 !important",
                  },
                  "& .MuiTabs-indicator": {
                    bgcolor: "#0284C7",
                    height: 2.5,
                  },
                }}
              >
                <Tab label="All Properties" value="All" />
                <Tab label="For Rent" value="rent" />
                <Tab label="For Sale" value="sale" />
              </Tabs>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1.2fr 1.2fr auto" },
                  gap: 2,
                  alignItems: "center",
                }}
              >
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <LocationOnOutlinedIcon
                        sx={{ color: "#64748B", mr: 1, fontSize: 20 }}
                      />
                    ),
                  }}
                >
                  <MenuItem value="All">All Cities in Nigeria</MenuItem>
                  <MenuItem value="Jos">Jos, Plateau</MenuItem>
                  <MenuItem value="Abuja">Abuja, FCT</MenuItem>
                  <MenuItem value="Lagos">Lagos</MenuItem>
                </TextField>

                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Property Type"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <HomeWorkOutlinedIcon
                        sx={{ color: "#64748B", mr: 1, fontSize: 20 }}
                      />
                    ),
                  }}
                >
                  <MenuItem value="All">Any Property Type</MenuItem>
                  <MenuItem value="Duplex">Duplex</MenuItem>
                  <MenuItem value="Apartment">Apartment / Flat</MenuItem>
                  <MenuItem value="Bungalow">Bungalow</MenuItem>
                  <MenuItem value="Commercial">Commercial / Event Hall</MenuItem>
                  <MenuItem value="Land">Land & Plots</MenuItem>
                </TextField>

                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  startIcon={<SearchIcon />}
                  sx={{
                    py: 1.4,
                    px: 4,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    borderRadius: "10px",
                  }}
                >
                  Search
                </Button>
              </Box>
            </Paper>

            {/* --- 4-STAT METRICS BAR --- */}
            <Box
              sx={{
                width: "100%",
                maxWidth: 860,
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)" },
                gap: 3,
                pt: 1,
              }}
            >
              <Box>
                <Typography variant="h4" fontWeight={800} color="#FFFFFF">
                  {listings.length > 0 ? `${listings.length}+` : "500+"}
                </Typography>
                <Typography variant="caption" sx={{ color: "#94A3B8" }}>
                  Verified Listings
                </Typography>
              </Box>
              <Box>
                <Typography variant="h4" fontWeight={800} color="#FFFFFF">
                  100%
                </Typography>
                <Typography variant="caption" sx={{ color: "#94A3B8" }}>
                  Vetted Agents
                </Typography>
              </Box>
              <Box>
                <Typography variant="h4" fontWeight={800} color="#FFFFFF">
                  0%
                </Typography>
                <Typography variant="caption" sx={{ color: "#94A3B8" }}>
                  Hidden Seeker Fees
                </Typography>
              </Box>
              <Box>
                <Typography variant="h4" fontWeight={800} color="#FFFFFF">
                  24/7
                </Typography>
                <Typography variant="caption" sx={{ color: "#94A3B8" }}>
                  Direct Agent Chat
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* =========================================================
          2. BROWSE BY PROPERTY TYPE
      ========================================================== */}
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Typography
          variant="caption"
          fontWeight={800}
          sx={{ color: "#0284C7", letterSpacing: "0.08em" }}
        >
          BROWSE BY TYPE
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "1.75rem", md: "2.25rem" },
            color: "#0F172A",
            mt: 0.75,
            mb: 1,
          }}
        >
          What kind of property are you after?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4.5 }}>
          Jump straight into the category that fits your search.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(5, 1fr)",
            },
            gap: 2.5,
          }}
        >
          {propertyCategories.map((cat) => (
            <Paper
              key={cat.value}
              component={Link}
              to={`/properties?category=${encodeURIComponent(cat.value)}`}
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3.5,
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                textDecoration: "none",
                transition: "all 0.22s ease",
                "&:hover": {
                  borderColor: "#0284C7",
                  transform: "translateY(-4px)",
                  boxShadow: "0 16px 32px -12px rgba(15, 23, 42, 0.1)",
                },
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "12px",
                  bgcolor: "#E0F2FE",
                  color: "#0284C7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2.5,
                }}
              >
                {cat.icon}
              </Box>
              <Typography variant="subtitle1" fontWeight={800} color="#0F172A">
                {cat.label}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {cat.subtitle}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>

      {/* =========================================================
          3. FEATURED PROPERTIES (LIVE FROM REDUX)
      ========================================================== */}
      <Box sx={{ bgcolor: "#FFFFFF", py: { xs: 7, md: 10 }, borderY: "1px solid rgba(15, 23, 42, 0.06)" }}>
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "flex-end" }}
            spacing={2}
            mb={4.5}
          >
            <Box>
              <Typography
                variant="caption"
                fontWeight={800}
                sx={{ color: "#0284C7", letterSpacing: "0.08em" }}
              >
                FEATURED LISTINGS
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "1.75rem", md: "2.25rem" },
                  color: "#0F172A",
                  mt: 0.75,
                  mb: 0.5,
                }}
              >
                Featured properties
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Verified homes, commercial spaces, and plots from vetted agents across Nigeria.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/properties"
              variant="outlined"
              endIcon={<ArrowForwardIcon fontSize="small" />}
              sx={{
                borderColor: "rgba(15, 23, 42, 0.18)",
                color: "#0F172A",
                fontWeight: 700,
                px: 2.5,
              }}
            >
              View all listings
            </Button>
          </Stack>

          {loading ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 3,
              }}
            >
              {[1, 2, 3].map((n) => (
                <Card key={n} sx={{ borderRadius: 4, overflow: "hidden" }}>
                  <Skeleton variant="rectangular" height={220} />
                  <CardContent>
                    <Skeleton width="50%" height={32} />
                    <Skeleton width="80%" height={24} />
                    <Skeleton width="65%" height={20} />
                  </CardContent>
                </Card>
              ))}
            </Box>
          ) : featuredHomes.length > 0 ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 3,
              }}
            >
              {featuredHomes.map((home) => {
                const isRent = home.category?.toLowerCase() === "rent";
                const coverImage = home.images?.[0]?.img || home.image || "/placeholder.jpg";

                return (
                  <Card
                    key={home._id}
                    sx={{
                      borderRadius: 4,
                      border: "1px solid rgba(15, 23, 42, 0.08)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        borderColor: "#0284C7",
                        boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.12)",
                      },
                    }}
                  >
                    <Box sx={{ position: "relative", height: 220, bgcolor: "#E2E8F0" }}>
                      <Chip
                        label={home.category?.toUpperCase() || "FOR SALE"}
                        size="small"
                        sx={{
                          position: "absolute",
                          top: 14,
                          left: 14,
                          zIndex: 2,
                          bgcolor: isRent ? "#0284C7" : "#0F172A",
                          color: "#FFFFFF",
                          fontWeight: 700,
                          fontSize: "0.7rem",
                        }}
                      />
                      <CardMedia
                        component="img"
                        image={coverImage}
                        alt={home.title}
                        sx={{ height: "100%", width: "100%", objectFit: "cover" }}
                      />
                    </Box>

                    <CardContent sx={{ p: 3, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                      <Typography variant="h5" fontWeight={800} color="#0F172A" mb={0.5}>
                        ₦{Number(home.price).toLocaleString()}
                      </Typography>
                      <Typography variant="subtitle1" fontWeight={700} color="#1E293B" noWrap mb={0.5}>
                        {home.title}
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center" mb={2.5}>
                        <LocationOnOutlinedIcon sx={{ fontSize: 16, color: "#0284C7" }} />
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {home.address}, {home.location}
                        </Typography>
                      </Stack>

                      <Box sx={{ mt: "auto" }}>
                        <Divider sx={{ mb: 2 }} />
                        <Stack direction="row" justifyContent="space-between" mb={2.5}>
                          <Stack direction="row" spacing={0.6} alignItems="center">
                            <BedOutlinedIcon sx={{ fontSize: 17, color: "#64748B" }} />
                            <Typography variant="caption" fontWeight={700}>
                              {home.bedrooms || 0} Beds
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.6} alignItems="center">
                            <BathtubOutlinedIcon sx={{ fontSize: 17, color: "#64748B" }} />
                            <Typography variant="caption" fontWeight={700}>
                              {home.bathrooms || 0} Baths
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.6} alignItems="center">
                            <DirectionsCarOutlinedIcon sx={{ fontSize: 17, color: "#64748B" }} />
                            <Typography variant="caption" fontWeight={700}>
                              {home.garage || 0} Parking
                            </Typography>
                          </Stack>
                        </Stack>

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
          ) : (
            <Paper
              elevation={0}
              sx={{
                p: 5,
                textAlign: "center",
                borderRadius: 4,
                bgcolor: "#FAFAFA",
                border: "1px dashed rgba(15, 23, 42, 0.16)",
              }}
            >
              <Typography variant="subtitle1" fontWeight={700} color="#0F172A" mb={1}>
                No properties published yet
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Be the first agent or owner to showcase a verified property on Propex.
              </Typography>
              <Button component={Link} to="/create-listing" variant="contained">
                Post First Listing
              </Button>
            </Paper>
          )}
        </Container>
      </Box>

      {/* =========================================================
          4. EXPLORE PROPERTY BY CITY
      ========================================================== */}
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Typography
          variant="caption"
          fontWeight={800}
          sx={{ color: "#0284C7", letterSpacing: "0.08em" }}
        >
          POPULAR LOCATIONS
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "1.75rem", md: "2.25rem" },
            color: "#0F172A",
            mt: 0.75,
            mb: 1,
          }}
        >
          Explore property by city
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4.5 }}>
          Find where your next home could be across key Nigerian markets.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          {popularCities.map((city) => {
            const count = getCityCount(city.name);
            return (
              <Paper
                key={city.name}
                component={Link}
                to={`/properties?location=${encodeURIComponent(city.name)}`}
                elevation={0}
                sx={{
                  p: 3.5,
                  borderRadius: 4,
                  bgcolor: "#FFFFFF",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.22s ease",
                  "&:hover": {
                    borderColor: "#0284C7",
                    transform: "translateY(-4px)",
                    boxShadow: "0 16px 32px -12px rgba(15, 23, 42, 0.1)",
                  },
                }}
              >
                <Box mb={3}>
                  <Typography
                    variant="caption"
                    fontWeight={800}
                    sx={{ color: "#0284C7", letterSpacing: "0.06em" }}
                  >
                    {count > 0 ? `${count} AVAILABLE NOW` : "EXPLORE MARKET"}
                  </Typography>
                  <Typography variant="h4" fontWeight={800} color="#0F172A" mt={0.75}>
                    {city.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mt={0.5}>
                    {city.tagline}
                  </Typography>
                </Box>

                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="caption" color="text.secondary" fontWeight={600}>
                    {city.region}
                  </Typography>
                  <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: "#0284C7" }}>
                    <Typography variant="body2" fontWeight={700}>
                      Explore
                    </Typography>
                    <ArrowForwardIcon sx={{ fontSize: 16 }} />
                  </Stack>
                </Stack>
              </Paper>
            );
          })}
        </Box>
      </Container>

      {/* =========================================================
          5. WHY PROPEX & AGENT CTA SECTION
      ========================================================== */}
      <Box sx={{ bgcolor: "#FFFFFF", py: { xs: 7, md: 10 }, borderTop: "1px solid rgba(15, 23, 42, 0.06)" }}>
        <Container maxWidth="lg">
          <Box textAlign="center" maxWidth={620} mx="auto" mb={6}>
            <Typography
              variant="caption"
              fontWeight={800}
              sx={{ color: "#0284C7", letterSpacing: "0.08em" }}
            >
              WHY PROPEX.NG
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.75rem", md: "2.35rem" },
                color: "#0F172A",
                mt: 0.75,
                mb: 1.5,
              }}
            >
              A smarter, safer way to find property
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Built to remove unverified middlemen and fake listings from house-hunting in Nigeria.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: 3.5,
              mb: 8,
            }}
          >
            {trustPillars.map((pillar) => (
              <Box key={pillar.title}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "12px",
                    bgcolor: "#F1F5F9",
                    color: "#0284C7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                  }}
                >
                  {pillar.icon}
                </Box>
                <Typography variant="subtitle1" fontWeight={800} color="#0F172A" mb={0.75}>
                  {pillar.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.65}>
                  {pillar.description}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* --- AGENT & DEVELOPER ONBOARDING BANNER --- */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: 5,
              bgcolor: "#0F172A",
              color: "#FFFFFF",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
              gap: 4,
              alignItems: "center",
            }}
          >
            <Box>
              <Typography
                variant="caption"
                fontWeight={800}
                sx={{ color: "#38BDF8", letterSpacing: "0.08em" }}
              >
                LIST WITH PROPEX.NG
              </Typography>
              <Typography
                variant="h3"
                fontWeight={800}
                sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, mt: 1, mb: 1.5 }}
              >
                Are you an estate agent or property owner?
              </Typography>
              <Typography variant="body1" sx={{ color: "#94A3B8", maxWidth: 500, mb: 3.5 }}>
                Publish your verified properties on Propex and connect directly with serious buyers and tenants every day.
              </Typography>
              <Button
                component={Link}
                to="/create-listing"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: "#0284C7",
                  px: 3.5,
                  py: 1.4,
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#0369A1" },
                }}
              >
                List a property
              </Button>
            </Box>

            <Stack spacing={2.5}>
              {[
                {
                  title: "Serious Property Seekers",
                  desc: "Reach verified buyers and tenants actively searching in your city.",
                },
                {
                  title: "Fast Listing Publication",
                  desc: "Upload photos, specifications, and pricing in under two minutes.",
                },
                {
                  title: "Direct Inquiries",
                  desc: "Receive messages straight from interested prospects with zero middlemen.",
                },
              ].map((perk) => (
                <Stack key={perk.title} direction="row" spacing={1.75} alignItems="flex-start">
                  <CheckCircleOutlineIcon sx={{ color: "#38BDF8", mt: 0.3 }} />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700} color="#FFFFFF">
                      {perk.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#94A3B8" }}>
                      {perk.desc}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;