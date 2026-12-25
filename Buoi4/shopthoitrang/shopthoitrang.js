var man = [
    {
        id: 1,
        name: "Áo vest đỏ phong cách",
        code: "NAM001",
        price: "250.000",
        oldPrice: "320.000",
        discount: "-22%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKBHQTXS4-Q6QpkRa37UL-QIHTny7hS6EguplXcpoOAQ&s=10"
    },
    {
        id: 2,
        name: "Áo khoác kaki",
        code: "NAM002",
        price: "398.000",
        oldPrice: "498.000",
        discount: "-20%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKsJM8-f3pPL9LgyFPTum8gp_d3yq0u5mN34YrzgZKJA&s=10"
    },
    {
        id: 3,
        name: "Combo áo sơ mi và áo khoác kaki",
        code: "NAM003",
        price: "300.000",
        oldPrice: "380.000",
        discount: "-21%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT49loyK0P1qy8f0g8YertRyXxH0NeLi5tUT7D5JYq6cQ&s=10"
    },
    {
        id: 4,
        name: "Áo khoác jean",
        code: "NAM004",
        price: "350.000",
        oldPrice: "440.000",
        discount: "-20%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS5IUVb9Q-fK-I1CKYEr5MXKZpKFBsO3CYO4B9kG45IQ&s=10"
    },
];

var woman = [
    {
        id: 1,
        name: "Áo vest nữ phong cách",
        code: "NU001",
        price: "250.000",
        oldPrice: "310.000",
        discount: "-19%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNhK0IA4y9kDXuaq-nZz4tvP2BKb7ABVOo9oRhJygFew&s=10"
    },
    {
        id: 2,
        name: "Áo váy trắng",
        code: "NU002",
        price: "398.000",
        oldPrice: "498.000",
        discount: "-20%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt1L-GSM6BfILT_CKPZvoL1Y0wYa81yJFHfF_TSAPdqw&s=10"
    },
    {
        id: 3,
        name: "Áo váy cách điệu",
        code: "NU003",
        price: "300.000",
        oldPrice: "390.000",
        discount: "-23%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWCMw-hxLw0mQCkWld6u9dx5em1lgC81l6BMuQHkPrlg&s=10"
    },
    {
        id: 4,
        name: "Áo nữ thời trang",
        code: "NU004",
        price: "320.000",
        oldPrice: "400.000",
        discount: "-20%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfBOlOVAKTe9ER4xSzwf_dVlcfwGBRUlODXLVEi0jcmg&s=10"
    },
];

function listProduct() {
    renderProducts(man, "men");
    renderProducts(woman, "women");

    document.getElementById("searchForm").addEventListener("submit", function (event) {
        event.preventDefault();
        searchProducts();
    });

    document.getElementById("searchInput").addEventListener("input", searchProducts);
}

function renderProducts(products, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = products.map(function (product) {
        return `
            <article class="card" data-name="${product.name.toLowerCase()}">
                <div class="card-image-wrap">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}" loading="lazy">
                </div>
                <div class="card-body">
                    <h2 class="card-title">${product.name} - ${product.code}</h2>
                    <div class="price-row">
                        <p class="card-meta">${product.price} VNĐ</p>
                        <del>${product.oldPrice} VNĐ</del>
                    </div>
                    <button type="button" class="order-btn" onclick="order('${product.name}')">Đặt mua</button>
                </div>
            </article>
        `;
    }).join("");
}

function searchProducts() {
    const keyword = document.getElementById("searchInput").value.trim().toLowerCase();

    ["men", "women"].forEach(function (containerId) {
        const container = document.getElementById(containerId);
        const cards = container.querySelectorAll(".card");
        let visibleCount = 0;

        cards.forEach(function (card) {
            const isVisible = keyword === "" || card.dataset.name.includes(keyword);
            card.hidden = !isVisible;
            if (isVisible) {
                visibleCount++;
            }
        });

        let emptyState = container.querySelector(".empty-state");
        if (visibleCount === 0) {
            if (!emptyState) {
                emptyState = document.createElement("p");
                emptyState.className = "empty-state";
                emptyState.textContent = "Không tìm thấy sản phẩm";
                container.appendChild(emptyState);
            }
        } else if (emptyState) {
            emptyState.remove();
        }
    });
}

function order(productName) {
    alert("Bạn đã chọn: " + productName);
}