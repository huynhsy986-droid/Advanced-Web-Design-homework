// Chuỗi đầu tiên.
var a = "Hello";
// Chuỗi thứ hai.
var b = "World";
// Nối hai chuỗi bằng một khoảng trắng.
var c = a + " " + b;

// Các cách hiển thị kết quả: thông báo hoặc ghi trực tiếp ra trang.
// alert(c);
// document.write(c);

// Tìm phần tử có id="kq" trong HTML và thay nội dung bằng chuỗi c.
document.getElementById("kq").innerText = c;