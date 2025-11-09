import { z } from "zod/v4";

export const checkoutSchema = z.object({
    firstName: z.string().min(2, { message: "First name must be at least 2 letters" }),
    companyName: z.string().optional(),
    streetAddress: z.string().min(5, { message: "Street address is required" }),
    apartment: z.string().optional(),
    city: z.string().min(2, { message: "City is required" }),
    phone: z.string().min(8, { message: "Phone number is required" }),
    email: z.email({ message: "Invalid email" }),
    saveInfo: z.boolean(),
    paymentMethod: z.enum(["bank", "cash"]),
    coupon: z.string().optional(),
});

// // Correctly infer type
export type CheckoutFormType = z.infer<typeof checkoutSchema>;
