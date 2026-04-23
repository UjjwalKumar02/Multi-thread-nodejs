import os from "os";
import cluster from "cluster";
import { app } from "./index.js";

const PORT = 3000;
const numOfCores = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`No of cores = ${numOfCores}`);
  console.log("Main process is running!");
  cluster.schedulingPolicy = cluster.SCHED_RR;

  for (let i = 0; i < numOfCores; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died!`);
    console.log(`Starting new child process : ${process.pid}`);
    cluster.fork();
  });
} else {
  app.listen(PORT, () => {
    console.log(
      `Child process is running on ${PORT} and pid is ${process.pid}`,
    );
  });
}
