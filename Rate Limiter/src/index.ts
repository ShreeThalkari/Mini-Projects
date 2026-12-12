import { SlidingWindow } from "./algorithms/sliding-window.js";

const limiter = new SlidingWindow({
    strategy: "sliding-window",
    maxRequests: 3,
    windowMs: 10000
});

console.log(limiter.allowRequest(1000));
console.log(limiter.allowRequest(3000));
console.log(limiter.allowRequest(5000));
console.log(limiter.allowRequest(6000));
console.log(limiter.allowRequest(11000));