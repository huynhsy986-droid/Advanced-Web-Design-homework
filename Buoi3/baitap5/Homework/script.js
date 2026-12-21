// Lưu số thứ tự sản phẩm và tổng tiền của tất cả sản phẩm.
var id = 0;
var total = 0;

function addProduct(name, quantity, price) {
    id++;

    // Thành tiền = số lượng x đơn giá.
    var subTotal = quantity * price;
    var row = document.getElementById("items").insertRow();

    row.insertCell().textContent = id;
    row.insertCell().textContent = name;
    row.insertCell().textContent = quantity;
    row.insertCell().textContent = price;
    row.insertCell().textContent = subTotal;

    // Cộng thành tiền của sản phẩm mới vào tổng chung.
    total += subTotal;
    document.getElementById("total").textContent = total;
}

function add() {
    // Lấy dữ liệu người dùng nhập và chuyển sang kiểu số để tính toán.
    var name = document.getElementById("pname").value.trim();
    var quantity = parseInt(document.getElementById("qty").value, 10);
    var price = parseFloat(document.getElementById("price").value);

    // Không thêm sản phẩm nếu dữ liệu nhập chưa hợp lệ.
    if (name === "" || isNaN(quantity) || quantity <= 0 ||
        isNaN(price) || price < 0) {
        alert("Vui lòng nhập tên, số lượng lớn hơn 0 và giá hợp lệ.");
        return;
    }

    addProduct(name, quantity, price);
}
