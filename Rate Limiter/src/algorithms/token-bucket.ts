
import { TokenBucketConfig, RateLimitResult } from "../core/types.js";

export class TokenBucket {

    private tokens: number;
    private lastRefillTime: number;

    constructor(
        private config: TokenBucketConfig,
        currentTime: number
    ) {
        this.tokens = this.config.capacity;
        this.lastRefillTime = currentTime;
    }

    private refill(currentTime: number) {

        if (currentTime <= this.lastRefillTime) {
            return;
        }

        let time_elapsed = currentTime - this.lastRefillTime;
        let convertion = time_elapsed / 1000;
        let token_to_add = convertion * this.config.refillRatePerSecond;

        this.tokens = Math.min(this.config.capacity, this.tokens + token_to_add)
        this.lastRefillTime = currentTime;
    }

    public allowRequest(currentTime: number): RateLimitResult {
        this.refill(currentTime);

        if (this.tokens >= 1) {
            this.tokens--;

            return {
                allowed: true,
                remaining: Math.floor(this.tokens),
                retryAfterMs: 0
            };
        }

        const retryAfterMs =
            ((1 - this.tokens) / this.config.refillRatePerSecond) * 1000;

        return {
            allowed: false,
            remaining: 0,
            retryAfterMs: Math.ceil(retryAfterMs)
        };
    }
}
