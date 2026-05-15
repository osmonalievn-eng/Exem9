import Post from "../model/Post.js";

export default async function postPermissionMiddleware(req, res, next) {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Пост не найден" });
        }

        req.post = post;

        const userId = String(req.user.id);
        const authorId = String(post.author);
        const roles = req.user.role || [];
        const isAdmin = roles.includes("ADMIN");
        const isOwner = userId === authorId;

        if (isOwner || isAdmin) {
            return next();
        }

        return res.status(403).json({
            message: "Доступ запрещён: редактировать и удалять может только автор или админ",
        });
    } catch (e) {
        console.log(e);
        return res.status(500).json({ message: "Ошибка проверки прав" });
    }
}
