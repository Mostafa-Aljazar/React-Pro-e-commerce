import { useCartStore } from "@/store/cart-store";
import { Box, Flex, Image, NumberInput, Table, Text } from "@mantine/core";

export default function CartTable() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const rows = items.map((item, index) => (
    <Table.Tr key={index} className="shadow-xs">
      <Table.Td w={{ base: "50%", md: "40%" }}>
        <Flex
          direction={{ base: "row", sm: "row", md: "row" }}
          gap={10}
          align="center"
          wrap="nowrap"
        >
          <Image
            src={item.product.thumbnail}
            alt={item.product.title}
            w={50}
            h={50}
          />
          <Text fz={{ base: 14, md: 16 }} fw={400}>
            {item.product.title}
          </Text>
        </Flex>
      </Table.Td>
      <Table.Td w={{ base: "25%", md: "20%" }} fz={{ base: 14, md: 16 }}>
        ${item.product.price}
      </Table.Td>
      <Table.Td w={{ base: "25%", md: "20%" }}>
        <NumberInput
          value={item.quantity}
          radius={5}
          min={1}
          size="sm"
          w={70}
          onChange={(value) =>
            value && updateQuantity(item.product.id, Number(value))
          }
        />
      </Table.Td>
      <Table.Td w={{ base: "30%", md: "20%" }} fz={{ base: 14, md: 16 }}>
        ${item.product.price * item.quantity}
      </Table.Td>
    </Table.Tr>
  ));

  return (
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
  );
}
