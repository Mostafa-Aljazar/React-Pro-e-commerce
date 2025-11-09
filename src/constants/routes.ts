export const PAGE_ROUTES = {
    HOME: "/",
    ABOUT: "/about",
    CONTACT: "/contact",
    AUTH: {
        LOGIN: "/login",
        SIGN_UP: "/sign-up",
    },

    CART: "/cart",
    CHECKOUT: "/checkout",
    PRODUCT_DETAILS: ({ id }: { id?: number }) => id ? `/product-details/${id}` : `/product-details`,
    SHOP: "/shop",
} as const;

export const PAGES_LINKS = [
    { label: "Home", link: PAGE_ROUTES.HOME },
    { label: "About", link: PAGE_ROUTES.ABOUT },
    { label: "Contact", link: PAGE_ROUTES.CONTACT },
    { label: "Sign Up", link: PAGE_ROUTES.AUTH.SIGN_UP },
    // { label: "Login", link: PAGE_ROUTES.AUTH.LOGIN },
    // { label: "CART", link: PAGE_ROUTES.CART },
    // { label: "CHECKOUT", link: PAGE_ROUTES.CHECKOUT },
    // { label: "CART", link: PAGE_ROUTES.CART },
    // { label: "PRODUCT_DETAILS", link: PAGE_ROUTES.PRODUCT_DETAILS({}) },
    // { label: "SHOP", link: PAGE_ROUTES.SHOP },
] as const;
