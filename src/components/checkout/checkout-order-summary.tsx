import { useCartStore } from "@/store/cart-store";
import type { CheckoutFormType } from "@/validations/checkout";
import {
  Box,
  Button,
  Divider,
  Group,
  Image,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Text,
} from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";

interface Props {
  form: UseFormReturnType<CheckoutFormType>;
}

export default function CheckoutOrderSummary({ form }: Props) {
  const items = useCartStore((state) => state.items);
  const total = items.reduce(
    (acc, item) => acc + item.product.price * Number(item.quantity),
    0
  );

  return (
    <Stack
      gap="md"
      w={{ base: "100%", md: "50%" }}
      className="shadow md:shadow-none p-5 md:p-0 border-2 border-gray-200 md:border-none rounded-md"
    >
      <Stack gap="sm">
        {items.map((item, index) => (
          <Group
            key={`cart-item-${index}`}
            justify="space-between"
            wrap="nowrap"
          >
            <Group gap={10}>
              <Box w={50} h={50}>
                <Image src={item.product.thumbnail} alt={item.product.title} />
              </Box>
              <Text fz={15}>{item.product.title}</Text>
            </Group>
            <Text fz={15}>${item.product.price * item.quantity}</Text>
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

      <RadioGroup {...form.getInputProps("paymentMethod")}>
        <Stack gap={8}>
          <Radio
            value="bank"
            label={
              <Text size="sm" c="dark">
                Bank Transfer
              </Text>
            }
            color="red"
          />
          <Radio
            value="cash"
            label={
              <Text size="sm" c="dark">
                Cash on Delivery
              </Text>
            }
            color="red"
          />
        </Stack>
      </RadioGroup>

      <Group w="100%" gap="xs" wrap="nowrap">
        <Input
          {...form.getInputProps("coupon")}
          placeholder="Coupon Code"
          radius="sm"
          flex={1}
        />
        <Button radius="sm" fw={500} className="!bg-red-dark">
          Apply
        </Button>
      </Group>

      <Button
        type="submit"
        radius="sm"
        fw={500}
        size="md"
        className="!bg-red-dark"
      >
        Place Order
      </Button>
    </Stack>
  );
}
