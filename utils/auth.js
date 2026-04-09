const requireAuth = (req, res, next) => {
    if(!req.session.userId){
        return res.redirect('/login?message=Please login to access this page');
    }
    next()
}

const checkAuth = (req, res, next) => {
    res.locals.isAuthenticated = req.session.userId ? true : false;
    next();
}

module.exports = {
    requireAuth,
    checkAuth
}