import { Box, Container, Flex, Stack, Text } from "@mantine/core";
import { Heart, Check } from "lucide-react";
import {
  Image_Gucci,
  Image_Item_Card,
  Image_Playstation,
  Image_Wireless_Speaker,
} from "@/assets/home";
import { useState } from "react";
import { notifications } from "@mantine/notifications";
import RelatedItem from "@/components/product-details/related-item";
import ImageGallery from "@/components/product-details/image-gallery";
import ProductInfo from "@/components/product-details/product-info";
import ProductActions from "@/components/product-details/product-actions";
import DeliveryInfo from "@/components/product-details/delivery-info";

export interface ProductDetails {
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  description: string;
  variants: {
    color: string;
    colorName: string;
    images: string[];
  }[];
  sizes: string[];
}
// Fake Product Data
const product: ProductDetails = {
  name: "Havic HV G-92 Gamepad",
  price: 192.0,
  originalPrice: 260.0,
  rating: 4.5,
  reviews: 150,
  inStock: true,
  description:
    "PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal. Pressure sensitive.",
  variants: [
    {
      color: "#A0A0A0",
      colorName: "Black",
      images: [
        Image_Item_Card,
        Image_Wireless_Speaker,
        Image_Gucci,
        Image_Playstation,
      ],
    },
    {
      color: "#FF0000",
      colorName: "Red",
      images: [
        Image_Playstation,
        Image_Gucci,
        Image_Wireless_Speaker,
        Image_Item_Card,
      ],
    },
  ],
  sizes: ["XS", "S", "M", "L", "XL"],
};

export default function ProductPage() {
  const [mainImage, setMainImage] = useState(product.variants[0].images[0]);
  const [selectedThumbnailIndex, setSelectedThumbnailIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(1); // Red selected
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(2);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Derived
  const currentVariant = product.variants[selectedColorIndex];
  const currentImages = currentVariant.images;

  const handleThumbnailClick = (src: string, index: number) => {
    setMainImage(src);
    setSelectedThumbnailIndex(index);
  };

  const handleColorSelect = (index: number) => {
    setSelectedColorIndex(index);
    setMainImage(product.variants[index].images[0]);
    setSelectedThumbnailIndex(0);
  };

  const handleAddToCart = () => {
    notifications.show({
      title: "Added to Cart!",
      message: `${quantity} × ${product.name} (${currentVariant.colorName}, ${selectedSize})`,
      color: "green",
      icon: <Check size={18} />,
      autoClose: 3000,
    });
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    notifications.show({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist!",
      message: product.name,
      color: isWishlisted ? "gray" : "pink",
      icon: <Heart size={18} fill={isWishlisted ? "none" : "red"} />,
      autoClose: 2000,
    });
  };

  return (
    <Box py={40} bg="white">
      <Container size="lg">
        <Text c="gray" fz={14} mb="lg">
          Account / Gaming /{" "}
          <Text span fw={600} c="black">
            {product.name}
          </Text>
        </Text>

        <Flex
          direction={{ base: "column", lg: "row" }}
          gap={{ base: 40, lg: 80 }}
          align="start"
        >
          <ImageGallery
            currentImages={currentImages}
            handleThumbnailClick={handleThumbnailClick}
            mainImage={mainImage}
            productName={product.name}
            selectedThumbnailIndex={selectedThumbnailIndex}
          />

          <Stack w={{ base: "100%", lg: "40%" }} gap={8}>
            <>
              <ProductInfo
                product={product}
                selectedSize={selectedSize}
                selectedColorIndex={selectedColorIndex}
                handleColorSelect={handleColorSelect}
                setSelectedSize={setSelectedSize}
              />

              <ProductActions
                handleAddToCart={handleAddToCart}
                handleWishlist={handleWishlist}
                isWishlisted={isWishlisted}
                product={product}
                quantity={quantity}
                setQuantity={setQuantity}
              />

              <DeliveryInfo />
            </>
          </Stack>
        </Flex>

        <RelatedItem />
      </Container>
    </Box>
  );
}
