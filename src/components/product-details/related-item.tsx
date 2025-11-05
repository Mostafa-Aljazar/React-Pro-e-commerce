import { SimpleGrid, Stack } from "@mantine/core";
import { SectionHeader } from "../common/section-header";
import { BEST_SELLING_PRODUCTS } from "@/contents";
import { ProductCard } from "../common/product-card";

export default function RelatedItem() {
  return (
    <Stack gap={20} mt={{ base: 20, md: 50 }}>
      <Stack gap={10} mb={20}>
        <SectionHeader label="Related Item" />
      </Stack>

      <SimpleGrid
        cols={{ base: 2, md: 2, lg: 4 }}
        spacing={30}
        verticalSpacing={20}
      >
        {BEST_SELLING_PRODUCTS.map((product, i) => (
          <ProductCard key={i} {...product} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}
