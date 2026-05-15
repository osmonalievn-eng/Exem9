import Post from "../model/Post.js";

class Postcontroller {
    async getAll(req, res) {
        try {
            const posts = await Post.find().populate("author", "username role");
            return res.json(posts);
        } catch (e) {
            console.log(e);
            return res.status(500).json({ message: "Ошибка при получении постов" });
        }
    }

    async getOne(req, res) {
        try {
            const post = await Post.findById(req.params.id).populate("author", "username role");
            if (!post) {
                return res.status(404).json({ message: "Пост не найден" });
            }
            return res.json(post);
        } catch (e) {
            console.log(e);
            return res.status(500).json({ message: "Ошибка при получении поста" });
        }
    }

    async create(req, res) {
        try {
            const { title, content } = req.body;
            if (!title || !content) {
                return res.status(400).json({ message: "title и content обязательны" });
            }

            const post = await Post.create({
                title,
                content,
                author: req.user.id,
            });

            const populated = await post.populate("author", "username role");
            return res.status(201).json(populated);
        } catch (e) {
            console.log(e);
            return res.status(500).json({ message: "Ошибка при создании поста" });
        }
    }

    async update(req, res) {
        try {
            const { title, content } = req.body;
            if (title !== undefined) req.post.title = title;
            if (content !== undefined) req.post.content = content;

            await req.post.save();
            const populated = await req.post.populate("author", "username role");
            return res.json(populated);
        } catch (e) {
            console.log(e);
            return res.status(500).json({ message: "Ошибка при обновлении поста" });
        }
    }

    async remove(req, res) {
        try {
            await req.post.deleteOne();
            return res.json({ message: "Пост удалён" });
        } catch (e) {
            console.log(e);
            return res.status(500).json({ message: "Ошибка при удалении поста" });
        }
    }
}

export default new Postcontroller();
