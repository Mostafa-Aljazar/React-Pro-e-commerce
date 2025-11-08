import { Box, Divider, Group, Stack, Text } from "@mantine/core";
import { RefreshCcw, Truck } from "lucide-react";

interface DeliveryInfoProps {
  shippingInfo?: string;
  returnPolicy?: string;
}

export default function DeliveryInfo({
  shippingInfo = "Enter your postal code for Delivery Availability",
  returnPolicy = "Free 30 Days Delivery Returns. Details",
}: DeliveryInfoProps) {
  const infoItems = [
    {
      icon: <Truck size={30} color="black" />,
      title: "Free Delivery",
      description: shippingInfo,
      underline: true,
    },
    {
      icon: <RefreshCcw size={30} color="black" />,
      title: "Return Delivery",
      description: (
        <>
          {returnPolicy.split("Details")[0]}{" "}
          <Text component="span" fz={12} className="!underline cursor-pointer">
            Details
          </Text>
        </>
      ),
    },
  ];

  return (
    <Stack className="bg-white border border-gray-200">
      {infoItems.map((item, index) => (
        <Box key={index}>
          <Group gap="md" p="md" align="flex-start">
            <Box p={10}>{item.icon}</Box>
            <Stack gap={2}>
              <Text fw={600} fz="sm">
                {item.title}
              </Text>
              <Text
                fz="xs"
                c="dark"
                className={
                  item.underline ? "!underline !underline-offset-2" : ""
                }
              >
                {item.description}
              </Text>
            </Stack>
          </Group>
          {index < infoItems.length - 1 && <Divider />}
        </Box>
      ))}
    </Stack>
  );
}
