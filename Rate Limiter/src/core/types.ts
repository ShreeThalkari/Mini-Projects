type Strategy = "sliding-window" | "token-bucket";

interface SlidingWindowConfig {
    strategy: "sliding-window",
    maxRequests: number,
    windowMs: number
}

interface TokenBucketConfig {
    strategy: "token-bucket",
    capacity: number,
    refillRatePerSecond: 2
}

interface RateLimitRequest {
    clientId: string,
    resourceId: string
}

interface RateLimitResult {
    allowed: boolean,
    remaining: number,
    retryAfterMs: number
}

export {
    SlidingWindowConfig,
    RateLimitResult
}