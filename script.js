// Products and Edit Index
let products = JSON.parse(localStorage.getItem("products")) || [
  {name:"Milk", price:50, qty:2, gst:5},
  {name:"Bread", price:40, qty:1, gst:5},
  {name:"Rice", price:80, qty:3, gst:5},
  {name:"Salt", price:20, qty:2, gst:5},
  {name:"Shampoo", price:120, qty:1, gst:12}
];
let editIndex = -1;

// Add or Update Product
function addProduct() {
  let name = document.getElementById("name").value;
  let price = +document.getElementById("price").value;
  let qty = +document.getElementById("qty").value;
  let gst = +document.getElementById("gst").value;

  if (!name || !price || !qty) {
    alert("Please fill all fields!");
    return;
  }

  let product = { name, price, qty, gst };

  if (editIndex === -1) {
    products.push(product);
  } else {
    products[editIndex] = product;
    editIndex = -1;
  }

  localStorage.setItem("products", JSON.stringify(products));
  clearFields();
  displayProducts();
}

// Display Products
function displayProducts() {
  let list = document.getElementById("productList");
  let search = document.getElementById("search").value.toLowerCase();
  let grandTotal = 0;

  list.innerHTML = "";

  products.forEach((p, index) => {
    if (!p.name.toLowerCase().includes(search)) return;

    let total = p.price * p.qty;
    let gstAmount = total * (p.gst / 100);
    let finalTotal = total + gstAmount;

    grandTotal += finalTotal;

    list.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>₹${p.price}</td>
        <td>${p.qty}</td>
        <td>${p.gst}%</td>
        <td>₹${finalTotal.toFixed(2)}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editProduct(${index})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${index})">Delete</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("grandTotal").innerText = "Total: ₹" + grandTotal.toFixed(2);
}

// Delete Product
function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
}

// Edit Product
function editProduct(index) {
  let p = products[index];

  document.getElementById("name").value = p.name;
  document.getElementById("price").value = p.price;
  document.getElementById("qty").value = p.qty;
  document.getElementById("gst").value = p.gst;

  editIndex = index;
}

// Clear Input Fields
function clearFields() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("gst").value = "";
}

// Dark Mode Toggle
function toggleDark() {
  document.body.classList.toggle("dark");
}

// Print Bill
function printBill() {
  let date = new Date().toLocaleString();

  let bill = `
    <h1 style="text-align:center;">Parmar General Store</h1>
    <p style="text-align:center;">Kharar, Punjab</p>
    <p style="text-align:center;">Date: ${date}</p>
    <hr>
    <table border='1' width='100%' cellspacing='0' cellpadding='5'>
      <tr>
        <th>Name</th>
        <th>Qty</th>
        <th>Total</th>
      </tr>
  `;

  let grandTotal = 0;

  products.forEach(p => {
    let total = p.price * p.qty;
    let gstAmount = total * (p.gst / 100);
    let finalTotal = total + gstAmount;

    grandTotal += finalTotal;

    bill += `
      <tr>
        <td>${p.name}</td>
        <td>${p.qty}</td>
        <td>₹${finalTotal.toFixed(2)}</td>
      </tr>
    `;
  });

  bill += `
    </table>
    <h3 style="text-align:right;">Grand Total: ₹${grandTotal.toFixed(2)}</h3>
    <p style="text-align:center;">Thank you for shopping! 🙏</p>
  `;

  let win = window.open("", "", "width=800,height=600");
  win.document.write(bill);
  win.print();
}

// Initial Display
displayProducts();