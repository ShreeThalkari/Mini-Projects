
import { SlidingWindowConfig, RateLimitResult } from "../core/types.js";

export class SlidingWindow {

    private timestamps: number[] = [];

    constructor(private config: SlidingWindowConfig) { }

    public allowRequest(currentTime: number): RateLimitResult {
        const cutoff = currentTime - this.config.windowMs;

        while (
            this.timestamps.length > 0 &&
            this.timestamps[0] <= cutoff
        ) {
            this.timestamps.shift();
        }

        if (this.timestamps.length >= this.config.maxRequests) {

            const retryAfterMs =
                this.timestamps[0] + this.config.windowMs - currentTime;

            return {
                allowed: false,
                remaining: 0,
                retryAfterMs
            };
        }

        this.timestamps.push(currentTime);

        return {
            allowed: true,
            remaining: this.config.maxRequests - this.timestamps.length,
            retryAfterMs: 0
        };
    }
}
