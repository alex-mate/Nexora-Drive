function getIndex(req, res) {
    res.render("index", { user: req.user });
}

export default { getIndex };