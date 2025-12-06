function openProduct(name, price, desc, img) {
    localStorage.setItem("currentProduct",
        JSON.stringify({ name, price, desc, img })
    );
    window.location = "product.html";
}

if (location.pathname.includes("product.html")) {
    let p = JSON.parse(localStorage.getItem("currentProduct"));
    document.getElementById("p-name").innerText = p.name;
    document.getElementById("p-price").innerText = "€" + p.price;
    document.getElementById("p-desc").innerText = p.desc;
    document.getElementById("p-img").src = "images/" + p.img;
}

function addFromProduct() {
    let p = JSON.parse(localStorage.getItem("currentProduct"));
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(p);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Aggiunto al carrello!");
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let el = document.getElementById("cart-count");
    if (el) el.innerText = cart.length;
}
updateCartCount();

if (location.pathname.includes("cart.html")) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let list = document.getElementById("cart-items");
    let total = 0;
    cart.forEach(p => {
        let li = document.createElement("li");
        li.innerText = ${p.name} – €${p.price};
        list.appendChild(li);
        total += p.price;
    });
    document.getElementById("total").innerText =
        "Totale: €" + total.toFixed(2);
    document.getElementById("pay").onclick = () => {
        document.getElementById("payment-box").classList.remove("hidden");
    };
}

function fakePay() {
    document.getElementById("payment-result").innerText =
        "❌ Oh no, non hai abbastanza soldi! Vai a lavorare!";
}