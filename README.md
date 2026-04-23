## Notes:

![image](./assets/diagram.png)

#### Basics

- **Program** → static code
- **Process** → running instance of a program
- **Thread** → execution unit inside a process

#### Node.js model

- JavaScript runs on **1 main thread (event loop)**
- Each Node.js process = **single-threaded for JS**
- There are background threads (libuv), but they don’t run your JS code

#### CPU cores

- A **core** executes threads
- Simple model:
  - **1 core ≈ 1 thread at a time**

- Real CPUs may support multiple threads per core (advanced detail)

#### Without cluster

- 1 process → 1 thread → uses **1 core**
- Other cores stay mostly unused for CPU-heavy work

#### With cluster

- `cluster.fork()` creates **multiple processes**
- Each process has:
  - its own memory
  - its own event loop
  - 1 JS thread

👉 So:

```txt
N cores → N processes → N threads → parallel execution
```

#### Scheduling (important)

- OS scheduler assigns threads to cores
- If processes > cores:
  - CPU switches between them (context switching)

#### Communication

- Processes do **not share memory**
- Use **IPC** (`process.send`, `on("message")`)

#### Key takeaway

👉 Node.js is single-threaded per process,
👉 but achieves parallelism using **multiple processes (cluster)** across CPU cores.
