
// // export interface Category {
// //     name: string;
// //     sub?: string[];
// // };

// export type ProductCategory = {
//     slug: string;
//     name: string;
//     url: string;
// };

// Categories endpoint
export type Category = {
    slug: CategorySlug;
    name: string;
    url: string;
};


// Category list endpoint
export type CategorySlug = string
    | "smartphones"
    | "laptops"
    | "fragrances"
    | "skincare"
    | "groceries"
    | "home-decoration"
    | "furniture"
    | "tops"
    | "womens-dresses"
    | "womens-shoes"
    | "mens-shirts"
    | "mens-shoes"
    | "mens-watches"
    | "womens-watches"
    | "sunglasses"
    | "automotive"
    | "motorcycle"
    | "lighting";