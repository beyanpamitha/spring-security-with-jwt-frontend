import { Text } from "@chakra-ui/react";

const Unauthorized = () => {
  return (
    <>
      <Text
        fontSize="lg"
        fontWeight="bold"
        color="red.500"
        textAlign="center"
        border={"1px solid white"}
        p={10}
        margin={10}
      >
        Unauthorized! You do not have access to this page.
      </Text>
    </>
  );
};

export default Unauthorized;
