let sum = 0;
let count = 0;
for (let i = 2; i < 30; i++) {
    let isPrime = true;
    if ( i == 2){
        sum += i;
        count++;
        continue;
    }
    for (let j = 2; j < i; j++) {
        if (i % j == 0) {
            isPrime = false;
            break;
        }
    }
    if (!isPrime) {
        continue;
    }
    sum += i;
    count++;
}
console.log("Tổng 30 số nguyên tố đầu tiên là : " + sum);
