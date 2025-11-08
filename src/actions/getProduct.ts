import type { Product } from "@/@types/product.type";
import { AppAPI } from "@/services/api";


export async function getProduct({ id }: { id: string }): Promise<Product> {
    try {
        const { data } = await AppAPI.get<Product>(`products/${id}`);
        return data;
    } catch (error) {
        // handle or transform the error
        console.error("Failed to fetch Product:", error);
        throw new Error("Unable to load Product. Please try again later.");
    }
}
