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
import { Link, useNavigate, useParams } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CloseIcon from "@mui/icons-material/Close";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import { useDispatch, useSelector } from "react-redux";
import {
  getProductDetailsById,
  editListing,
} from "../../actions/listing.Action";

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

const EditListing = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth || {});
  const {
    productDetails,
    loading,
    error: serverError,
    message,
  } = useSelector((state) => state.listing || {});

  const [listing, setListing] = useState({
    title: "",
    description: "",
    price: "",
    category: "rent",
    propertyType: "Duplex",
    phoneNumber: "",
    country: "Nigeria",
    location: "",
    address: "",
    bedrooms: "",
    bathrooms: "",
    garage: "0",
  });

  const [existingImages, setExistingImages] = useState([]);
  const [newPictures, setNewPictures] = useState([]);
  const [error, setError] = useState("");
  const [initialized, setInitialized] = useState(false);

  // 1. Fetch existing listing details on mount
  useEffect(() => {
    if (id) {
      dispatch(getProductDetailsById({ params: { id } }));
    }
    return () => {
      dispatch({ type: "CLEAR_LISTING_MESSAGES" });
    };
  }, [dispatch, id]);

  // 2. Populate form once productDetails loads
  useEffect(() => {
    if (productDetails && productDetails._id === id && !initialized) {
      setListing({
        title: productDetails.title || "",
        description: productDetails.description || "",
        price: productDetails.price ?? "",
        category: productDetails.category || "rent",
        propertyType: productDetails.propertyType || "Duplex",
        phoneNumber:
          productDetails.phoneNumber || auth.user?.phoneNumber || "",
        country: productDetails.country || "Nigeria",
        location: productDetails.location || "",
        address: productDetails.address || "",
        bedrooms: productDetails.bedrooms ?? "",
        bathrooms: productDetails.bathrooms ?? "",
        garage: productDetails.garage ?? "0",
      });

      const currentImgs =
        productDetails.images?.length > 0
          ? productDetails.images
          : productDetails.image
          ? [{ img: productDetails.image }]
          : [];
      setExistingImages(currentImgs);
      setInitialized(true);
    }
  }, [productDetails, id, initialized, auth.user]);

  // 3. Preview URLs for newly selected photos
  const previewUrls = useMemo(
    () => newPictures.map((file) => URL.createObjectURL(file)),
    [newPictures]
  );

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  // 4. Redirect back to My Listings after successful save
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        navigate("/my-listings");
      }, 1300);
      return () => clearTimeout(timer);
    }
  }, [message, navigate]);

  const handleChange = (e) => {
    setListing({ ...listing, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleFileChange = (e) => {
    if (!e.target.files?.length) return;
    setNewPictures((prev) => [...prev, ...Array.from(e.target.files)]);
    if (error) setError("");
  };

  const handleRemoveNewImage = (indexToRemove) => {
    setNewPictures((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !listing.title ||
      !listing.price ||
      !String(listing.phoneNumber).trim() ||
      !listing.address
    ) {
      setError(
        "Required fields: Title, Price, Agent Phone Number, and Street Address."
      );
      return;
    }

    const form = new FormData();
    Object.keys(listing).forEach((key) => form.append(key, listing[key]));
    for (let pic of newPictures) {
      form.append("images", pic);
    }

    dispatch(editListing(id, form));
  };

  // Guard against unauthorized editing if another user's ID is entered in URL
  const ownerId =
    productDetails?.createdBy?._id || productDetails?.createdBy || "";
  const currentUserId = auth.user?._id || auth.user?.id || "";
  const isUnauthorized =
    initialized &&
    ownerId &&
    currentUserId &&
    String(ownerId) !== String(currentUserId);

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
            to="/my-listings"
            startIcon={<ArrowBackIcon fontSize="small" />}
            sx={{
              color: "#94A3B8",
              mb: 2.5,
              px: 0,
              "&:hover": { color: "#FFFFFF", bgcolor: "transparent" },
            }}
          >
            Back to My Listings
          </Button>

          <Stack direction="row" spacing={1.5} alignItems="center" mb={1.5}>
            <Chip
              icon={
                <EditOutlinedIcon
                  sx={{ fontSize: 15, color: "#38BDF8 !important" }}
                />
              }
              label="EDIT PROPERTY LISTING"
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
            Update Property Details
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#94A3B8", maxWidth: 560, lineHeight: 1.65 }}
          >
            Modify pricing, specifications, contact details, or add fresh
            photos to keep your listing accurate.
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
          {!initialized && loading ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <CircularProgress size={32} />
              <Typography variant="body2" color="text.secondary" mt={2}>
                Loading property information...
              </Typography>
            </Box>
          ) : isUnauthorized ? (
            <Alert severity="error" sx={{ borderRadius: 2.5 }}>
              You are not authorized to edit this property listing.
            </Alert>
          ) : (
            <>
              {message && (
                <Alert severity="success" sx={{ mb: 3.5, borderRadius: 2.5 }}>
                  {message}
                </Alert>
              )}
              {(error || serverError) && (
                <Alert severity="error" sx={{ mb: 3.5, borderRadius: 2.5 }}>
                  {error || serverError}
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
                      Update your listing headline, category, price, or direct
                      contact phone.
                    </Typography>

                    <Stack spacing={2.5}>
                      <TextField
                        fullWidth
                        label="Property Title"
                        name="title"
                        value={listing.title}
                        onChange={handleChange}
                        required
                      />

                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: {
                            xs: "1fr",
                            sm: "1fr 1fr 1.3fr",
                          },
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
                        helperText="Displayed on the Call & WhatsApp buttons for direct buyer inquiries."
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
                      Update address details and room counts.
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
                            countries.find(
                              (c) => c.label === listing.country
                            ) || null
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
                        />
                      </Box>

                      <TextField
                        fullWidth
                        label="Street Address"
                        name="address"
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
                      Refine your description or upload additional property
                      photos.
                    </Typography>

                    <Stack spacing={3}>
                      <TextField
                        fullWidth
                        label="Property Description"
                        name="description"
                        multiline
                        rows={4}
                        value={listing.description}
                        onChange={handleChange}
                      />

                      {/* Existing Uploaded Photos */}
                      {existingImages.length > 0 && (
                        <Box>
                          <Typography
                            variant="caption"
                            fontWeight={700}
                            color="#0F172A"
                            display="block"
                            mb={1}
                          >
                            Current Listing Photos ({existingImages.length})
                          </Typography>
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
                            {existingImages.map((item, idx) => (
                              <Box
                                key={item.public_id || idx}
                                sx={{
                                  height: 95,
                                  borderRadius: 2.5,
                                  overflow: "hidden",
                                  border: "1px solid rgba(15, 23, 42, 0.1)",
                                }}
                              >
                                <Box
                                  component="img"
                                  src={item.img}
                                  alt={`Current ${idx + 1}`}
                                  sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                  }}
                                />
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      )}

                      {/* Add More Photos Dropzone */}
                      <Box
                        component="label"
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          p: 3.5,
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
                            width: 42,
                            height: 42,
                            borderRadius: "12px",
                            bgcolor: "#E0F2FE",
                            color: "#0284C7",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mb: 1.25,
                          }}
                        >
                          <CloudUploadOutlinedIcon />
                        </Box>
                        <Typography
                          variant="body2"
                          fontWeight={700}
                          color="#0F172A"
                        >
                          Add additional photos (optional)
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          mt={0.5}
                        >
                          New images will be appended to your existing gallery
                        </Typography>
                        <input
                          type="file"
                          hidden
                          multiple
                          onChange={handleFileChange}
                          accept="image/*"
                        />
                      </Box>

                      {/* New Photo Previews */}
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
                                height: 95,
                                borderRadius: 2.5,
                                overflow: "hidden",
                                border: "1px solid rgba(2, 132, 199, 0.35)",
                              }}
                            >
                              <Box
                                component="img"
                                src={url}
                                alt={`New preview ${idx + 1}`}
                                sx={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                              />
                              <IconButton
                                size="small"
                                onClick={() => handleRemoveNewImage(idx)}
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
                      to="/my-listings"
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
                      disabled={loading}
                      sx={{
                        px: 4.5,
                        py: 1.4,
                        fontWeight: 700,
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        "Save Changes"
                      )}
                    </Button>
                  </Stack>
                </Stack>
              </Box>
            </>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default EditListing;