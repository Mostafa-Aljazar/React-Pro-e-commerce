import { Button, Flex, Group, Stack, Title } from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import { Carousel } from "@mantine/carousel";
import { SectionHeader } from "@/components/common/section-header";
import { CarouselSection } from "@/components/common/carousel-section";
import { CountdownTimer } from "@/components/common/countdown-timer";
import { CarouselControls } from "@/components/common/carousel-controls";
import { ProductCard } from "@/components/common/product-card";
import type { Product } from "@/@types/product.type";
import { getProductsByCategory } from "@/actions/getProductsByCategory";
import LoadingCategories from "../browse-by-category/loading-categories";

export default function FlashSalesSection() {
  const flashSaleEnd = new Date();
  flashSaleEnd.setDate(flashSaleEnd.getDate() + 3);

  const productEmblaRef = useRef<EmblaCarouselType | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductsByCategory({ categorySlug: "smartphones" })
      .then((res) => setProducts(res.products))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingCategories />;

  return (
    <section className="mx-auto py-10 md:py-16 container">
      <Stack gap={20} className="w-full">
        <Stack gap={10}>
          <SectionHeader label="Today's" />
          <Flex
            direction={{ base: "column", md: "row" }}
            align={{ base: "start", md: "center" }}
            gap={{ base: 10, md: 100 }}
          >
            <Title
              order={2}
              fz={{ base: 20, sm: 28, md: 32 }}
              fw={700}
              textWrap="nowrap"
            >
              Flash Sales
            </Title>
            <Group justify="space-between" flex={1} w={"100%"}>
              <CountdownTimer targetDate={flashSaleEnd} />

              <CarouselControls emblaRef={productEmblaRef} />
            </Group>
          </Flex>
        </Stack>

        <CarouselSection
          slideSize={{ base: "45%", md: "30%", lg: "23%" }}
          slideGap={{ base: 10, md: 15, lg: 20 }}
          emblaRef={productEmblaRef}
          slides={products}
          renderItem={(product, i) => (
            <Carousel.Slide key={i}>
              <ProductCard product={product} />
            </Carousel.Slide>
          )}
        />

        <Button
          radius={"xs"}
          c={"white"}
          mx={"auto"}
          fw={500}
          fz={16}
          h={{ base: 50, md: 56 }}
          w={{ base: 200, md: 230 }}
          className="!bg-red-dark"
          mt={{ base: 10, md: 20 }}
        >
          View All Products
        </Button>
      </Stack>
    </section>
  );
}
