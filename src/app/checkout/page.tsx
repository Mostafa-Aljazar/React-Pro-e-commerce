import { Box, Container, Flex, Stack, Text, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { checkoutSchema, type CheckoutFormType } from "@/validations/checkout";
import CheckoutBillingDetailsForm from "@/components/checkout/checkout-billing-details-form";
import CheckoutOrderSummary from "@/components/checkout/checkout-order-summary";

export default function CheckoutPage() {
  const form = useForm<CheckoutFormType>({
    initialValues: {
      firstName: "",
      companyName: "",
      streetAddress: "",
      apartment: "",
      city: "",
      phone: "",
      email: "",
      saveInfo: false,
      paymentMethod: "bank",
      coupon: "",
    },
    validate: zod4Resolver(checkoutSchema),
    mode: "uncontrolled",
  });

  const handleSubmit = (values: CheckoutFormType) => {
    console.log("Checkout values:", values);
    // call your checkout API here
  };

  return (
    <Box py={40} bg="white">
      <Container size="lg">
        <Stack gap={10}>
          <Text c="gray" fz={14}>
            Account / My Account / Product / View Cart /
            <Text span c="black">
              Checkout
            </Text>
          </Text>
          <Title order={2} fw={500}>
            Billing Details
          </Title>
        </Stack>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Flex
            mt={30}
            direction={{ base: "column", md: "row" }}
            gap={{ base: 50, md: 20, lg: 120 }}
            align="start"
          >
            <CheckoutBillingDetailsForm form={form} />

            <CheckoutOrderSummary form={form} />
          </Flex>
        </form>
      </Container>
    </Box>
  );
}
