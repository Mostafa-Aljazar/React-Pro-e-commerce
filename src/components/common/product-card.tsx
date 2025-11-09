import type { Product } from "@/@types/product.type";
import { PAGE_ROUTES } from "@/constants/routes";
import {
  Card,
  Image,
  Badge,
  Button,
  Group,
  Stack,
  Text,
  Box,
  ActionIcon,
} from "@mantine/core";
import { Eye, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isNew = product.reviews.length === 0;
  const discount = product.discountPercentage;

  const navigate = useNavigate();
  return (
    <Card
      shadow="xs"
      radius="xs"
      withBorder={false}
      className="group relative !overflow-hidden"
      p={0}
    >
      <Box pos="relative" mb={0} className="!bg-gray-100">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fit="contain"
          className="p-10 aspect-square group-hover:scale-105 transition-transform"
        />

        {(discount || isNew) && (
          <Group gap="xs" pos="absolute" top={8} left={8}>
            {discount > 0 && (
              <Badge c="white" size="lg" radius="xs" className="!bg-red-dark">
                -{discount}%
              </Badge>
            )}
            {isNew && (
              <Badge
                c="white"
                size="lg"
                radius="xs"
                className="!bg-green-light"
              >
                NEW
              </Badge>
            )}
          </Group>
        )}

        <Stack gap={8} pos="absolute" top={12} right={12}>
          <ActionIcon
            variant="filled"
            radius="100%"
            bg="white"
            className="!text-black hover:!text-red-500 transition-colors"
          >
            <Heart size={18} />
          </ActionIcon>
          <ActionIcon
            variant="filled"
            radius="100%"
            bg="white"
            className="!text-black hover:!text-red-500 transition-colors"
          >
            <Eye size={18} />
          </ActionIcon>
        </Stack>

        <Button
          fullWidth
          radius={0}
          size="sm"
          pos="absolute"
          bottom={-5}
          left={0}
          right={0}
          className="!bg-black opacity-0 group-hover:opacity-100 !font-light transition-opacity"
          onClick={() =>
            navigate(`${PAGE_ROUTES.PRODUCT_DETAILS({ id: product.id })}`)
          }
        >
          Add To Cart
        </Button>
      </Box>

      <Stack gap={4} p="md">
        <Text
          fw={{ base: 600, md: 700 }}
          lh={1.2}
          fz={{ base: "sm", md: "md" }}
        >
          {product.title}
        </Text>

        <Group gap="xs">
          <Text fw={600} c="red" fz={{ base: "sm", md: "md" }}>
            ${product.price.toFixed(2)}
          </Text>
          {discount > 0 && (
            <Text td="line-through" c="dimmed" fz={{ base: "sm", md: "md" }}>
              ${(product.price + (product.price * discount) / 100).toFixed(2)}
            </Text>
          )}
        </Group>

        <Group gap={4}>
          <Group gap={2}>
            {[...Array(5)].map((_, i) => (
              <Text
                key={i}
                fz="sm"
                c={i < Math.round(product.rating) ? "yellow" : "gray"}
                lh={1}
              >
                ★
              </Text>
            ))}
          </Group>
          <Text fz="sm" fw="bold" c="dimmed">
            ({product.reviews.length})
          </Text>
        </Group>
      </Stack>
    </Card>
  );
}
