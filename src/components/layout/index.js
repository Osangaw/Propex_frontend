import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  useTheme,
  useMediaQuery,
  AppBar,
  Toolbar,
  Button,
  Avatar,
  Drawer,
  IconButton,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AddHomeWorkOutlinedIcon from "@mui/icons-material/AddHomeWorkOutlined";
import FormatListBulletedOutlinedIcon from "@mui/icons-material/FormatListBulletedOutlined";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signout } from "../../actions/auth.Action";

const Layout = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const location = useLocation();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth || {});
  const bookmarkCount = useSelector(
    (state) => state.listing?.bookmarkIds?.length || 0
  );

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    dispatch(signout());
    setMobileOpen(false);
  };

  const getFirstName = (fullName) => {
    if (!fullName) return "User";
    return fullName.split(" ")[0];
  };

  const navLinkStyle = (path) => ({
    color: location.pathname === path ? "#0284C7" : "#0F172A",
    textDecoration: "none",
    fontSize: "0.925rem",
    fontWeight: location.pathname === path ? 700 : 500,
    transition: "color 0.2s ease",
  });

  const isLoginPage = location.pathname === "/login";
  const isSignupPage = location.pathname === "/signup";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "#FAFAFA",
      }}
    >
      {/* --- FROSTED GLASS HEADER --- */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
          color: "#0F172A",
          zIndex: 1100,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{ justifyContent: "space-between", height: 76 }}
          >
            {/* --- HEADER BRAND LOGO --- */}
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                textDecoration: "none",
                letterSpacing: "-0.03em",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "3px",
                  bgcolor: "#0284C7",
                  transform: "rotate(45deg)",
                }}
              />
              PROPEX<span style={{ color: "#0284C7" }}>.NG</span>
            </Typography>

            {/* Desktop Navigation */}
            {!isMobile ? (
              <Stack direction="row" spacing={3.5} alignItems="center">
                <Link to="/properties" style={navLinkStyle("/properties")}>
                  Explore Properties
                </Link>
                <Link
                  to="/create-listing"
                  style={navLinkStyle("/create-listing")}
                >
                  List a Property
                </Link>
                {auth.authenticate && (
                  <>
                    <Link
                      to="/my-listings"
                      style={navLinkStyle("/my-listings")}
                    >
                      My Listings
                    </Link>
                    <Link
                      to="/saved-listings"
                      style={{
                        ...navLinkStyle("/saved-listings"),
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      Saved
                      {bookmarkCount > 0 && (
                        <Box
                          component="span"
                          sx={{
                            bgcolor: "#E0F2FE",
                            color: "#0284C7",
                            fontSize: "0.72rem",
                            fontWeight: 800,
                            px: 0.85,
                            py: 0.15,
                            borderRadius: "999px",
                            lineHeight: 1.4,
                          }}
                        >
                          {bookmarkCount}
                        </Box>
                      )}
                    </Link>
                  </>
                )}

                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ height: 24, alignSelf: "center" }}
                />

                {auth.authenticate ? (
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Stack
                      direction="row"
                      spacing={1.2}
                      alignItems="center"
                      sx={{
                        bgcolor: "#F1F5F9",
                        px: 1.5,
                        py: 0.6,
                        borderRadius: "999px",
                        border: "1px solid rgba(15, 23, 42, 0.06)",
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 26,
                          height: 26,
                          bgcolor: "#0F172A",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                        }}
                      >
                        {getFirstName(auth.user?.name)[0]?.toUpperCase()}
                      </Avatar>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        color="#0F172A"
                      >
                        {getFirstName(auth.user?.name)}
                      </Typography>
                    </Stack>

                    <Button
                      onClick={handleLogout}
                      variant="outlined"
                      size="small"
                      sx={{
                        borderColor: "rgba(15, 23, 42, 0.18)",
                        color: "#0F172A",
                        "&:hover": {
                          borderColor: "#EF4444",
                          color: "#EF4444",
                          bgcolor: "#FEF2F2",
                        },
                      }}
                    >
                      Log out
                    </Button>
                  </Stack>
                ) : (
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {!isLoginPage && (
                      <Button
                        component={Link}
                        to="/login"
                        sx={{ color: "#0F172A" }}
                      >
                        Sign in
                      </Button>
                    )}
                    {!isSignupPage && (
                      <Button
                        component={Link}
                        to="/signup"
                        variant="contained"
                        color="primary"
                      >
                        Get started
                      </Button>
                    )}
                  </Stack>
                )}
              </Stack>
            ) : (
              <IconButton
                onClick={() => setMobileOpen(true)}
                sx={{ color: "#0F172A" }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* --- MOBILE NAVIGATION DRAWER --- */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        <Box
          sx={{
            width: 280,
            p: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={4}
          >
            <Typography fontWeight={800}>MENU</Typography>
            <IconButton onClick={() => setMobileOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>

          <Stack spacing={2.5} sx={{ flexGrow: 1 }}>
            <Button
              component={Link}
              to="/properties"
              onClick={() => setMobileOpen(false)}
              sx={{ justifyContent: "flex-start", color: "#0F172A" }}
            >
              Explore Properties
            </Button>
            <Button
              component={Link}
              to="/create-listing"
              onClick={() => setMobileOpen(false)}
              startIcon={<AddHomeWorkOutlinedIcon />}
              sx={{ justifyContent: "flex-start", color: "#0F172A" }}
            >
              List a Property
            </Button>
            {auth.authenticate && (
              <>
                <Button
                  component={Link}
                  to="/my-listings"
                  onClick={() => setMobileOpen(false)}
                  startIcon={<FormatListBulletedOutlinedIcon />}
                  sx={{
                    justifyContent: "flex-start",
                    color:
                      location.pathname === "/my-listings"
                        ? "#0284C7"
                        : "#0F172A",
                    fontWeight:
                      location.pathname === "/my-listings" ? 700 : 500,
                  }}
                >
                  My Listings
                </Button>
                <Button
                  component={Link}
                  to="/saved-listings"
                  onClick={() => setMobileOpen(false)}
                  startIcon={<BookmarkBorderOutlinedIcon />}
                  sx={{
                    justifyContent: "flex-start",
                    color:
                      location.pathname === "/saved-listings"
                        ? "#0284C7"
                        : "#0F172A",
                    fontWeight:
                      location.pathname === "/saved-listings" ? 700 : 500,
                  }}
                >
                  Saved Listings{bookmarkCount > 0 ? ` (${bookmarkCount})` : ""}
                </Button>
              </>
            )}
            <Divider />
            {auth.authenticate ? (
              <>
                <Typography variant="body2" color="text.secondary" px={1}>
                  Signed in as <strong>{auth.user?.name}</strong>
                </Typography>
                <Button
                  onClick={handleLogout}
                  variant="outlined"
                  color="error"
                  fullWidth
                >
                  Log out
                </Button>
              </>
            ) : (
              <>
                {!isLoginPage && (
                  <Button
                    component={Link}
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    variant="outlined"
                    fullWidth
                  >
                    Sign in
                  </Button>
                )}
                {!isSignupPage && (
                  <Button
                    component={Link}
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    variant="contained"
                    fullWidth
                  >
                    Create account
                  </Button>
                )}
              </>
            )}
          </Stack>
        </Box>
      </Drawer>

      {/* --- MAIN CONTENT --- */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      {/* --- EDITORIAL MINIMAL FOOTER --- */}
      <Box sx={{ bgcolor: "#0F172A", color: "#F8FAFC", pt: 8, pb: 5 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1.2fr" },
              gap: 4,
              pb: 6,
            }}
          >
            <Box>
              <Typography
                variant="h6"
                fontWeight={800}
                mb={1.5}
                letterSpacing="-0.02em"
              >
                PROPEX<span style={{ color: "#38BDF8" }}>.NG</span>
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#94A3B8", maxWidth: 340, lineHeight: 1.7 }}
              >
                Verified residential and commercial properties across Abuja,
                Lagos, and Jos. Direct agent access with zero hidden middlemen.
              </Typography>
            </Box>

            <Box>
              <Typography
                variant="caption"
                fontWeight={700}
                sx={{ color: "#38BDF8", letterSpacing: 1 }}
              >
                DISCOVER
              </Typography>
              <Stack spacing={1.2} mt={2}>
                <Link
                  to="/properties"
                  style={{
                    color: "#CBD5E1",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                  }}
                >
                  All Listings
                </Link>
                <Link
                  to="/create-listing"
                  style={{
                    color: "#CBD5E1",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                  }}
                >
                  Post a Property
                </Link>
                {auth.authenticate && (
                  <>
                    <Link
                      to="/my-listings"
                      style={{
                        color: "#CBD5E1",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                      }}
                    >
                      My Listings
                    </Link>
                    <Link
                      to="/saved-listings"
                      style={{
                        color: "#CBD5E1",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                      }}
                    >
                      Saved Listings
                    </Link>
                  </>
                )}
              </Stack>
            </Box>

            <Box>
              <Typography
                variant="caption"
                fontWeight={700}
                sx={{ color: "#38BDF8", letterSpacing: 1 }}
              >
                DIRECT SUPPORT
              </Typography>
              <Stack spacing={1.2} mt={2}>
                <Typography variant="body2" sx={{ color: "#CBD5E1" }}>
                  support@propex.ng
                </Typography>
                <Typography variant="body2" sx={{ color: "#94A3B8" }}>
                  Jos • Abuja • Lagos
                </Typography>
              </Stack>
            </Box>
          </Box>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 3 }} />
          <Typography
            variant="caption"
            sx={{ color: "#64748B", display: "block", textAlign: "center" }}
          >
            © {new Date().getFullYear()} Propex Nigeria. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default Layout;