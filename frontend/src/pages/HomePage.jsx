// frontend/src/pages/HomePage.jsx
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
} from "@mui/material";
import {
  CardGiftcard,
  People,
  ShoppingBag,
  Favorite,
} from "@mui/icons-material";

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const features = [
    {
      icon: <CardGiftcard sx={{ fontSize: 60, color: "primary.main" }} />,
      title: "Secret Santa Matching",
      description:
        "Get randomly paired with someone to exchange gifts anonymously",
    },
    {
      icon: <ShoppingBag sx={{ fontSize: 60, color: "secondary.main" }} />,
      title: "Create Wishlists",
      description: "Add up to 3 products from Amazon, Flipkart, or Myntra",
    },
    {
      icon: <People sx={{ fontSize: 60, color: "success.main" }} />,
      title: "Easy Participation",
      description: "Simple one-click join to participate in events",
    },
    {
      icon: <Favorite sx={{ fontSize: 60, color: "error.main" }} />,
      title: "Spread Joy",
      description: "Make someone happy with the perfect gift",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          color: "white",
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h2"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontSize: { xs: "2rem", md: "3rem" },
                mb: 2,
              }}
            >
              🎅 Secret Santa Gift Exchange
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                opacity: 0.95,
                fontSize: { xs: "1.1rem", md: "1.5rem" },
              }}
            >
              Join the fun! Get matched, create wishlists, and spread holiday
              cheer
            </Typography>

            {user ? (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent="center"
              >
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={() => navigate("/")}
                  sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
                >
                  View Active Events
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/products")}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    color: "white",
                    borderColor: "white",
                    "&:hover": {
                      borderColor: "white",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  Browse Products
                </Button>
              </Stack>
            ) : (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent="center"
              >
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={() => navigate("/register")}
                  sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
                >
                  Get Started Free
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/login")}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    color: "white",
                    borderColor: "white",
                    "&:hover": {
                      borderColor: "white",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  Login
                </Button>
              </Stack>
            )}
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          gutterBottom
          sx={{ mb: 2 }}
        >
          How It Works
        </Typography>
        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ mb: 6, maxWidth: 600, mx: "auto" }}
        >
          Join our Secret Santa platform in just a few simple steps and start
          spreading joy!
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: "100%",
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      {!user && (
        <Box
          sx={{
            bgcolor: "primary.main",
            color: "white",
            py: 8,
            textAlign: "center",
          }}
        >
          <Container maxWidth="md">
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Ready to Join the Fun?
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
              Create an account now and participate in the next Secret Santa
              event!
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => navigate("/register")}
              sx={{ px: 5, py: 1.5, fontSize: "1.1rem" }}
            >
              Sign Up Now
            </Button>
          </Container>
        </Box>
      )}
    </>
  );
};

export default HomePage;
