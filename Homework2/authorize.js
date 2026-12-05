const authorization = (req, res, next) => {
    const user = req.query.user;

    if (user !== "admin") {
        return res.status(403).send("Access Denied");
    }

    next();
};

module.exports = authorization;