import type { CategorySlug } from "@/@types/category.type";
import type { ProductResponse } from "@/@types/product.type";
import { AppAPI } from "@/services/api";

export async function getProductsByCategory({ categorySlug }: { categorySlug: CategorySlug }): Promise<ProductResponse> {
    try {
        const { data } = await AppAPI.get<ProductResponse>(`products/category/${categorySlug}`);
        return data;
    } catch (error) {
        console.error("Failed to fetch Products By Category:", error);
        throw new Error("Unable to load Products By Category. Please try again later.");
    }
}