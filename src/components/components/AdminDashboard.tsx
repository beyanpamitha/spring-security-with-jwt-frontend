import { Text } from "@chakra-ui/react";

const AdminDashboard = () => {
  return (
    <>
      <Text
        fontSize="lg"
        textAlign="center"
        border={"1px solid white"}
        p={10}
        margin={10}
      >
        You are an Admin
      </Text>
    </>
  );
};

export default AdminDashboard;
