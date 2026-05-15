import jwt from "jsonwebtoken";

export default function AuthMidlewere(req, res, next) {
    if (req.method === "OPTIONS") {
        return next();
    }

    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "Пользователь не авторизован: нет токена" });
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Пользователь не авторизован: неверный формат" });
        }

        const decode = jwt.verify(token, process.env.secret_key);
        req.user = decode;
        next();
    } catch (e) {
        console.log(e);
        return res.status(401).json({ message: "Пользователь не авторизован" });
    }
}