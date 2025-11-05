import { Group, Stack, Title } from "@mantine/core";
import { SectionHeader } from "../../common/section-header";
import { useEffect, useRef, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import { CategoryCard } from "./category-card";
import { Carousel } from "@mantine/carousel";
import { CarouselControls } from "@/components/common/carousel-controls";
import { CarouselSection } from "@/components/common/carousel-section";
import type { Category } from "@/@types/category.type";
import { getAllCategories } from "@/actions/getCategories";
import LoadingCategories from "./loading-categories";

export default function BrowseByCategorySection() {
  const categoryEmblaRef = useRef<EmblaCarouselType | null>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllCategories()
      .then((res) => setCategories(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const flashSaleEnd = new Date();
  flashSaleEnd.setDate(flashSaleEnd.getDate() + 3);

  if (loading) return <LoadingCategories />;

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
            <CarouselControls emblaRef={categoryEmblaRef} />
          </Group>
        </Stack>

        <CarouselSection
          slideSize={{ base: "40%", md: "20%", lg: "12%" }}
          slideGap={{ base: 10, md: 15, lg: 15 }}
          emblaRef={categoryEmblaRef}
          slides={categories}
          renderItem={(category, i) => (
            <Carousel.Slide key={i}>
              <CategoryCard category={category} />
            </Carousel.Slide>
          )}
        />
      </Stack>
    </section>
  );
}
