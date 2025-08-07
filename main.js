const productBox = document.querySelector("#wrapper");
const APIurl = "https://fakestoreapi.com/products?limit=10";

let total = 0;
let purchaseSectionCreated = false;

let resultContainer;
let resultTitle;
let totalBox;

const categorySelect = document.querySelector("#categorySelect");
const sortSelect = document.querySelector("#sortSelect");
const shopForm = document.querySelector(".form");
const shopInput = document.querySelector("#inp");


function renderProduct(url) {
  productBox.innerHTML = ""; 

  fetch(url)
    .then(res => res.json())
    .then(data => {
   
      const selectedCategory = categorySelect.value;
      if (selectedCategory !== "all") {
        data = data.filter(item => item.category === selectedCategory);
      }

      const selectedSort = sortSelect.value;
      if (selectedSort === "asc") {
    
        data.sort((a, b) => b.price - a.price);
      } else if (selectedSort === "desc") {

        data.sort((a, b) => a.price - b.price);
      }

      
      data.forEach(item => {
        const li = document.createElement("li");
        li.className = "shadow-2xl w-[300px] bg-white text-center h-auto p-4";

        li.innerHTML = `
          <img class="w-[200px] mx-auto mb-4" src="${item.image}">
          <h2 class="text-blue-500 text-lg">${item.title}</h2>
          <h3 class="text-red-500 font-semibold">Narhi: $${item.price}</h3>
          <p class="text-yellow-500 mb-2">${item.category}</p>
          <button class="buy-btn bg-green-600 text-white px-4 py-2 rounded">Sotib Olish</button>
        `;

        
        li.querySelector(".buy-btn").addEventListener("click", () => {
          if (!purchaseSectionCreated) {
            createPurchaseSection();
            purchaseSectionCreated = true;
          }

          const product = document.createElement("div");
          product.className = "shadow-2xl w-[300px] bg-white text-center h-auto p-4";

          product.innerHTML = `
            <img class="w-[150px] mx-auto mb-2" src="${item.image}">
            <h2 class="text-blue-600 text-sm">${item.title}</h2>
            <h3 class="text-red-500 font-semibold">Narhi: $${item.price}</h3>
            <p class="text-yellow-600 text-sm">${item.category}</p>
          `;

          resultContainer.appendChild(product);
          total += item.price;
          totalBox.textContent = `Umumiy summa: $${total.toFixed(2)}`;
        });

        productBox.appendChild(li);
      });
    });
}


renderProduct(APIurl);


categorySelect.addEventListener("change", () => {
  renderProduct(APIurl);
});

sortSelect.addEventListener("change", () => {
  renderProduct(APIurl);
});

shopForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputValue = shopInput.value.toLowerCase().trim();
  const allCards = document.querySelectorAll("#wrapper li");

  allCards.forEach((card) => {
    const name = card.querySelector("h2").textContent.toLowerCase();
    if (name.includes(inputValue) || inputValue === "") {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
});





function createPurchaseSection() {
  const wrapper = document.createElement("div");
  wrapper.className = "bg-gray-100 rounded-lg p-6 mt-10 mx-auto max-w-[1200px] shadow-lg";

  resultTitle = document.createElement("h2");
  resultTitle.textContent = "Korzinka";
  resultTitle.className = "text-2xl font-bold text-center mb-6 text-indigo-700";

  resultContainer = document.createElement("div");
  resultContainer.className = "flex flex-wrap gap-6 justify-start";

  totalBox = document.createElement("h3");
  totalBox.className = "text-xl font-bold text-right mt-4 text-green-700";
  totalBox.textContent = "Umumiy summa: $0";

  wrapper.appendChild(resultTitle);
  wrapper.appendChild(resultContainer);
  wrapper.appendChild(totalBox);

  document.body.appendChild(wrapper);
}
