import {
  Box,
  Button,
  Card,
  CardBody,
  Field,
  Heading,
  HStack,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FaGoogle, FaFacebook, FaXTwitter } from "react-icons/fa6";
import { useState } from "react";
import apiClient from "@/services/api-client";

const SignupForm = () => {
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userFirstName, setUserFirstName] = useState("");
  const [userLastName, setUserLastName] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.currentTarget as HTMLFormElement;
    // ensure native validation runs and shows messages
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    try {
      await apiClient.post("/user/register-new-user", {
        userName,
        userPassword,
        userFirstName,
        userLastName,
        userRole: "User", //fixed value
      });
      setIsRegistered(true);
    } catch (error) {
      console.error("Registration failed: ", error);
      setErrorMessage("Registration failed. Please try again.");
    }
  };

  //to show success message, if registration completed
  if (isRegistered) {
    return (
      <Box
        w="100%"
        maxW="500px"
        mx="auto"
        mt="100px"
        p="6"
        borderWidth="1px"
        borderRadius="lg"
        boxShadow="lg"
        textAlign="center"
      >
        <Card.Root>
          <CardBody>
            <Heading size="md" mb={4}>
              Member registration successful 🎉
            </Heading>
            <Text mb={6}>Please login to your account.</Text>
            <RouterLink to="/login">
              <Button
                bg="orange.300"
                _hover={{ bg: "orange.400" }}
                color="white"
              >
                Go to Login
              </Button>
            </RouterLink>
          </CardBody>
        </Card.Root>
      </Box>
    );
  }

  return (
    <div>
      <Heading
        justifyContent={"center"}
        alignItems={"center"}
        textAlign={"center"}
        mt={10}
      >
        Open Up Your Springboot Academy Account Now!
      </Heading>
      <Text
        fontStyle={"italic"}
        justifyContent={"center"}
        alignItems={"center"}
        textAlign={"center"}
        mt={1}
      >
        Already a member?{" "}
        <RouterLink
          to="/login"
          style={{ color: "blue", textDecoration: "underline" }}
        >
          Login
        </RouterLink>
      </Text>
      <Box
        w="100%"
        maxW="600px"
        mx="auto"
        mt="10"
        p="6"
        borderWidth="1px"
        borderRadius="lg"
        boxShadow="lg"
      >
        <form onSubmit={handleSubmit}>
          <VStack align={"center"}>
            <HStack w="100%">
              <Field.Root ml="40px">First name:</Field.Root>
              <Input
                name="firstName"
                placeholder="Enter your First name"
                type="text"
                width="1000px"
                value={userFirstName}
                required
                onChange={(e) => setUserFirstName(e.target.value)}
              />
            </HStack>
            <HStack w="100%">
              <Field.Root ml="40px">Last name:</Field.Root>
              <Input
                name="lastName"
                placeholder="Enter your Last name"
                type="text"
                width="1000px"
                value={userLastName}
                required
                onChange={(e) => setUserLastName(e.target.value)}
              />
            </HStack>
            <HStack w="100%">
              <Field.Root ml="40px">Email:</Field.Root>
              <Input
                name="email"
                placeholder="Enter your Email"
                type="text"
                width="1000px"
                value={userName}
                required
                onChange={(e) => setUserName(e.target.value)}
              />
            </HStack>
            <HStack w="100%">
              <Field.Root ml="40px">Password:</Field.Root>
              <Input
                name="password"
                placeholder="Enter your Password"
                type="password"
                width="1000px"
                value={userPassword}
                required
                onChange={(e) => setUserPassword(e.target.value)}
              />
            </HStack>

            {errorMessage && (
              <Text color="red.500" mt={2}>
                {errorMessage}
              </Text>
            )}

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
              Signup
            </Button>
            <HStack>
              <Text>- Or -</Text>
            </HStack>
            <HStack flexDirection={"column"}>
              <Button
                type="button"
                bg={"black"}
                color={"white"}
                borderColor="whiteAlpha.400"
                justifyContent={"center"}
                width="400px"
                mt={4}
                _hover={{
                  bg: "white",
                  color: "black",
                  // transform: "scale(1.05)",
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <FaGoogle style={{ marginRight: "8px" }} />
                Login with Google
              </Button>
              <Button
                type="button"
                bg={"black"}
                color={"white"}
                borderColor="whiteAlpha.400"
                justifyContent={"center"}
                width="400px"
                mt={4}
                _hover={{
                  bg: "white",
                  color: "black",
                  // transform: "scale(1.05)",
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <FaFacebook style={{ marginRight: "8px" }} />
                Login with Facebook
              </Button>
              <Button
                type="button"
                bg={"black"}
                color={"white"}
                borderColor="whiteAlpha.400"
                justifyContent={"center"}
                width="400px"
                mt={4}
                _hover={{
                  bg: "white",
                  color: "black",
                  // transform: "scale(1.05)",
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <FaXTwitter style={{ marginRight: "8px" }} />
                Login with X
              </Button>
            </HStack>
          </VStack>
        </form>
      </Box>
    </div>
  );
};

export default SignupForm;
