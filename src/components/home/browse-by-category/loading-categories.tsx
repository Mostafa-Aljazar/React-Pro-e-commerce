import { SectionHeader } from "@/components/common/section-header";
import { Group, Loader, Skeleton, Stack, Title } from "@mantine/core";

export default function LoadingCategories() {
  return (
    <section className="mx-auto py-10 md:py-16 container">
      <Stack gap={20}>
        <Stack gap={10} mb={20}>
          <SectionHeader label="Categories" />
          <Group justify="space-between" flex={1} w={"100%"}>
            <Title
              order={2}
              fz={{ base: 20, sm: 28, md: 32 }}
              fw={700}
              textWrap="nowrap"
            >
              Browse By Category
            </Title>
            <Loader size="sm" />
          </Group>
        </Stack>

        <Group gap="md">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} height={145} width={170} radius="md" animate />
          ))}
        </Group>
      </Stack>
    </section>
  );
}
