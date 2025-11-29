import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function HeadingPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        backgroundImage: "url('/dashboard.png')", // ✅ Image from public folder
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
        backdropFilter: "brightness(0.9)", // optional
      }}
    >
      <Typography
        variant="h3"
        sx={{ color: "#fff", mb: 2, textAlign: "center" }}
      >
        🌐 Event Management System for Online
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: "#fff", maxWidth: 600, mb: 4, textAlign: "center" }}
      >
        Manage, Organize, and Join Events from Anywhere, Anytime!
      </Typography>

      <Box>
        <Button
          onClick={() => navigate("/login")}
          sx={{
            backgroundColor: "#22c55e",
            color: "#fff",
            px: 3,
            py: 1,
            mr: 2,
            borderRadius: 2,
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#16a34a" },
          }}
        >
          Login
        </Button>

        <Button
          onClick={() => navigate("/register")}
          sx={{
            backgroundColor: "#facc15",
            color: "#000",
            px: 3,
            py: 1,
            borderRadius: 2,
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#eab308" },
          }}
        >
          Register
        </Button>
      </Box>
    </Box>
  );
}

export default HeadingPage;
