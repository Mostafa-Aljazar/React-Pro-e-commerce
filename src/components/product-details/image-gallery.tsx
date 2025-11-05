import { cn } from "@/utils/cn";
import { Box, Group, Image, SimpleGrid } from "@mantine/core";

export default function ImageGallery({
  currentImages,
  selectedThumbnailIndex,
  mainImage,
  productName,
  handleThumbnailClick,
}: {
  currentImages: string[];
  selectedThumbnailIndex: number;
  mainImage: string;
  productName: string;
  handleThumbnailClick: (src: string, index: number) => void;
}) {
  return (
    <Group
      w={{ base: "100%", lg: "60%" }}
      h={{ base: "auto", lg: 500 }}
      p={0}
      m={0}
      align="stretch"
    >
      <SimpleGrid w={"25%"} cols={1}>
        {currentImages.map((src, i) => (
          <Box
            key={i}
            onClick={() => handleThumbnailClick(src, i)}
            className={cn(
              "bg-[#F5F5F5] hover:opacity-100 overflow-hidden transition-all duration-200 ease-in-out cursor-pointer",
              selectedThumbnailIndex === i ? "opacity-80" : "opacity-100"
            )}
            h={120}
            w="100%"
          >
            <Image
              src={src}
              alt={`Thumbnail ${i + 1}`}
              h="100%"
              w="100%"
              fit="contain"
              p={5}
            />
          </Box>
        ))}
      </SimpleGrid>

      <Box flex={1} pos="relative" bg="#F5F5F5">
        <Image
          src={mainImage}
          alt={productName}
          fit="contain"
          h="100%"
          w="100%"
          style={{
            objectPosition: "center",
          }}
          p={{ base: "xl", lg: "2xl" }}
        />
      </Box>
    </Group>
  );
}
