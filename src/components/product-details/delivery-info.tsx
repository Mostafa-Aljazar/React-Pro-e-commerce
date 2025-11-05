import { Box, Divider, Group, Stack, Text } from "@mantine/core";
import { RefreshCcw, Truck } from "lucide-react";

export default function DeliveryInfo() {
  return (
    <Stack gap={0} className="bg-white border border-gray-200">
      <Group gap="md" p="md">
        <Box p={10}>
          <Truck color="black" size={30} />
        </Box>

        <Stack gap={0}>
          <Text fw={600} fz="sm">
            Free Delivery
          </Text>
          <Text fz="xs" c={"dark"} className="!underline !underline-offset-2">
            Enter your postal code for Delivery Availability
          </Text>
        </Stack>
      </Group>

      <Divider />

      <Group gap="md" p="md">
        <Box p={10}>
          <RefreshCcw color="black" size={30} />
        </Box>

        <Stack gap={0}>
          <Text fw={600} fz="sm">
            Return Delivery
          </Text>
          <Text fz="xs" c="dark">
            Free 30 Days Delivery Returns.{" "}
            <Text span c="dark" fz="xs" className="!underline cursor-pointer">
              Details
            </Text>
          </Text>
        </Stack>
      </Group>
    </Stack>
  );
}
