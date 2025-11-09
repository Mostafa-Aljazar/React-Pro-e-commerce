import CartButtons from "@/components/cart/cart-buttons";
import CartCheckout from "@/components/cart/cart-checkout";
import CartTable from "@/components/cart/cart-table";
import { PAGE_ROUTES } from "@/constants/routes";
import { Box, Container, Group, Text } from "@mantine/core";
import { Link } from "react-router-dom";

export default function CartPage() {
  return (
    <Box py={{ base: 20, md: 50 }} className="bg-white w-full min-h-screen">
      <Container size="lg">
        <Group gap={5}>
          <Link
            to={PAGE_ROUTES.HOME}
            className="font-normal text-gray-600 text-sm"
          >
            Home /
          </Link>
          <Text className="font-normal text-black text-sm">Cart</Text>
        </Group>

        <CartTable />

        <CartButtons />

        <CartCheckout />
      </Container>
    </Box>
  );
}
