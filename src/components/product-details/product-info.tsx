import type { ProductDetails } from "@/app/product-details/page";
import { cn } from "@/utils/cn";
import {
  Badge,
  Button,
  ColorSwatch,
  Divider,
  Group,
  Text,
  Title,
} from "@mantine/core";
import { Star } from "lucide-react";
import { type Dispatch, type SetStateAction } from "react";

export default function ProductInfo({
  product,
  selectedColorIndex,
  handleColorSelect,
  setSelectedSize,
  selectedSize,
}: {
  product: ProductDetails;
  selectedColorIndex: number;
  selectedSize: string;
  handleColorSelect: (index: number) => void;
  setSelectedSize: Dispatch<SetStateAction<string>>;
}) {
  return (
    <>
      <Title order={2} fw={600} fz={24}>
        {product.name}
      </Title>

      <Group gap="xs" align="center">
        <Group gap={2}>
          {[...Array(5)].map((_, i) => (
            <Star
              size={20}
              strokeWidth={1.25}
              stroke="#FFAD33"
              fill={i < Math.floor(product.rating) ? "#FFAD33" : "none"}
            />
          ))}
        </Group>
        <Text c="gray" fz="sm">
          ({product.reviews} Reviews)
        </Text>
        <Divider orientation="vertical" />
        <Badge color={product.inStock ? "green" : "red"} variant="light">
          {product.inStock ? "In Stock" : "Out of Stock"}
        </Badge>
      </Group>

      <Group align="baseline" gap="xs">
        <Text fz={24} fw={500} c="black">
          ${product.price.toFixed(2)}
        </Text>
      </Group>

      <Text c="black" fz="sm" fw={400} lh={1.6}>
        {product.description}
      </Text>

      <Divider my="sm" />

      <Group align="center" gap="md">
        <Text fw={500}>Colours:</Text>
        <Group gap="xs">
          {product.variants.map((variant, i) => (
            <ColorSwatch
              key={i}
              color={variant.color}
              size={20}
              radius="xl"
              style={{
                cursor: "pointer",
                border:
                  selectedColorIndex === i
                    ? "3px solid #000"
                    : "2px solid #fff",
                boxShadow:
                  selectedColorIndex === i
                    ? "0 0 0 2px #fff"
                    : "0 0 0 1px #ddd",
                transition: "all 0.2s",
              }}
              onClick={() => handleColorSelect(i)}
            />
          ))}
        </Group>
      </Group>

      <Group align="center" gap="md">
        <Text fw={500}>Size:</Text>
        <Group gap="xs">
          {product.sizes.map((size) => (
            <Button
              key={size}
              radius="sm"
              size="sm"
              fw={500}
              w={30}
              h={30}
              p={0}
              onClick={() => setSelectedSize(size)}
              className={cn(
                selectedSize === size
                  ? "text-white"
                  : "!text-black !border !border-gray-200",
                selectedSize === size ? "!bg-red-500" : "!bg-white"
              )}
            >
              {size}
            </Button>
          ))}
        </Group>
      </Group>
    </>
  );
}
