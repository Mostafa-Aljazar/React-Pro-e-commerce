import { Button, Group, SimpleGrid, Stack, Title } from "@mantine/core";
import { SectionHeader } from "../../common/section-header";
import { ProductCard } from "../../common/product-card";
import { useEffect, useState } from "react";
import type { Product } from "@/@types/product.type";
import { getProductsByCategory } from "@/actions/getProductsByCategory";
import LoadingCategories from "../browse-by-category/loading-categories";

export default function BestSellingProductsSection() {
  const flashSaleEnd = new Date();
  flashSaleEnd.setDate(flashSaleEnd.getDate() + 3);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductsByCategory({ categorySlug: "groceries" })
      .then((res) => setProducts(res.products))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingCategories />;

  return (
    <section className="mx-auto mb-2 md:mb-5 py-10 md:py-16 container">
      <Stack gap={20}>
        <Stack gap={10} mb={20}>
          <SectionHeader label="This Month" />

          <Group justify="space-between" flex={1} w={"100%"}>
            <Title
              order={2}
              fz={{ base: 20, sm: 28, md: 32 }}
              fw={700}
              textWrap="nowrap"
            >
              Best Selling Products
            </Title>

            <Button
              size={"sm"}
              w={{ base: 100, md: 160 }}
              h={{ base: 35, md: 56 }}
              radius={"xs"}
              fw={500}
              fz={"sm"}
              className="!bg-red-dark"
            >
              View All
            </Button>
          </Group>
        </Stack>

        <SimpleGrid
          cols={{ base: 2, md: 2, lg: 4 }}
          spacing={30}
          verticalSpacing={20}
        >
          {products.slice(0, 8).map((product, i) => (
            <ProductCard key={i} product={product} />
          ))}
        </SimpleGrid>
      </Stack>
    </section>
  );
}
