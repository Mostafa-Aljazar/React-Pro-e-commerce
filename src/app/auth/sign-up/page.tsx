import { PAGE_ROUTES } from "@/constants/routes";
import { Button, Group, Stack, Text, TextInput } from "@mantine/core";
import { Chrome } from "lucide-react";
import { Link } from "react-router-dom";

export default function SignUpPage() {
  return (
    <Stack className="w-full" gap={0}>
      <Stack gap={10}>
        <Text fw={500} fz={{ base: 24, md: 30, lg: 36 }}>
          Create an account
        </Text>
        <Text fw={400} fz={16}>
          Enter your details below
        </Text>
      </Stack>
      <Stack gap={10}>
        <TextInput
          placeholder="Name"
          className="!pl-0 !border-b-1 !border-b-gray-500"
          classNames={{
            input: "!outline-none !border-none placeholder:!font-normal !pl-0",
          }}
        />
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
      <Stack gap={10} mt={20}>
        <Button className="!bg-red-dark !font-normal" radius={0}>
          Create Account
        </Button>
        <Button
          variant="outline"
          className="!bg-white border border-gray-300 !font-normal text-black"
          c={"dark"}
          radius={0}
          leftSection={<Chrome size={24} />}
        >
          Sign up with Google
        </Button>
      </Stack>
      <Group mt={20} justify="center">
        <Text fw={400} fz={16}>
          Already have an account?
        </Text>
        <Link
          to={PAGE_ROUTES.AUTH.LOGIN}
          className="underline underline-offset-4"
        >
          Log in
        </Link>
      </Group>
    </Stack>
  );
}
