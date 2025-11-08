import { Center, Text, Button, ThemeIcon } from "@mantine/core";
import { XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function ProductNotFound() {
  const navigate = useNavigate();

  return (
    <Center p={40} style={{ flexDirection: "column" }}>
      <ThemeIcon size={80} radius="xl" color="red" variant="light" mb="lg">
        <XCircle size={48} />
      </ThemeIcon>

      <Text fz={28} fw={700} mb="sm" ta="center">
        Product Not Found
      </Text>

      <Text c="dark" fz="md" mb="lg" ta="center" style={{ maxWidth: 400 }}>
        The product you are looking for does not exist, has been removed, or is
        temporarily unavailable. Please check back later.
      </Text>

      <Button
        size="md"
        radius="md"
        fw={500}
        className="!bg-red-dark"
        onClick={() => navigate("/")}
      >
        Back to Home
      </Button>
    </Center>
  );
}
