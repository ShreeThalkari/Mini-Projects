import {
    RateLimitConfig,
    RateLimitRequest,
    RateLimitResult,
    RateLimitAlgorithm
} from "./types.js";

import { SlidingWindow } from "../algorithms/sliding-window.js";
import { TokenBucket } from "../algorithms/token-bucket.js";

interface WindowEntry {
    window: SlidingWindow;
    lastAccessedAt: number;
}

interface AlgorithmEntry {
    algorithm: RateLimitAlgorithm;
    lastAccessedAt: number;
}

export class RateLimiter {

    private algorithms: Map<string, AlgorithmEntry> = new Map();

    constructor(
        private config: RateLimitConfig,
        private now: () => number = Date.now
    ) { }

    private createAlgorithm(currentTime: number): RateLimitAlgorithm {
        if (this.config.strategy === "sliding-window") {
            return new SlidingWindow(this.config);
        }
        else {
            return new TokenBucket(this.config, currentTime);
        }
    }

    public check(request: RateLimitRequest): RateLimitResult {
        const currentTime = this.now();

        const key = JSON.stringify([
            request.clientId,
            request.resourceId
        ]);

        let entry = this.algorithms.get(key);

        if (!entry) {
            entry = {
                algorithm: this.createAlgorithm(currentTime),
                lastAccessedAt: currentTime
            };

            this.algorithms.set(key, entry);
        }

        entry.lastAccessedAt = currentTime;

        return entry.algorithm.allowRequest(currentTime);
    }

    public removeInactiveWindows(idleTimeoutMs: number): number {
        const currentTime = this.now();
        let removedCount = 0;

        for (const [key, entry] of this.algorithms) {
            const inactiveDuration =
                currentTime - entry.lastAccessedAt;

            if (inactiveDuration >= idleTimeoutMs) {
                this.algorithms.delete(key);
                removedCount++;
            }
        }

        return removedCount;
    }
}
