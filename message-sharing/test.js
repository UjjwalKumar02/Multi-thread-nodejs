let sum = 0;
let num = 1000;
let startTime = Date.now();

for (let i = 0; i <= num; i++) {
  sum += i;
}

let endTime = Date.now();
console.log(`Sum  = ${sum}`);
console.log(`Time = ${endTime - startTime}`);
