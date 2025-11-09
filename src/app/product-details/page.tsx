import { Box, Container, Flex, Stack, Text } from "@mantine/core";
import { Heart, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { notifications } from "@mantine/notifications";
import { useParams } from "react-router-dom"; // or Next.js router if using Next
import type { Product } from "@/@types/product.type";
import { getProduct } from "@/actions/getProduct";
import RelatedItem from "@/components/product-details/related-item";
import ImageGallery from "@/components/product-details/image-gallery";
import ProductInfo from "@/components/product-details/product-info";
import ProductActions from "@/components/product-details/product-actions";
import DeliveryInfo from "@/components/product-details/delivery-info";
import { ProductLoading } from "@/components/product-details/product-loading";
import { ProductNotFound } from "@/components/product-details/product-not-found";
import { useCartStore } from "@/store/cart-store";
import { useFavoriteStore } from "@/store/favorites-store";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [selectedThumbnailIndex, setSelectedThumbnailIndex] = useState(0);
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  const { favorites, addToFavorites, removeFromFavorites } = useFavoriteStore();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    if (!id) return;
    getProduct({ id })
      .then((res) => {
        setProduct(res);
        setMainImage(res.images[0]);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (product) {
      setIsWishlisted(favorites.some((p) => p.id === product.id));
    }
  }, [product, favorites]);

  if (loading) return <ProductLoading />;
  if (!product) return <ProductNotFound />;

  const handleThumbnailClick = (src: string, index: number) => {
    setMainImage(src);
    setSelectedThumbnailIndex(index);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, selectedQuantity);

    notifications.show({
      title: "Added to Cart!",
      message: `${selectedQuantity} × ${product.title}`,
      color: "green",
      icon: <Check size={18} />,
      autoClose: 3000,
    });
  };

  const handleWishlist = () => {
    if (!product) return;

    if (isWishlisted) {
      removeFromFavorites(product.id);
      notifications.show({
        title: "Removed from Wishlist",
        message: product.title,
        color: "gray",
        icon: <Heart size={18} />,
        autoClose: 2000,
      });
    } else {
      addToFavorites(product);
      notifications.show({
        title: "Added to Wishlist!",
        message: product.title,
        color: "pink",
        icon: <Heart size={18} fill="red" />,
        autoClose: 2000,
      });
    }

    setIsWishlisted(!isWishlisted);
  };

  return (
    <Box py={40} bg="white">
      <Container size="lg">
        <Text c="gray" fz={14} mb="lg">
          Home / {product.category} /{" "}
          <Text span fw={600} c="black">
            {product.title}
          </Text>
        </Text>

        <Flex
          direction={{ base: "column", lg: "row" }}
          gap={{ base: 40, lg: 80 }}
          align="start"
        >
          <ImageGallery
            currentImages={product.images}
            handleThumbnailClick={handleThumbnailClick}
            mainImage={mainImage}
            productName={product.title}
            selectedThumbnailIndex={selectedThumbnailIndex}
          />

          <Stack w={{ base: "100%", lg: "40%" }} gap={8}>
            <ProductInfo product={product} />

            <ProductActions
              handleAddToCart={handleAddToCart}
              handleWishlist={handleWishlist}
              isWishlisted={isWishlisted}
              product={product}
              quantity={selectedQuantity}
              setQuantity={setSelectedQuantity}
            />

            <DeliveryInfo
              shippingInfo={product.shippingInformation}
              returnPolicy={product.returnPolicy}
            />
          </Stack>
        </Flex>

        <RelatedItem categorySlug={product.category} />
      </Container>
    </Box>
  );
}
