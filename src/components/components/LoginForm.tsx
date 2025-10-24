import apiClient from "@/services/api-client";
import userAuth from "@/services/user-auth";
import {
  Box,
  Button,
  Field,
  Heading,
  HStack,
  Input,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await apiClient.post("/authentication", {
        username,
        userPassword,
      });

      const jwtToken = response.data.jwtToken;
      const rolesArray = response.data.user.role;
      const roleName =
        rolesArray && rolesArray.length > 0 ? rolesArray[0].roleName : "ROLE"; //To get the role name correctly

      if (jwtToken) {
        userAuth.setToken(jwtToken);
        userAuth.setRole(roleName);

        //Redirecting based on role
        if (roleName === "Admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
      }
    } catch (error) {
      console.error("Authentication failed: ", error);
    }
  };

  return (
    <Box
      w="100%"
      maxW="400px"
      mx="auto"
      mt="10"
      p="6"
      borderWidth="1px"
      borderRadius="lg"
      boxShadow="lg"
    >
      <Heading as="h2" size="lg" textAlign="center" mb="6">
        Login
      </Heading>

      <form onSubmit={handleSubmit}>
        <VStack align={"center"}>
          <HStack w="100%">
            <Field.Root ml="40px">Username</Field.Root>
            <Input
              placeholder="Enter your username"
              width="500px"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </HStack>
          <HStack w="100%">
            <Field.Root ml="40px">Password</Field.Root>
            <Input
              placeholder="Enter your password"
              type="password"
              width="500px"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
            />
          </HStack>

          <Button
            type="submit"
            bg={"wheat"}
            justifyContent={"center"}
            maxWidth={"100px"}
            mt={4}
            _hover={{
              bg: "orange.300",
              // transform: "scale(1.05)",
              transition: "all 0.2s ease-in-out",
            }}
          >
            Login
          </Button>
        </VStack>
      </form>
    </Box>
  );
};

export default LoginForm;
