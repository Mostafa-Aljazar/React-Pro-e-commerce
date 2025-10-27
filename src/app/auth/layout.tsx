import { Flex, Image, Stack } from "@mantine/core";
import { Outlet } from "react-router-dom";
import { Image_Auth } from "@/assets/auth";

export default function AuthLayout() {
  return (
    <Flex
      direction={{ base: "column", md: "row" }}
      pt={{ base: 0, md: 50 }}
      className="rounded-b-3xl"
      gap={{ base: 20, md: 0 }}
    >
      <Stack
        justify="center"
        align="center"
        w={"100%"}
        className="bg-blue-sky md:rounded-none rounded-b-3xl overflow-hidden"
      >
        <Image src={Image_Auth} alt="Sign Up" w={"100%"} />
      </Stack>

      <Stack justify="center" align="center" w={"100%"} my={"auto"} h={"100%"}>
        <Stack className="w-[90%] md:w-[80%] lg:w-[60%]">
          <Outlet />
        </Stack>
      </Stack>
    </Flex>
  );
}
