
const products = [
    {
        name: "Royal Bridal",
        category: "EXCLUSIVE BRIDAL",
        image: "al_barkah_dresses/dress-1.jpg"
    },
    {
        name: "Ivory Elegance",
        category: "LUXURY FORMAL",
        image: "al_barkah_dresses/dress-2.jpg"
    },
    {
        name: "Emerald Dreams",
        category: "SIGNATURE COLLECTION",
        image: "al_barkah_dresses/dress-3.jpg"
    },
    {
        name: "Rose Romance",
        category: "PARTY WEAR",
        image: "al_barkah_dresses/dress-4.jpg"
    },
    {
        name: "Midnight Royal",
        category: "PREMIUM FORMAL",
        image: "al_barkah_dresses/dress-5.jpg"
    },
    {
        name: "Golden Grace",
        category: "TRADITIONAL WEAR",
        image: "al_barkah_dresses/dress-6.jpg"
    }
];

const productGrid = document.getElementById("productGrid");

products.forEach((product, index) => {
    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <span>0${index + 1}</span>
        </div>

        <p>${product.category}</p>
        <h3>${product.name}</h3>
        <a
href="https://wa.me/923132943882?text=${encodeURIComponent(
    "Assalamualaikum! I am interested in " + product.name +
    " from Al Barkah Boutique. Please share details."
)}"
target="_blank"
rel="noopener">
ORDER ON WHATSAPP ↗
</a>
    `;

    productGrid.appendChild(card);
});
