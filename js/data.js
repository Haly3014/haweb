const PRODUCT_DATA = {
    id: "cake-vt-01",
    name: "Bánh Kem Lạnh Tình Yêu Tím",
    basePrice: 450000,
    sizes: [
        { id: "size-6", label: "6 inch (15cm)", priceMod: 0, default: true },
        { id: "size-8", label: "8 inch (20cm)", priceMod: 150000, default: false }
    ],
    types: [
        { id: "type-dq", label: "Bánh DQ (Lạnh)", priceMod: 0, default: true },
        { id: "type-blizzard", label: "Bánh Blizzard (Phủ xốt)", priceMod: 50000, default: false }
    ]
};

const RELATED_PRODUCTS = [
    {
        id: "rel-01",
        name: "Strawberry Pink Dream",
        price: 400000,
        image: "images/cake_strawberry.png",
        tags: ["Bestseller", "Lạnh 100%"]
    },
    {
        id: "rel-02",
        name: "Vanilla Cream Cute",
        price: 380000,
        image: "images/cake_vanilla.png",
        tags: ["Mềm mịn", "Ngọt dịu"]
    },
    {
        id: "rel-03",
        name: "Choco Splash Pastel",
        price: 480000,
        image: "images/cake_chocolate.png",
        tags: ["Đậm vị", "Lạnh 100%"]
    }
];
