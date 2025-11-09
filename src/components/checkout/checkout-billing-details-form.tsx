import type { CheckoutFormType } from "@/validations/checkout";
import { Box, Checkbox, Stack, TextInput } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";

interface Props {
  form: UseFormReturnType<CheckoutFormType>;
}

export default function CheckoutBillingDetailsForm({ form }: Props) {
  return (
    <Box className="w-full md:w-[60%]">
      <Stack gap="md" w={{ base: "100%" }}>
        <TextInput
          label="First Name"
          required
          radius="md"
          {...form.getInputProps("firstName")}
          key={form.key("firstName")}
          classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
        />

        <TextInput
          label="Company Name"
          radius="md"
          key={form.key("companyName")}
          {...form.getInputProps("companyName")}
          classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
        />

        <TextInput
          label="Street Address"
          required
          radius="md"
          key={form.key("streetAddress")}
          {...form.getInputProps("streetAddress")}
          classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
        />

        <TextInput
          label="Apartment, floor, etc. (optional)"
          radius="md"
          key={form.key("apartment")}
          {...form.getInputProps("apartment")}
          classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
        />

        <TextInput
          label="Town/City"
          required
          radius="md"
          key={form.key("city")}
          {...form.getInputProps("city")}
          classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
        />

        <TextInput
          label="Phone Number"
          required
          radius="md"
          key={form.key("phone")}
          {...form.getInputProps("phone")}
          classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
        />

        <TextInput
          label="Email Address"
          required
          radius="md"
          key={form.key("email")}
          {...form.getInputProps("email")}
          classNames={{ input: "!bg-[#F8F8F8] !border-none" }}
        />

        <Checkbox
          mt="md"
          label="Save this information for faster checkout next time"
          key={form.key("saveInfo")}
          {...form.getInputProps("saveInfo", { type: "checkbox" })}
          color="red"
          radius="sm"
        />
      </Stack>
    </Box>
  );
}
