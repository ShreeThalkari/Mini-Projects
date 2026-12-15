import { TokenBucket } from "./algorithms/token-bucket.js";

const bucket = new TokenBucket(
    {
        strategy: "token-bucket",
        capacity: 10,
        refillRatePerSecond: 2
    },
    1000
);

// Consume all 10 initial tokens
for (let i = 0; i < 10; i++) {
    console.log(bucket.allowRequest(1000));
}

console.log("At 1500:", bucket.allowRequest(1500));
console.log("At 1750:", bucket.allowRequest(1750));
console.log("At 2000:", bucket.allowRequest(2000));