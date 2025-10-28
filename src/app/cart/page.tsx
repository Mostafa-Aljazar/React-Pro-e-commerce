import { Image_App_Store } from "@/assets/home";
import { PAGE_ROUTES } from "@/constants/routes";
import {
  Box,
  Button,
  Container,
  Flex,
  Group,
  Image,
  Input,
  NumberInput,
  Stack,
  Table,
  Text,
} from "@mantine/core";
import { Link } from "react-router-dom";

const elements = [
  {
    product: { image: Image_App_Store, name: "App Store Gift Card" },
    price: 50.0,
    quantity: 1,
    subtotal: 50.0,
  },
  {
    product: { image: Image_App_Store, name: "App Store Gift Card" },
    price: 50.0,
    quantity: 1,
    subtotal: 50.0,
  },
  {
    product: { image: Image_App_Store, name: "App Store Gift Card" },
    price: 50.0,
    quantity: 1,
    subtotal: 50.0,
  },
  {
    product: { image: Image_App_Store, name: "App Store Gift Card" },
    price: 50.0,
    quantity: 5,
    subtotal: 250.0,
  },
];

export default function CartPage() {
  const rows = elements.map((element, index) => (
    <Table.Tr key={index} className="shadow-xs">
      <Table.Td w={{ base: "50%", md: "40%" }}>
        <Flex
          direction={{ base: "row", sm: "row", md: "row" }}
          gap={10}
          align="center"
          wrap="nowrap"
        >
          <Image
            src={element.product.image}
            alt={element.product.name}
            w={50}
            h={50}
          />
          <Text fz={{ base: 14, md: 16 }} fw={400}>
            {element.product.name}
          </Text>
        </Flex>
      </Table.Td>
      <Table.Td w={{ base: "25%", md: "20%" }} fz={{ base: 14, md: 16 }}>
        ${element.price}
      </Table.Td>
      <Table.Td w={{ base: "25%", md: "20%" }}>
        <NumberInput
          defaultValue={element.quantity}
          radius={5}
          min={1}
          size="sm"
          w={70}
        />
      </Table.Td>
      <Table.Td w={{ base: "30%", md: "20%" }} fz={{ base: 14, md: 16 }}>
        ${element.subtotal}
      </Table.Td>
    </Table.Tr>
  ));

  const total = elements.reduce((acc, item) => acc + item.subtotal, 0);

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

        <Box mt={30} className="overflow-x-auto">
          <Table
            withRowBorders={false}
            highlightOnHover
            verticalSpacing="lg"
            className="w-full min-w-[600px] table-fixed"
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th w={{ base: "40%" }}>Product</Table.Th>
                <Table.Th w={{ base: "20%" }}>Price</Table.Th>
                <Table.Th w={{ base: "20%" }}>Quantity</Table.Th>
                <Table.Th w={{ base: "20%" }}>Subtotal</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </Box>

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
                <Text>${total}</Text>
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
                <Text>${total}</Text>
              </Group>

              <Button
                radius={4}
                fw={400}
                className="!bg-red-dark mx-auto !w-full md:!w-fit"
              >
                Proceed to Checkout
              </Button>
            </Stack>
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
}
