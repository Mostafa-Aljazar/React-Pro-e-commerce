import { Button, Stack, Text, ThemeIcon } from "@mantine/core";
import type { Category } from "@/@types/category.type";

import {
  Smartphone,
  Laptop,
  Watch,
  Framer, // for fragrances, substitute with something like Star or Heart
  ShoppingCart,
  Truck,
  Zap,
  Heart,
  Armchair,
  Shirt,
  Footprints,
  Glasses,
  Bike,
} from "lucide-react";
import type { JSX } from "react";

const categoryIcons: Record<string, JSX.Element> = {
  smartphones: <Smartphone size={40} />,
  laptops: <Laptop size={40} />,
  fragrances: <Heart size={40} />, // Lucide has no perfume icon, Heart as placeholder
  skincare: <Framer size={40} />, // placeholder, Lucide has no brush icon
  groceries: <ShoppingCart size={40} />,
  "home-decoration": <Heart size={40} />,
  furniture: <Armchair size={40} />,
  tops: <Shirt size={40} />,
  "womens-dresses": <Shirt size={40} />,
  "womens-shoes": <Footprints size={40} />,
  "mens-shirts": <Shirt size={40} />,
  "mens-shoes": <Footprints size={40} />,
  "mens-watches": <Watch size={40} />,
  "womens-watches": <Watch size={40} />,
  sunglasses: <Glasses size={40} />,
  automotive: <Truck size={40} />,
  motorcycle: <Bike size={40} />,
  lighting: <Zap size={40} />,
};

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Button
      variant="subtle"
      radius="md"
      h={145}
      w={170}
      className="group !bg-white hover:!bg-red-dark border !border-gray-300 transition-colors"
    >
      <Stack gap={4} align="center" justify="center">
        <ThemeIcon
          size={60}
          radius="md"
          bg="transparent"
          className="!text-black group-hover:!text-white !transition-colors"
        >
          {categoryIcons[category.slug] || <ShoppingCart size={40} />}
        </ThemeIcon>
        <Text
          size="sm"
          fw={500}
          ta="center"
          className="!text-black group-hover:!text-white truncate !transition-colors"
        >
          {category.name}
        </Text>
      </Stack>
    </Button>
  );
}
