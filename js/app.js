
"use strict";

// Año automático en el pie de página
document.getElementById("year").textContent =
    new Date().getFullYear();

// Carrito de pedidos
const cart = [];

const cartCount = document.getElementById("cart-count");
const cartButton = document.getElementById("cart-button");

// Mostrar cantidad de productos
cartCount.textContent = cart.length;

// Botón del carrito
cartButton.addEventListener("click", () => {
    alert("Tu carrito está vacío.");
});

console.log("Coffee Shop iniciado correctamente.");