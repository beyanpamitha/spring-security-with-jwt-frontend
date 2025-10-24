import { Button, HStack, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

const Navbar: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("jwtToken")
  );

  // Listen for changes in localStorage (login/logout)
  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem("jwtToken"));
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    setIsLoggedIn(false); // update navbar immediately
  };

  return (
    <HStack justify="space-between" w="full" px={6}>
      <Text fontSize={"40px"} fontWeight={"bold"} m={0}>
        Springboot Academy
      </Text>
      <HStack>
        {isLoggedIn ? (
          <Button bg={"red"} onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <>
            <Button
              bg={"blue"}
              onClick={() => (window.location.href = "/signup")}
            >
              Singup
            </Button>
            <Button
              bg={"green"}
              onClick={() => (window.location.href = "/login")}
            >
              Login
            </Button>
          </>
        )}
      </HStack>
    </HStack>
  );
};

export default Navbar;
