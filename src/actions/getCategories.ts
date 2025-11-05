import type { Category } from "@/@types/category.type";
import { AppAPI } from "@/services/api";

export async function getAllCategories(): Promise<Category[]> {
    try {
        const { data } = await AppAPI.get<Category[]>("products/categories");
        return data;
    } catch (error) {
        console.error("Failed to fetch categories:", error);
        throw new Error("Unable to load categories. Please try again later.");
    }
}