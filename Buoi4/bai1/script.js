var id = 0;
var totalCents = 0;
var numberFormat = new Intl.NumberFormat("vi-VN", {
    maximumFractionDigits: 2
});

function add() {
    var form = document.getElementById("frm");

    if (!form.reportValidity()) {
        return;
    }

    id++;

    var pname = document.getElementById("pname").value.trim();
    var qty = Number(document.getElementById("qty").value);
    var price = Number(document.getElementById("pri").value);
    var priceCents = Math.round(price * 100);
    var subCents = qty * priceCents;
    var row = "<tr>";

    row += "<td>" + id + "</td>";
    row += "<td>" + escapeHtml(pname) + "</td>";
    row += "<td>" + qty + "</td>";
    row += "<td>" + numberFormat.format(priceCents / 100) + "</td>";
    row += "<td>" + numberFormat.format(subCents / 100) + "</td>";
    row += "</tr>";

    document.getElementById("tbody").insertAdjacentHTML("beforeend", row);

    totalCents += subCents;
    document.getElementById("total").textContent =
        numberFormat.format(totalCents / 100);
    form.reset();
}

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}
