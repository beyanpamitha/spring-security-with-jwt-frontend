import "./App.css";
import { Box, Grid, GridItem } from "@chakra-ui/react";
import HomePage from "./components/components/HomePage";
import Navbar from "./components/components/Navbar";
import Footer from "./components/components/Footer";
import LoginForm from "./components/components/LoginForm";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "./components/components/AdminDashboard";
import UserDashboard from "./components/components/UserDashboard";
import ProtectedRoute from "./components/components/ProtectedRoute";
import Unauthorized from "./components/components/Unauthorized";
import SignupForm from "./components/components/SignupForm";

function App() {
  return (
    <Router>
      <Grid
        w="full"
        templateAreas={{
          base: `"nav" "main" "footer"`,
          lg: `"nav nav" "main main" "footer footer"`,
        }}
      >
        {/* Navbar */}
        <GridItem
          area="nav"
          w="full"
          position={"sticky"}
          top={0}
          zIndex={1}
          p={0}
          m={0}
        >
          <Navbar />
        </GridItem>

        {/* Main */}
        <GridItem area="main" minHeight={"100vh"}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignupForm />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="/login" element={<LoginForm />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="ROLE_Admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user"
              element={
                <ProtectedRoute requiredRole="ROLE_User">
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </GridItem>

        {/* Footer */}
        <GridItem area="footer" w="full">
          <Box w="full" textAlign="center" p={4}>
            <Footer />
          </Box>
        </GridItem>
      </Grid>
    </Router>
  );
}

export default App;
