
const foods = [
    {
        id: 1,
        name: "Chicken Biryani",
        price: 180,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c"
    },
    {
        id: 2,
        name: "Pizza",
        price: 250,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    },
    {
        id: 3,
        name: "Burger",
        price: 120,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
    },
    {
        id: 4,
        name: "Fried Rice",
        price: 150,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
    },
    {
        id: 5,
        name: "Sandwich",
        price: 100,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
    },
    {
        id: 6,
        name: "Pasta",
        price: 160,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601"
    }
];

let cart = [];

// Display food items
function displayFoods() {
    const foodList = document.getElementById("food-list");

    foodList.innerHTML = foods.map(food => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p>₹${food.price}</p>
            <button class="btn"
                onclick="addToCart(${food.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// Add food to cart
function addToCart(id) {
    const food = foods.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();
}

// Display cart
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>
                    ${item.name} - ₹${item.price}
                </span>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    totalElement.textContent = total;
}

// Change quantity
function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        displayCart();
    }
}

// Remove item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    document.getElementById("checkout")
        .scrollIntoView({ behavior: "smooth" });
}

// Confirm order
document.getElementById("order-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const address = document.getElementById("address").value;

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const orderId = "ORD" + Date.now();

        document.getElementById("message").innerHTML =
            `Thank you, ${name}!<br>
             Your order has been placed successfully.<br>
             Order ID: ${orderId}<br>
             Total Amount: ₹${total}<br>
             Delivery Address: ${address}`;

        alert("Order placed successfully!");

        cart = [];
        displayCart();

        this.reset();
    });

// Initialize website
displayFoods();
displayCart();
