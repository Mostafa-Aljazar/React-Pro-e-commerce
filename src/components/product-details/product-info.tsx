import type { Product } from "@/@types/product.type";
import { Badge, Divider, Group, Text, Title } from "@mantine/core";
import { Star } from "lucide-react";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  return (
    <>
      <Title order={2} fw={600} fz={24}>
        {product.title}
      </Title>

      <Group align="center" gap="xs" my={8}>
        <Group gap={2}>
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={20}
              strokeWidth={1.25}
              stroke="#FFAD33"
              fill={i < Math.floor(product.rating) ? "#FFAD33" : "none"}
            />
          ))}
        </Group>

        <Text c="gray" fz="sm">
          ({product.reviews.length} Reviews)
        </Text>

        <Divider orientation="vertical" />

        <Badge color={product.stock > 0 ? "green" : "red"} variant="light">
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </Badge>
      </Group>

      <Text fz={24} fw={500} c="black" my={4}>
        ${product.price.toFixed(2)}
      </Text>

      <Text c="black" fz="sm" fw={400} lh={1.6} mb="md">
        {product.description}
      </Text>
    </>
  );
}
