import type { ProductResponse } from "@/@types/product.type";
import { AppAPI } from "@/services/api";


export async function getAllProducts(): Promise<ProductResponse> {
    try {
        const { data } = await AppAPI.get<ProductResponse>("products");
        return data;
    } catch (error) {
        // handle or transform the error
        console.error("Failed to fetch products:", error);
        throw new Error("Unable to load products. Please try again later.");
    }
}
