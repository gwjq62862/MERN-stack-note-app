import ratelimit from "../config/redis.js"

const rateLimiter = async (req, res, next) => {



    try {
        const { success } = await ratelimit.limit(`note-${req.ip}`)
         
        if (!success) return res.status(429).json({ message: "Too many requests" });
        next()
    }
    catch (err) {
        console.error("Rate limiter error:", err);
        res.status(500).json({ message: "Rate limiter failed" });
        next(err)
    }


}

export default rateLimiter