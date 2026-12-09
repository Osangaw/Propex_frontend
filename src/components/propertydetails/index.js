import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getProductDetailsById,
  toggleBookmark,
} from "../../actions/listing.Action";
import {
  Container,
  Typography,
  Box,
  Chip,
  Stack,
  Button,
  Paper,
  Divider,
  IconButton,
  Skeleton,
  Modal,
  Snackbar,
  Alert,
  Avatar,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const PropertyDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const auth = useSelector((state) => state.auth || {});
  const {
    productDetails,
    loading,
    bookmarkIds = [],
  } = useSelector((state) => state.listing || {});

  const [openGallery, setOpenGallery] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [toastMsg, setToastMsg] = useState("");

  const token = localStorage.getItem("token");
  const isSaved = bookmarkIds.includes(String(productDetails?._id || id));

  // Safely resolve image URL whether stored as { img: "..." } or a plain string
  const getImgSrc = (item) => {
    if (!item) return "/placeholder.jpg";
    return typeof item === "string" ? item : item.img || "/placeholder.jpg";
  };

const images = useMemo(
  () => (Array.isArray(productDetails?.images) ? productDetails.images : []),
  [productDetails?.images]
);

  useEffect(() => {
    dispatch(getProductDetailsById({ params: { id } }));
    window.scrollTo(0, 0);
    return () => {
      dispatch({ type: "CLEAR_PRODUCT_DETAILS" });
    };
  }, [id, dispatch]);

  // Preload next image in background while modal is open
  useEffect(() => {
    if (openGallery && images.length > 1) {
      const nextIndex = (currentIndex + 1) % images.length;
      const img = new Image();
      img.src = getImgSrc(images[nextIndex]);
    }
  }, [currentIndex, openGallery, images]);

  const handleNext = useCallback(() => {
    if (images.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }
  }, [images.length]);

  const handlePrev = useCallback(() => {
    if (images.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  }, [images.length]);

  // Keyboard navigation inside lightbox modal
  useEffect(() => {
    if (!openGallery) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setOpenGallery(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openGallery, handleNext, handlePrev]);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setToastMsg("Property link copied to clipboard.");
  };

  const handleBookmarkToggle = () => {
    if (!auth.authenticate && !token) {
      navigate("/login", { state: { from: location.pathname }, replace: true });
      return;
    }

    const targetId = productDetails?._id || id;
    dispatch(toggleBookmark(targetId));
    setToastMsg(
      isSaved ? "Removed from saved listings." : "Saved to your bookmarks."
    );
  };

  // Format Nigerian phone numbers cleanly for tel: and wa.me links
  const formatNigerianPhone = (rawPhone) => {
    if (!rawPhone) return { tel: "", whatsapp: "" };
    const digits = String(rawPhone).replace(/\D/g, "");
    if (digits.startsWith("234")) {
      return { tel: `+${digits}`, whatsapp: digits };
    }
    if (digits.startsWith("0")) {
      return { tel: `+234${digits.slice(1)}`, whatsapp: `234${digits.slice(1)}` };
    }
    return { tel: `+234${digits}`, whatsapp: `234${digits}` };
  };

  if (loading || !productDetails) {
    return (
      <Box sx={{ bgcolor: "#FAFAFA", minHeight: "100vh", py: 6 }}>
        <Container maxWidth="lg">
          <Skeleton variant="text" width={160} height={32} sx={{ mb: 3 }} />
          <Skeleton variant="rectangular" height={440} sx={{ borderRadius: 4, mb: 4 }} />
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr" },
              gap: 4,
            }}
          >
            <Box>
              <Skeleton variant="text" width="70%" height={48} />
              <Skeleton variant="text" width="40%" height={40} sx={{ mb: 3 }} />
              <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 3 }} />
            </Box>
            <Skeleton variant="rectangular" height={320} sx={{ borderRadius: 4 }} />
          </Box>
        </Container>
      </Box>
    );
  }

  const title = productDetails?.title || productDetails?.name || "Property Listing";
  const isRent = productDetails?.category?.toLowerCase() === "rent";
  const hasBedrooms = Number(productDetails?.bedrooms) > 0;
  const hasBathrooms = Number(productDetails?.bathrooms) > 0;

  const resolvedStructure =
    productDetails?.propertyType && productDetails.propertyType !== "Duplex"
      ? productDetails.propertyType
      : /hall|shop|office|warehouse|commercial/i.test(title)
      ? "Commercial"
      : /land|plot/i.test(title)
      ? "Land"
      : productDetails?.propertyType || "Residential";

  const formattedAddress = productDetails?.address
    ? productDetails.address
        .toLowerCase()
        .includes(productDetails.location?.toLowerCase() || "")
      ? productDetails.address
      : `${productDetails.address}, ${productDetails.location}`
    : productDetails?.location;

  const rawAgentPhone =
    productDetails?.phoneNumber ||
    productDetails?.createdBy?.phoneNumber ||
    productDetails?.agentPhone;
  const { tel, whatsapp } = formatNigerianPhone(rawAgentPhone);
  const whatsappMessage = encodeURIComponent(
    `Hello, I found "${title}" on Propex.ng and would like to schedule an inspection.`
  );

  const openModalAt = (idx) => {
    setCurrentIndex(idx);
    setOpenGallery(true);
  };

  return (
    <Box sx={{ bgcolor: "#FAFAFA", minHeight: "100vh", pb: 12 }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 5 } }}>
        {/* --- TOP BACK & ACTION BAR --- */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Button
            component={Link}
            to="/properties"
            startIcon={<ArrowBackIcon fontSize="small" />}
            sx={{
              color: "#475569",
              fontWeight: 700,
              px: 1,
              "&:hover": { color: "#0F172A", bgcolor: "rgba(15, 23, 42, 0.04)" },
            }}
          >
            Back to listings
          </Button>

          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<ShareOutlinedIcon fontSize="small" />}
              onClick={handleShare}
              sx={{
                borderColor: "rgba(15, 23, 42, 0.14)",
                color: "#0F172A",
                fontWeight: 600,
                bgcolor: "#FFFFFF",
              }}
            >
              Share
            </Button>
            <Button
              size="small"
              variant={isSaved ? "contained" : "outlined"}
              startIcon={
                isSaved ? (
                  <BookmarkIcon fontSize="small" />
                ) : (
                  <BookmarkBorderIcon fontSize="small" />
                )
              }
              onClick={handleBookmarkToggle}
              sx={{
                borderColor: isSaved ? "#0284C7" : "rgba(15, 23, 42, 0.14)",
                bgcolor: isSaved ? "#0284C7" : "#FFFFFF",
                color: isSaved ? "#FFFFFF" : "#0F172A",
                fontWeight: 600,
                "&:hover": {
                  bgcolor: isSaved ? "#0369A1" : "#F8FAFC",
                  borderColor: isSaved ? "#0369A1" : "rgba(15, 23, 42, 0.25)",
                },
              }}
            >
              {isSaved ? "Saved" : "Save"}
            </Button>
          </Stack>
        </Stack>

        {/* --- 1. EDITORIAL PHOTO GALLERY GRID --- */}
        <Box
          sx={{
            position: "relative",
            borderRadius: 4,
            overflow: "hidden",
            bgcolor: "#0F172A",
            mb: 5,
            border: "1px solid rgba(15, 23, 42, 0.08)",
            display: "grid",
            gridTemplateColumns:
              images.length >= 3
                ? { xs: "1fr", md: "1.65fr 1fr" }
                : images.length === 2
                ? { xs: "1fr", md: "1fr 1fr" }
                : "1fr",
            gap: 1,
            height: { xs: 320, sm: 420, md: 490 },
          }}
        >
          {images.length > 0 ? (
            <>
              {/* Primary Showcase Photo */}
              <Box
                onClick={() => openModalAt(0)}
                sx={{
                  position: "relative",
                  height: "100%",
                  cursor: "pointer",
                  overflow: "hidden",
                  "&:hover img": { transform: "scale(1.03)" },
                }}
              >
                <Box
                  component="img"
                  src={getImgSrc(images[0])}
                  alt={title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.4s ease",
                  }}
                />
              </Box>

              {/* Secondary Side Photos (Desktop) */}
              {images.length === 2 && (
                <Box
                  onClick={() => openModalAt(1)}
                  sx={{
                    display: { xs: "none", md: "block" },
                    height: "100%",
                    cursor: "pointer",
                    overflow: "hidden",
                    "&:hover img": { transform: "scale(1.03)" },
                  }}
                >
                  <Box
                    component="img"
                    src={getImgSrc(images[1])}
                    alt={`${title} view 2`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                    }}
                  />
                </Box>
              )}

              {images.length >= 3 && (
                <Box
                  sx={{
                    display: { xs: "none", md: "grid" },
                    gridTemplateRows: "1fr 1fr",
                    gap: 1,
                    height: "100%",
                  }}
                >
                  {[1, 2].map((imgIdx) => (
                    <Box
                      key={imgIdx}
                      onClick={() => openModalAt(imgIdx)}
                      sx={{
                        height: "100%",
                        cursor: "pointer",
                        overflow: "hidden",
                        "&:hover img": { transform: "scale(1.04)" },
                      }}
                    >
                      <Box
                        component="img"
                        src={getImgSrc(images[imgIdx])}
                        alt={`${title} view ${imgIdx + 1}`}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.4s ease",
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </>
          ) : (
            <Box
              sx={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#94A3B8",
              }}
            >
              No property photos uploaded yet
            </Box>
          )}

          {/* Floating View All Photos Button */}
          {images.length > 0 && (
            <Button
              variant="contained"
              startIcon={<CollectionsOutlinedIcon fontSize="small" />}
              onClick={() => openModalAt(0)}
              sx={{
                position: "absolute",
                bottom: 20,
                right: 20,
                zIndex: 5,
                bgcolor: "rgba(255, 255, 255, 0.94)",
                backdropFilter: "blur(10px)",
                color: "#0F172A",
                fontWeight: 700,
                px: 2.5,
                py: 1,
                borderRadius: "10px",
                boxShadow: "0 10px 25px rgba(15, 23, 42, 0.25)",
                "&:hover": { bgcolor: "#FFFFFF" },
              }}
            >
              View all photos ({images.length})
            </Button>
          )}
        </Box>

        {/* --- 2. TWO-COLUMN DETAILS & STICKY AGENT SIDEBAR --- */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr" },
            gap: 4,
            alignItems: "start",
          }}
        >
          {/* LEFT COLUMN: TITLE, SPECS & DESCRIPTION */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4.5 },
              borderRadius: 4,
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            {/* Badges */}
            <Stack direction="row" spacing={1} alignItems="center" mb={2} flexWrap="wrap">
              <Chip
                label={productDetails?.category?.toUpperCase() || "FOR SALE"}
                size="small"
                sx={{
                  bgcolor: isRent ? "#0284C7" : "#0F172A",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  letterSpacing: "0.05em",
                  borderRadius: "6px",
                }}
              />
              {resolvedStructure && (
                <Chip
                  label={resolvedStructure}
                  size="small"
                  sx={{
                    bgcolor: "#F1F5F9",
                    color: "#334155",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    borderRadius: "6px",
                  }}
                />
              )}
              <Chip
                icon={
                  <VerifiedUserOutlinedIcon
                    sx={{ fontSize: 14, color: "#0369A1 !important" }}
                  />
                }
                label="Verified Listing"
                size="small"
                sx={{
                  bgcolor: "#E0F2FE",
                  color: "#0369A1",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  borderRadius: "6px",
                }}
              />
            </Stack>

            {/* Title & Price */}
            <Typography
              variant="h4"
              fontWeight={800}
              color="#0F172A"
              sx={{ letterSpacing: "-0.025em", mb: 1 }}
            >
              {title}
            </Typography>

            <Stack direction="row" spacing={0.75} alignItems="center" mb={2.5}>
              <LocationOnOutlinedIcon sx={{ fontSize: 19, color: "#0284C7" }} />
              <Typography variant="body1" color="text.secondary">
                {formattedAddress}
              </Typography>
            </Stack>

            <Stack direction="row" alignItems="baseline" spacing={0.75} mb={3.5}>
              <Typography
                variant="h3"
                fontWeight={800}
                color="#0F172A"
                sx={{ fontSize: { xs: "2rem", sm: "2.5rem" }, letterSpacing: "-0.03em" }}
              >
                ₦{Number(productDetails?.price || 0).toLocaleString()}
              </Typography>
              {isRent && (
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  / year
                </Typography>
              )}
            </Stack>

            <Divider sx={{ mb: 3.5 }} />

            {/* Key Specifications Grid (hides Bedrooms & Bathrooms when 0) */}
            <Typography variant="subtitle1" fontWeight={800} color="#0F172A" mb={2}>
              Property Specifications
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
                gap: 2,
                mb: 4,
              }}
            >
              {hasBedrooms && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#F8FAFC",
                    border: "1px solid rgba(15, 23, 42, 0.06)",
                  }}
                >
                  <BedOutlinedIcon sx={{ color: "#0284C7", mb: 0.75 }} />
                  <Typography variant="h6" fontWeight={800} color="#0F172A">
                    {productDetails.bedrooms}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Bedrooms
                  </Typography>
                </Paper>
              )}

              {hasBathrooms && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#F8FAFC",
                    border: "1px solid rgba(15, 23, 42, 0.06)",
                  }}
                >
                  <BathtubOutlinedIcon sx={{ color: "#0284C7", mb: 0.75 }} />
                  <Typography variant="h6" fontWeight={800} color="#0F172A">
                    {productDetails.bathrooms}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Bathrooms
                  </Typography>
                </Paper>
              )}

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "#F8FAFC",
                  border: "1px solid rgba(15, 23, 42, 0.06)",
                }}
              >
                <DirectionsCarOutlinedIcon sx={{ color: "#0284C7", mb: 0.75 }} />
                <Typography variant="h6" fontWeight={800} color="#0F172A">
                  {productDetails?.garage || 0}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Parking
                </Typography>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "#F8FAFC",
                  border: "1px solid rgba(15, 23, 42, 0.06)",
                }}
              >
                <HomeWorkOutlinedIcon sx={{ color: "#0284C7", mb: 0.75 }} />
                <Typography variant="h6" fontWeight={800} color="#0F172A" noWrap>
                  {resolvedStructure}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Structure
                </Typography>
              </Paper>
            </Box>

            <Divider sx={{ mb: 3.5 }} />

            {/* Property Description */}
            <Typography variant="subtitle1" fontWeight={800} color="#0F172A" mb={1.5}>
              About this property
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 1.8, whiteSpace: "pre-line" }}
            >
              {productDetails?.description ||
                "No additional description provided by the listing agent."}
            </Typography>
          </Paper>

          {/* RIGHT COLUMN: STICKY DIRECT AGENT CONTACT CARD */}
          <Box sx={{ position: "sticky", top: 96 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: 4,
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.08)",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center" mb={2.5}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: "#0F172A",
                    fontWeight: 800,
                    fontSize: "1.1rem",
                  }}
                >
                  {(productDetails?.createdBy?.name?.[0] || "P").toUpperCase()}
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" fontWeight={800} color="#0F172A">
                    {productDetails?.createdBy?.name || "Verified Propex Agent"}
                  </Typography>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <VerifiedUserOutlinedIcon sx={{ fontSize: 14, color: "#0284C7" }} />
                    <Typography variant="caption" color="#0284C7" fontWeight={700}>
                      Direct Listing Partner
                    </Typography>
                  </Stack>
                </Box>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                Connect directly with the listing agent to schedule a physical inspection or request title verification.
              </Typography>

              <Stack spacing={1.75}>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  startIcon={<PhoneOutlinedIcon />}
                  href={tel ? `tel:${tel}` : undefined}
                  disabled={!tel}
                  sx={{
                    bgcolor: "#0F172A",
                    py: 1.5,
                    fontWeight: 700,
                    borderRadius: "10px",
                    "&:hover": { bgcolor: "#1E293B" },
                  }}
                >
                  {rawAgentPhone ? `Call ${rawAgentPhone}` : "Call Agent"}
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  size="large"
                  startIcon={<WhatsAppIcon />}
                  href={
                    whatsapp
                      ? `https://wa.me/${whatsapp}?text=${whatsappMessage}`
                      : undefined
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  disabled={!whatsapp}
                  sx={{
                    py: 1.5,
                    fontWeight: 700,
                    borderRadius: "10px",
                    borderColor: "#16A34A",
                    color: "#15803D",
                    "&:hover": {
                      borderColor: "#15803D",
                      bgcolor: "#F0FDF4",
                    },
                  }}
                >
                  WhatsApp Agent
                </Button>
              </Stack>

              <Divider sx={{ my: 3 }} />

              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="caption" color="text.secondary">
                  Listing Reference
                </Typography>
                <Typography variant="caption" fontWeight={700} color="#0F172A">
                  PRX-{productDetails?._id?.slice(-6).toUpperCase()}
                </Typography>
              </Stack>
            </Paper>
          </Box>
        </Box>
      </Container>

      {/* --- 3. FULLSCREEN LIGHTBOX GALLERY MODAL --- */}
      <Modal
        open={openGallery}
        onClose={() => setOpenGallery(false)}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "rgba(15, 23, 42, 0.96)",
          backdropFilter: "blur(8px)",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            outline: "none",
            px: 2,
          }}
        >
          {/* Top Bar */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{
              position: "absolute",
              top: 20,
              left: { xs: 20, md: 40 },
              right: { xs: 20, md: 40 },
            }}
          >
            <Typography sx={{ color: "#E2E8F0", fontWeight: 700, letterSpacing: 1.5 }}>
              {currentIndex + 1} / {images.length}
            </Typography>
            <IconButton
              onClick={() => setOpenGallery(false)}
              sx={{
                color: "#FFFFFF",
                bgcolor: "rgba(255, 255, 255, 0.1)",
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.2)" },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          {/* Prev Button */}
          {images.length > 1 && (
            <IconButton
              onClick={handlePrev}
              sx={{
                position: "absolute",
                left: { xs: 12, md: 36 },
                color: "#FFFFFF",
                bgcolor: "rgba(255, 255, 255, 0.1)",
                p: 1.75,
                zIndex: 110,
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.22)" },
              }}
            >
              <ArrowBackIosNewIcon fontSize="small" />
            </IconButton>
          )}

          {/* Main Image */}
          <Box
            sx={{
              width: { xs: "92%", md: "78%" },
              height: "68%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              key={currentIndex}
              src={getImgSrc(images[currentIndex])}
              alt={`Property view ${currentIndex + 1}`}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
                borderRadius: "12px",
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.6)",
                animation: "fadeIn 0.22s ease-out",
              }}
            />
          </Box>

          {/* Next Button */}
          {images.length > 1 && (
            <IconButton
              onClick={handleNext}
              sx={{
                position: "absolute",
                right: { xs: 12, md: 36 },
                color: "#FFFFFF",
                bgcolor: "rgba(255, 255, 255, 0.1)",
                p: 1.75,
                zIndex: 110,
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.22)" },
              }}
            >
              <ArrowForwardIosIcon fontSize="small" />
            </IconButton>
          )}

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <Stack
              direction="row"
              spacing={1.25}
              sx={{
                mt: 3,
                maxWidth: "90%",
                overflowX: "auto",
                py: 1,
                px: 1,
              }}
            >
              {images.map((item, idx) => (
                <Box
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  sx={{
                    width: 64,
                    height: 48,
                    borderRadius: 1.5,
                    overflow: "hidden",
                    cursor: "pointer",
                    flexShrink: 0,
                    border:
                      idx === currentIndex
                        ? "2px solid #38BDF8"
                        : "2px solid transparent",
                    opacity: idx === currentIndex ? 1 : 0.55,
                    transition: "all 0.2s ease",
                    "&:hover": { opacity: 1 },
                  }}
                >
                  <Box
                    component="img"
                    src={getImgSrc(item)}
                    alt={`Thumbnail ${idx + 1}`}
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
              ))}
            </Stack>
          )}
        </Box>
      </Modal>

      <Snackbar
        open={Boolean(toastMsg)}
        autoHideDuration={2800}
        onClose={() => setToastMsg("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="info"
          onClose={() => setToastMsg("")}
          sx={{ bgcolor: "#0F172A", color: "#FFFFFF", borderRadius: 2.5 }}
        >
          {toastMsg}
        </Alert>
      </Snackbar>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.985); }
            to { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </Box>
  );
};

export default PropertyDetails;