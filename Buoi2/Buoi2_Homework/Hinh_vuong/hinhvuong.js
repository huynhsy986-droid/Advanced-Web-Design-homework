// Vòng lặp ngoài tạo 4 hàng hình vuông.
for (let i = 1; i <= 4; i++) {
    // Vòng lặp trong tạo 4 hình vuông cho mỗi hàng.
    for (let j = 1; j <= 4; j++) {
        // Viết thẻ div có lớp CSS hinhvuong trực tiếp ra trang HTML.
        document.write('<div class="hinhvuong"></div>');
    }

    // Xuống dòng sau khi đã tạo đủ 4 hình vuông của một hàng.
    document.write("<br>");
}