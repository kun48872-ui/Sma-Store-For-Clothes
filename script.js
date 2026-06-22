let products = JSON.parse(localStorage.getItem("products")) || [];

let output = "";

products.forEach(item => {
    output += `
    <div class="card">
        <h2>${item.name}</h2>

        ${item.image ?
        `<img src="${item.image}">`
        : ""}

        ${item.video ?
        `<video controls>
            <source src="${item.video}">
        </video>`
        : ""}

        <p class="price">${item.price} MMK</p>
    </div>
    `;
});

document.getElementById("products").innerHTML = output;