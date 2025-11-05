import { Image_Item_Card } from "@/assets/home";
import {
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  Flex,
  Group,
  Image,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";

const elements = [
  {
    product: { image: Image_Item_Card, name: "App Store Gift Card" },
    price: 50.0,
    quantity: 1,
    subtotal: 50.0,
  },
  {
    product: { image: Image_Item_Card, name: "App Store Gift Card" },
    price: 50.0,
    quantity: 5,
    subtotal: 250.0,
  },
];

export default function CheckoutPage() {
  const total = elements.reduce((acc, item) => acc + item.subtotal, 0);

  return (
    <Box py={40} bg="white">
      <Container size="lg">
        <Stack gap={10}>
          <Text c="gray" fz={14}>
            Account / My Account / Product / View Cart /{" "}
            <Text span c="black">
              Checkout
            </Text>
          </Text>
          <Title order={2} fw={500}>
            Billing Details
          </Title>
        </Stack>

        <Flex
          mt={30}
          direction={{ base: "column", md: "row" }}
          gap={{ base: 50, md: 20, lg: 120 }}
          align="start"
        >
          <Stack w={{ base: "100%", md: "60%" }} gap="md">
            <TextInput
              label="First Name"
              required
              radius="md"
              classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
            />
            <TextInput
              label="Company Name"
              radius="md"
              classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
            />
            <TextInput
              label="Street Address"
              required
              radius="md"
              classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
            />
            <TextInput
              label="Apartment, floor, etc. (optional)"
              radius="md"
              classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
            />
            <TextInput
              label="Town/City"
              required
              radius="md"
              classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
            />
            <TextInput
              label="Phone Number"
              required
              radius="md"
              classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
            />
            <TextInput
              label="Email Address"
              required
              radius="md"
              classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
            />

            <Checkbox
              label="Save this information for faster checkout next time"
              color="red"
              radius="sm"
            />
          </Stack>

          <Stack
            gap="md"
            w={{ base: "100%", md: "50%" }}
            className="shadow md:shadow-none p-5 md:p-0 border-2 border-gray-200 md:border-none rounded-md"
          >
            <Stack gap="sm">
              {elements.map((item, i) => (
                <Group key={i} justify="space-between" wrap="nowrap">
                  <Group gap={10}>
                    <Box w={50} h={50}>
                      <Image src={item.product.image} alt={item.product.name} />
                    </Box>

                    <Text fz={15}>{item.product.name}</Text>
                  </Group>
                  <Text fz={15}>${item.subtotal.toFixed(2)}</Text>
                </Group>
              ))}
            </Stack>

            <Divider my="sm" />

            <Stack gap={5}>
              <Group justify="space-between">
                <Text>Subtotal</Text>
                <Text>${total.toFixed(2)}</Text>
              </Group>
              <Group justify="space-between">
                <Text>Shipping</Text>
                <Text>Free</Text>
              </Group>
              <Divider />
              <Group justify="space-between">
                <Text fw={600}>Total</Text>
                <Text fw={600}>${total.toFixed(2)}</Text>
              </Group>
            </Stack>

            <RadioGroup>
              <Stack gap={8}>
                <Radio
                  value="bank"
                  label={
                    <Text size="sm" c={"dark"}>
                      Bank Transfer
                    </Text>
                  }
                  color="red"
                />
                <Radio
                  value="cash"
                  label={
                    <Text size="sm" c={"dark"}>
                      Cash on Delivery
                    </Text>
                  }
                  color="red"
                />
              </Stack>
            </RadioGroup>

            <Group w="100%" gap="xs" wrap="nowrap">
              <Input placeholder="Coupon Code" radius="sm" flex={1} />
              <Button radius="sm" fw={500} className="!bg-red-dark">
                Apply
              </Button>
            </Group>

            <Button radius="sm" fw={500} size="md" className="!bg-red-dark">
              Place Order
            </Button>
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
}
