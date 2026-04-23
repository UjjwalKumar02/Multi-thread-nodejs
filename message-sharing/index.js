import cluster from "cluster";
import os from "os";

const numOfCores = os.cpus().length;
const num = 1000;

if (cluster.isPrimary) {
  console.log(`Main process is running!`);

  let totalSum = 0;
  let startTime = Date.now();
  let completed = 1;

  for (let i = 0; i < numOfCores; i++) {
    const worker = cluster.fork();

    let start = Math.floor(i * (num / numOfCores));
    let end = Math.floor((i + 1) * (num / numOfCores) - 1);

    setTimeout(() => {
      worker.send({ start, end });
    }, 1000);

    worker.on("message", (msg) => {
      totalSum += msg.sum;
      completed++;

      if (completed === numOfCores) {
        const endTime = Date.now();
        console.log(`Total sum : ${totalSum}`);
        console.log(`Time taken : ${endTime - startTime}`);
      }
    });
  }
} else {
  console.log(`Child process is running ${process.pid}`);

  process.on("message", (msg) => {
    let start = msg.start;
    let end = msg.end;

    let sum = 0;
    for (let i = start; i <= end; i++) {
      sum += i;
    }
    process.send({ sum: sum });
  });
}
