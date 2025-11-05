import type { CategorySlug } from "./category.type";

export type ProductResponse = {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
};

export type Product = {
    id: number;
    title: string;
    description: string;
    category: CategorySlug;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    tags: string[];
    brand?: string;
    sku: string;
    weight: number;
    dimensions: Dimensions;
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: AvailabilityStatus;
    reviews: Review[];
    returnPolicy: ReturnPolicy;
    minimumOrderQuantity: number;
    meta: Meta;
    images: string[];
    thumbnail: string;
};

export type Dimensions = {
    width: number;
    height: number;
    depth: number;
};

export type Meta = {
    createdAt: Date;
    updatedAt: Date;
    barcode: string;
    qrCode: string;
};

export type Review = {
    rating: number;
    comment: string;
    date: Date;
    reviewerName: string;
    reviewerEmail: string;
};

export enum AvailabilityStatus {
    InStock = "In Stock",
    LowStock = "Low Stock",
}

export enum ReturnPolicy {
    NoReturnPolicy = "No return policy",
    The30DaysReturnPolicy = "30 days return policy",
    The60DaysReturnPolicy = "60 days return policy",
    The7DaysReturnPolicy = "7 days return policy",
    The90DaysReturnPolicy = "90 days return policy",
}
