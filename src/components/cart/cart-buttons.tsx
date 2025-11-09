import { Button, Group } from "@mantine/core";

export default function CartButtons() {
  return (
    <Group mt={20} justify="space-between" wrap="wrap" gap={10}>
      <Button
        variant="outline"
        bg="white"
        radius={5}
        className="border-2 border-gray-400"
        fw={500}
        c="dark"
        w={{ base: "100%", sm: "auto" }}
      >
        Return To Shop
      </Button>
      <Button
        variant="outline"
        bg="white"
        radius={5}
        className="border-2 border-gray-400"
        fw={500}
        c="dark"
        w={{ base: "100%", sm: "auto" }}
      >
        Update Cart
      </Button>
    </Group>
  );
}
