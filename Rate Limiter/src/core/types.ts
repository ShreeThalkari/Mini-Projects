
export type Strategy = "sliding-window" | "token-bucket";

export interface SlidingWindowConfig {
    strategy: "sliding-window";
    maxRequests: number;
    windowMs: number;
}

export interface TokenBucketConfig {
    strategy: "token-bucket";
    capacity: number;
    refillRatePerSecond: number;
}

export interface RateLimitRequest {
    clientId: string;
    resourceId: string;
}

export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    retryAfterMs: number;
}

export type RateLimitConfig =
    | SlidingWindowConfig
    | TokenBucketConfig;

export interface RateLimitAlgorithm {
    allowRequest(currentTime: number): RateLimitResult;
}
