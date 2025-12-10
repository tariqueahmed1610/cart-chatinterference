let cart = [];

function addToCart(name, price) {
    let item = cart.find(i => i.name === name);
    if(item) {
        item.quantity += 1;
    } else {
        cart.push({name: name, price: price, quantity: 1});
    }
    updateCart();
}

function removeFromCart(name) {
    cart = cart.filter(i => i.name !== name);
    updateCart();
}

function updateCart() {
    let tbody = document.querySelector("#cart-table tbody");
    tbody.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>$${item.price}</td>
            <td>${item.quantity}</td>
            <td>$${(item.price * item.quantity).toFixed(2)}</td>
            <td><button onclick="removeFromCart('${item.name}')">Remove</button></td>
        `;
        tbody.appendChild(row);
        total += item.price * item.quantity;
    });
    document.getElementById("cart-total").innerText = "Total: $" + total.toFixed(2);
}

let messages = [];

function Message(text, sender) {
    this.text = text;
    this.sender = sender;
    this.time = new Date().toLocaleTimeString();
}

function sendMessage() {
    let input = document.getElementById("chat-input");
    let text = input.value.trim();
    if(text === "") {
        alert("Message cannot be empty!");
        return;
    }

    let userMsg = new Message(text, "User");
    messages.push(userMsg);
    displayMessage(userMsg);
    input.value = "";

    setTimeout(() => {
        let botMsg = new Message("This is an automated reply.", "Bot");
        messages.push(botMsg);
        displayMessage(botMsg);
    }, 1000);
}

function displayMessage(msg) {
    let chatBox = document.getElementById("chat-box");
    let div = document.createElement("div");
    div.classList.add("message");
    div.classList.add(msg.sender.toLowerCase());
    div.textContent = `[${msg.time}] ${msg.sender}: ${msg.text}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}
