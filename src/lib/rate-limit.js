/**
 * Simple in-memory limiter for the API routes. Every running copy of the server
 * counts for itself, so this slows abuse down but does not stop a large attack.
 */

const counters = new Map();

// Clean up expired entries every 5 minutes
setInterval(() => {
	const now = Date.now();
	for (const [key, value] of counters) {
		if (now > value.until) counters.delete(key);
	}
}, 5 * 60 * 1000).unref?.();

/**
 * Counts one use of `key`.
 * @returns {boolean} false once `limit` uses are passed within `windowMs`
 */
export function allow(key, limit, windowMs) {
	const now = Date.now();
	const record = counters.get(key);
	if (!record || now > record.until) {
		counters.set(key, { count: 1, until: now + windowMs });
		return true;
	}
	record.count++;
	return record.count <= limit;
}

/**
 * The visitor's address. The platform in front of us adds it as the last entry;
 * everything before it can be made up by the visitor.
 */
export function callerIp(request) {
	return request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}
