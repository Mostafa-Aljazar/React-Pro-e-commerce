import { PAGE_ROUTES } from "@/constants/routes";
import { Button, Group, Stack, Text, TextInput } from "@mantine/core";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <Stack className="w-full" gap={0}>
      <Stack gap={10}>
        <Text fw={500} fz={{ base: 24, md: 30, lg: 36 }}>
          Log in to Exclusive
        </Text>
        <Text fw={400} fz={16}>
          Enter your details below
        </Text>
      </Stack>
      <Stack gap={10}>
        <TextInput
          placeholder="Email or Phone Number"
          className="!pl-0 !border-b-1 !border-b-gray-500"
          classNames={{
            input: "!outline-none !border-none placeholder:!font-normal !pl-0",
          }}
        />
        <TextInput
          placeholder="Password"
          className="!pl-0 !border-b-1 !border-b-gray-500"
          classNames={{
            input: "!outline-none !border-none placeholder:!font-normal !pl-0",
          }}
        />
      </Stack>
      <Group justify="space-between" mt={20}>
        <Button className="!bg-red-dark !font-normal" radius={0}>
          Log In
        </Button>

        <Link to={PAGE_ROUTES.AUTH.LOGIN} className="text-red-dark">
          Forget Password?
        </Link>
      </Group>
    </Stack>
  );
}
