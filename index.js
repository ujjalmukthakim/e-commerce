let cart = [];
let totalPrice = 0;

async function getCocktail(searchTerm = "margarita") {
  try {
    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchTerm}`);
    const data = await response.json();
    displayAll(data.drinks || []);
  } catch (error) {
    console.error("Error:", error);
  }
}

function displayAll(drinks) {
  const container = document.getElementsByClassName('a')[0];
  container.innerHTML = '';

  drinks.forEach(drink => {
    drink.price = (Math.random() * 10 + 5).toFixed(2); // Price between $5 - $15

    const newCard = document.createElement('div');
    newCard.classList.add('card', 'p-2');
    newCard.style.width = '200px';
    newCard.innerHTML = `
      <img src="${drink.strDrinkThumb}" class="card-img-top" />
      <div class="card-body">
        <h5 class="card-title">${drink.strDrink}</h5>
        <p class="card-text">Info - ${drink.strInstructions.slice(0, 30)}...</p>
        <p class="card-text">Price: $${drink.price}</p>
        <button class="btn btn-success btn-sm add-btn mb-1">Add Cart</button>
        <button class="btn btn-secondary btn-sm details-btn">Details</button>
      </div>
    `;

    newCard.querySelector('.add-btn').addEventListener('click', () => AddC(drink));
    newCard.querySelector('.details-btn').addEventListener('click', () => ShowDetails(drink));

    container.appendChild(newCard);
  });
}

function AddC(drink) {
  const cartContainer = document.getElementById('c');
  const countDisplay = document.getElementById('cartCount');
  const totalDisplay = document.getElementById('totalAmount');

  const exists = cart.some(item => item.idDrink === drink.idDrink);
  if (exists) {
    alert("This item is already in the cart.");
    return;
  }

  if (cart.length >= 7) {
    alert("Cart limit reached (7 items max).");
    return;
  }

  cart.push(drink);
  totalPrice += parseFloat(drink.price);

  const item = document.createElement('div');
  item.classList.add('border', 'p-2', 'mb-1');
  item.innerHTML = `
    <p class="m-0">${drink.strDrink} - $${drink.price}</p>
  `;

  cartContainer.appendChild(item);

  countDisplay.textContent = cart.length;
  totalDisplay.textContent = `$${totalPrice.toFixed(2)}`;
}

function ShowDetails(drink) {
  const modalContent = document.getElementById("modalContent");
  const modalTitle = document.getElementById("detailModalLabel");

  modalTitle.textContent = drink.strDrink;
  modalContent.innerHTML = `
    <img src="${drink.strDrinkThumb}" class="img-fluid mb-2" />
    <p><strong>Category:</strong> ${drink.strCategory}</p>
    <p><strong>Glass:</strong> ${drink.strGlass}</p>
    <p><strong>Instructions:</strong> ${drink.strInstructions}</p>
    <p><strong>Price:</strong> $${drink.price}</p>
  `;

  const detailModal = new bootstrap.Modal(document.getElementById('detailModal'));
  detailModal.show();
}

document.getElementById("bnSearch").addEventListener("click", () => {
  const searchTerm = document.getElementById("search").value.trim();
  if (searchTerm) getCocktail(searchTerm);
});

getCocktail();
