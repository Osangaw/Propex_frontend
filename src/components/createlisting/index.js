import React, { useState, useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Paper,
  TextField,
  Typography,
  Button,
  Stack,
  Alert,
  CircularProgress,
  MenuItem,
  Autocomplete,
  Divider,
  Chip,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CloseIcon from "@mui/icons-material/Close";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import { useDispatch, useSelector } from "react-redux";
import { createListing } from "../../actions/listing.Action";

const countries = [{ label: "Nigeria", code: "NG" }];

const categories = [
  { value: "rent", label: "For Rent" },
  { value: "sale", label: "For Sale" },
];

const propertyTypes = [
  { value: "Duplex", label: "Duplex" },
  { value: "Apartment", label: "Apartment / Flat" },
  { value: "Bungalow", label: "Bungalow" },
  { value: "Land", label: "Land & Plots" },
  { value: "Commercial", label: "Commercial / Event Hall" },
];

const CreateListing = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth || {});
  const listingState = useSelector((state) => state.listing || {});

  const [listing, setListing] = useState({
    title: "",
    description: "",
    price: "",
    category: "rent",
    propertyType: "Duplex",
    phoneNumber: auth.user?.phoneNumber || "",
    country: "Nigeria",
    location: "",
    address: "",
    bedrooms: "",
    bathrooms: "",
    garage: "0",
  });

  const [homePictures, setHomePictures] = useState([]);
  const [error, setError] = useState("");

  // Pre-fill agent phone number once auth.user finishes loading
  useEffect(() => {
    if (auth.user?.phoneNumber && !listing.phoneNumber) {
      setListing((prev) => ({ ...prev, phoneNumber: auth.user.phoneNumber }));
    }
  }, [auth.user, listing.phoneNumber]);

  // Generate preview URLs for selected images and clean them up on unmount/change
  const previewUrls = useMemo(
    () => homePictures.map((file) => URL.createObjectURL(file)),
    [homePictures]
  );

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  // Handle navigation after successful listing creation
  useEffect(() => {
    if (listingState.message) {
      const timer = setTimeout(() => {
        navigate("/properties", {
          state: { success: true, msg: "Property listed successfully!" },
        });
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [listingState.message, navigate]);

  const handleChange = (e) => {
    setListing({ ...listing, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleFileChange = (e) => {
    if (!e.target.files?.length) return;
    setHomePictures((prev) => [...prev, ...Array.from(e.target.files)]);
    if (error) setError("");
  };

  const handleRemoveImage = (indexToRemove) => {
    setHomePictures((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !listing.title ||
      !listing.price ||
      !listing.phoneNumber.trim() ||
      !listing.address ||
      homePictures.length === 0
    ) {
      setError(
        "Required fields: Title, Price, Agent Phone Number, Address, and at least one photo."
      );
      return;
    }

    const form = new FormData();
    Object.keys(listing).forEach((key) => form.append(key, listing[key]));
    for (let pic of homePictures) {
      form.append("images", pic);
    }

    dispatch(createListing(form));
  };

  return (
    <Box sx={{ bgcolor: "#FAFAFA", minHeight: "100vh", pb: 10 }}>
      {/* --- ARCHITECTURAL PAGE HEADER --- */}
      <Box
        sx={{
          bgcolor: "#0F172A",
          color: "#F8FAFC",
          pt: { xs: 5, md: 7 },
          pb: { xs: 10, md: 13 },
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Container maxWidth="md">
          <Button
            component={Link}
            to="/properties"
            startIcon={<ArrowBackIcon fontSize="small" />}
            sx={{
              color: "#94A3B8",
              mb: 2.5,
              px: 0,
              "&:hover": { color: "#FFFFFF", bgcolor: "transparent" },
            }}
          >
            Back to listings
          </Button>

          <Stack direction="row" spacing={1.5} alignItems="center" mb={1.5}>
            <Chip
              icon={
                <VerifiedOutlinedIcon
                  sx={{ fontSize: 15, color: "#38BDF8 !important" }}
                />
              }
              label="AGENT & OWNER PORTAL"
              size="small"
              sx={{
                bgcolor: "rgba(56, 189, 248, 0.12)",
                color: "#38BDF8",
                fontWeight: 700,
                fontSize: "0.72rem",
                letterSpacing: "0.06em",
                borderRadius: "6px",
              }}
            />
          </Stack>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "2.75rem" },
              lineHeight: 1.15,
              mb: 1.5,
            }}
          >
            Publish a New Property
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#94A3B8", maxWidth: 560, lineHeight: 1.65 }}
          >
            Provide accurate specifications and clear photography to connect
            directly with verified buyers and tenants.
          </Typography>
        </Container>
      </Box>

      {/* --- STRUCTURED FORM CARD --- */}
      <Container maxWidth="md" sx={{ mt: { xs: -6, md: -8 } }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4.5, md: 5.5 },
            borderRadius: 4,
            bgcolor: "#FFFFFF",
            border: "1px solid rgba(15, 23, 42, 0.08)",
            boxShadow: "0 20px 45px -15px rgba(15, 23, 42, 0.08)",
          }}
        >
          {listingState.message && (
            <Alert severity="success" sx={{ mb: 3.5, borderRadius: 2.5 }}>
              {listingState.message}
            </Alert>
          )}
          {(error || listingState.error) && (
            <Alert severity="error" sx={{ mb: 3.5, borderRadius: 2.5 }}>
              {error || listingState.error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={4}>
              {/* --- SECTION 01: OVERVIEW & PRICING --- */}
              <Box>
                <Typography
                  variant="subtitle2"
                  fontWeight={800}
                  color="#0F172A"
                  sx={{ letterSpacing: "0.02em", mb: 0.5 }}
                >
                  01. Overview, Pricing & Direct Contact
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  mb={2.5}
                >
                  Give your listing a clear headline, property category, price,
                  and direct contact number.
                </Typography>

                <Stack spacing={2.5}>
                  <TextField
                    fullWidth
                    label="Property Title"
                    name="title"
                    placeholder="e.g. Modern 4-Bedroom Detached Duplex with BQ"
                    value={listing.title}
                    onChange={handleChange}
                    required
                  />

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1.3fr" },
                      gap: 2,
                    }}
                  >
                    <TextField
                      select
                      fullWidth
                      label="Listing Type"
                      name="category"
                      value={listing.category}
                      onChange={handleChange}
                    >
                      {categories.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      select
                      fullWidth
                      label="Property Type"
                      name="propertyType"
                      value={listing.propertyType}
                      onChange={handleChange}
                    >
                      {propertyTypes.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      fullWidth
                      label="Price"
                      name="price"
                      type="number"
                      placeholder="0"
                      value={listing.price}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Typography fontWeight={700} color="#0F172A">
                              ₦
                            </Typography>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>

                  <TextField
                    fullWidth
                    label="Agent Contact Phone (WhatsApp)"
                    name="phoneNumber"
                    placeholder="e.g. 08035556465"
                    value={listing.phoneNumber}
                    onChange={handleChange}
                    required
                    helperText="Buyers and tenants will use this number to call or message you on WhatsApp."
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneOutlinedIcon
                            sx={{ fontSize: 19, color: "#64748B" }}
                          />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>
              </Box>

              <Divider />

              {/* --- SECTION 02: LOCATION & SPECIFICATIONS --- */}
              <Box>
                <Typography
                  variant="subtitle2"
                  fontWeight={800}
                  color="#0F172A"
                  sx={{ letterSpacing: "0.02em", mb: 0.5 }}
                >
                  02. Location & Specifications
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  mb={2.5}
                >
                  Specify where the property is situated and its room layout.
                </Typography>

                <Stack spacing={2.5}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 2,
                    }}
                  >
                    <Autocomplete
                      fullWidth
                      options={countries}
                      getOptionLabel={(option) => option.label || ""}
                      value={
                        countries.find((c) => c.label === listing.country) ||
                        null
                      }
                      onChange={(e, val) =>
                        setListing({
                          ...listing,
                          country: val ? val.label : "",
                        })
                      }
                      renderInput={(params) => (
                        <TextField {...params} label="Country" />
                      )}
                    />
                    <TextField
                      fullWidth
                      label="City / State"
                      name="location"
                      value={listing.location}
                      onChange={handleChange}
                      placeholder="e.g. Jos, Plateau"
                    />
                  </Box>

                  <TextField
                    fullWidth
                    label="Street Address"
                    name="address"
                    placeholder="e.g. 14 Rayfield Resort Road"
                    value={listing.address}
                    onChange={handleChange}
                    required
                  />

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 2,
                    }}
                  >
                    <TextField
                      fullWidth
                      label="Bedrooms"
                      name="bedrooms"
                      type="number"
                      inputProps={{ min: 0 }}
                      value={listing.bedrooms}
                      onChange={handleChange}
                    />
                    <TextField
                      fullWidth
                      label="Bathrooms"
                      name="bathrooms"
                      type="number"
                      inputProps={{ min: 0 }}
                      value={listing.bathrooms}
                      onChange={handleChange}
                    />
                    <TextField
                      fullWidth
                      label="Parking / Garage"
                      name="garage"
                      type="number"
                      inputProps={{ min: 0 }}
                      value={listing.garage}
                      onChange={handleChange}
                    />
                  </Box>
                </Stack>
              </Box>

              <Divider />

              {/* --- SECTION 03: DESCRIPTION & MEDIA --- */}
              <Box>
                <Typography
                  variant="subtitle2"
                  fontWeight={800}
                  color="#0F172A"
                  sx={{ letterSpacing: "0.02em", mb: 0.5 }}
                >
                  03. Description & Photography
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  mb={2.5}
                >
                  Highlight key amenities, security features, and upload
                  high-resolution photos.
                </Typography>

                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Property Description"
                    name="description"
                    placeholder="Describe architectural features, water/power setup, neighborhood security, and nearby landmarks..."
                    multiline
                    rows={4}
                    value={listing.description}
                    onChange={handleChange}
                  />

                  {/* Dropzone-style Upload Box */}
                  <Box
                    component="label"
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 4,
                      borderRadius: 3,
                      border: "1.5px dashed rgba(15, 23, 42, 0.22)",
                      bgcolor: "#F8FAFC",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        borderColor: "#0284C7",
                        bgcolor: "#F0F9FF",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        bgcolor: "#E0F2FE",
                        color: "#0284C7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 1.5,
                      }}
                    >
                      <CloudUploadOutlinedIcon />
                    </Box>
                    <Typography variant="body2" fontWeight={700} color="#0F172A">
                      Click to upload property photos
                    </Typography>
                    <Typography variant="caption" color="text.secondary" mt={0.5}>
                      PNG, JPG, or WEBP • Upload multiple angles for faster
                      inquiries
                    </Typography>
                    <input
                      type="file"
                      hidden
                      multiple
                      onChange={handleFileChange}
                      accept="image/*"
                    />
                  </Box>

                  {/* Image Preview Thumbnails */}
                  {previewUrls.length > 0 && (
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: {
                          xs: "repeat(2, 1fr)",
                          sm: "repeat(4, 1fr)",
                        },
                        gap: 1.5,
                      }}
                    >
                      {previewUrls.map((url, idx) => (
                        <Box
                          key={url}
                          sx={{
                            position: "relative",
                            height: 100,
                            borderRadius: 2.5,
                            overflow: "hidden",
                            border: "1px solid rgba(15, 23, 42, 0.1)",
                          }}
                        >
                          <Box
                            component="img"
                            src={url}
                            alt={`Preview ${idx + 1}`}
                            sx={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                          <IconButton
                            size="small"
                            onClick={() => handleRemoveImage(idx)}
                            sx={{
                              position: "absolute",
                              top: 6,
                              right: 6,
                              bgcolor: "rgba(15, 23, 42, 0.75)",
                              color: "#FFFFFF",
                              p: 0.4,
                              "&:hover": { bgcolor: "#EF4444" },
                            }}
                          >
                            <CloseIcon sx={{ fontSize: 15 }} />
                          </IconButton>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Stack>
              </Box>

              {/* --- SUBMIT BAR --- */}
              <Stack
                direction={{ xs: "column-reverse", sm: "row" }}
                spacing={2}
                justifyContent="flex-end"
                pt={1}
              >
                <Button
                  component={Link}
                  to="/properties"
                  variant="outlined"
                  sx={{
                    borderColor: "rgba(15, 23, 42, 0.18)",
                    color: "#0F172A",
                    px: 3,
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={listingState.loading}
                  sx={{
                    px: 4.5,
                    py: 1.4,
                    fontWeight: 700,
                  }}
                >
                  {listingState.loading ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Publish Listing"
                  )}
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default CreateListing;