import { PAGE_ROUTES } from "@/constants/routes";
import { useCartStore } from "@/store/cart-store";
import { Button, Flex, Group, Input, Stack, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";

export default function CartCheckout() {
  const items = useCartStore((state) => state.items);

  const totalPrice = items
    .reduce((prev, item) => prev + item.product.price * item.quantity, 0)
    .toFixed(2);

  const navigate = useNavigate();
  return (
    <Flex
      direction={{ base: "column", md: "row" }}
      mt={50}
      gap={{ base: 30, md: 20 }}
      align="start"
    >
      <Group w={{ base: "100%", md: "50%" }} gap={10} wrap="nowrap">
        <Input
          placeholder="Coupon Code"
          radius={4}
          w={{ base: "100%", md: "80%" }}
          maw={300}
        />
        <Button
          radius={4}
          fw={500}
          fz={{ base: 14, lg: 16 }}
          className="!bg-red-dark"
          w={{ base: "50%", sm: "fit-content" }}
        >
          Apply Coupon
        </Button>
      </Group>

      <Stack w={{ base: "100%", md: "50%" }} align="flex-end">
        <Stack
          w={{ base: "100%", lg: "80%" }}
          align="flex-start"
          px={20}
          py={20}
          className="border border-gray-300 rounded-sm"
        >
          <Text fw={500} fz={20} className="!text-black">
            Cart Total
          </Text>

          <Group
            justify="space-between"
            className="py-2 border-gray-300 border-b w-full"
          >
            <Text>Subtotal</Text>
            <Text>${totalPrice}</Text>
          </Group>

          <Group
            justify="space-between"
            className="py-2 border-gray-300 border-b w-full"
          >
            <Text>Shipping</Text>
            <Text>Free</Text>
          </Group>

          <Group justify="space-between" className="py-2 w-full">
            <Text>Total</Text>
            <Text>${totalPrice}</Text>
          </Group>

          <Button
            radius={4}
            fw={400}
            className="!bg-red-dark mx-auto !w-full md:!w-fit"
            onClick={() => navigate(PAGE_ROUTES.CHECKOUT)}
          >
            Proceed to Checkout
          </Button>
        </Stack>
      </Stack>
    </Flex>
  );
}
