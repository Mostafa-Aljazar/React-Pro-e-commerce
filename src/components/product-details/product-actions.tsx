import type { Product } from "@/@types/product.type";
import { ActionIcon, Button, Group, NumberInput } from "@mantine/core";
import { Heart } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";

interface ProductActionsProps {
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  handleAddToCart: () => void;
  isWishlisted: boolean;
  product: Product & { stock: number }; // reflect API stock
  handleWishlist: () => void;
}

export default function ProductActions({
  quantity,
  setQuantity,
  handleAddToCart,
  isWishlisted,
  product,
  handleWishlist,
}: ProductActionsProps) {
  const inStock = product.stock > 0;

  return (
    <Group align="center" mt="md" gap="sm" wrap="nowrap">
      <NumberInput
        value={quantity}
        onChange={(val) => setQuantity(Number(val) || 1)}
        min={1}
        max={99}
        w={100}
        radius="sm"
        styles={{
          input: {
            textAlign: "center",
            fontWeight: 500,
            fontSize: 16,
          },
        }}
      />

      <Button
        radius="sm"
        fw={500}
        className="flex-1 !bg-red-600 !hover:bg-red-700"
        onClick={handleAddToCart}
        disabled={!inStock}
      >
        {inStock ? "Buy Now" : "Out of Stock"}
      </Button>

      <ActionIcon
        size={42}
        radius="sm"
        variant="outline"
        color={isWishlisted ? "red" : "gray"}
        onClick={handleWishlist}
      >
        <Heart
          size={22}
          fill={isWishlisted ? "red" : "none"}
          strokeWidth={1.8}
        />
      </ActionIcon>
    </Group>
  );
}
