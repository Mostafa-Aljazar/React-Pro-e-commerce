import { Skeleton, Stack } from "@mantine/core";

export function ProductLoading() {
  return (
    <Stack gap="md" p={40} align="center">
      <Skeleton height={300} width={300} radius="sm" />
      <Skeleton height={28} width="50%" radius="sm" />
      <Skeleton height={20} width="30%" radius="sm" />
      <Skeleton height={16} width="80%" radius="sm" />
      <Skeleton height={16} width="70%" radius="sm" />
      <Skeleton height={40} width="60%" radius="sm" />
    </Stack>
  );
}
