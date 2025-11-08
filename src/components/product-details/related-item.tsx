import { SimpleGrid, Stack } from "@mantine/core";
import { SectionHeader } from "../common/section-header";
import { ProductCard } from "../common/product-card";
import type { Product } from "@/@types/product.type";
import { useEffect, useState } from "react";
import LoadingCategories from "../home/browse-by-category/loading-categories";
import type { CategorySlug } from "@/@types/category.type";
import { getProductsByCategory } from "@/actions/getProductsByCategory";

export default function RelatedItem({
  categorySlug,
}: {
  categorySlug: CategorySlug;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductsByCategory({ categorySlug: categorySlug })
      .then((res) => setProducts(res.products.slice(0, 4)))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingCategories />;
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
        {products.map((product, i) => (
          <ProductCard key={i} product={product} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}
