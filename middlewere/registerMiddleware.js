export default function registerMiddleware(req, res, next) {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "username и password обязательны" });
    }

    if (typeof username !== "string" || username.trim().length < 3) {
        return res.status(400).json({ message: "username: минимум 3 символа" });
    }

    if (typeof password !== "string" || password.length < 6) {
        return res.status(400).json({ message: "password: минимум 6 символов" });
    }

    req.body.username = username.trim();
    next();
}
