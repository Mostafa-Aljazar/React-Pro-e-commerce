import type { ProductDetails } from "@/app/product-details/page";
import { ActionIcon, Button, Group, NumberInput } from "@mantine/core";
import { Heart } from "lucide-react";
import { type Dispatch, type SetStateAction } from "react";

export default function ProductActions({
  quantity,
  setQuantity,
  handleAddToCart,
  isWishlisted,
  product,
  handleWishlist,
}: {
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  handleAddToCart: () => void;
  isWishlisted: boolean;
  product: ProductDetails;
  handleWishlist: () => void;
}) {
  return (
    <Group align="center" mt="md" gap={10}>
      <NumberInput
        value={quantity}
        onChange={(val) => setQuantity(Number(val) || 1)}
        min={1}
        max={99}
        w={130}
        radius="sm"
        fw={500}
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
        className="!bg-red-600 !hover:bg-red-700 w-full"
        onClick={handleAddToCart}
        disabled={!product.inStock}
        flex={1}
      >
        {product.inStock ? "Buy Now" : "Out of Stock"}
      </Button>

      <ActionIcon
        size={42}
        radius="sm"
        fw={500}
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
