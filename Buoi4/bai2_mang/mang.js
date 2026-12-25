let array = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

let sum = 0;
let sc = 0;
let sl = 0;
for (let i = 0; i < array.length; i++) {
    sum += array[i];
    if (array[i] % 2 === 0) {
        sc += array[i];
    }else {
        sl += array[i];
    }
}
console.log(sum);
console.log("Tổng các số chẵn là: " + sc);
console.log("Tổng các số lẻ là: " + sl);
