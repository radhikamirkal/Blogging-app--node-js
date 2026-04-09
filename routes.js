const express= require('express');
const router = express.Router();
const { signup } = require('./controllers/userController');
const { loginpage } = require('./controllers/userController');
const { register } = require('./controllers/userController');
const { login } = require('./controllers/userController');
const { allusers } = require('./controllers/userController');
const {requireAuth} = require('./utils/auth');
const { logout } = require('./controllers/userController');
const { home, myblogs, addblog, createBlog, deleteBlog, editblog, updateBlog} = require('./controllers/blogController');


router.get('/signup', signup);

router.get('/login', loginpage);


router.post('/register', register);

router.post('/login', login);

router.get('/allusers',requireAuth, allusers)

router.get('/logout', logout)

router.get('/', home)

router.get('/myblogs', myblogs)

router.get('/addblog', requireAuth, addblog)

router.get('/editblog', requireAuth, editblog)

router.post('/createBlog', requireAuth, createBlog)

router.post('/updateBlog', requireAuth, updateBlog)

router.get('/deleteBlog', requireAuth, deleteBlog)

module.exports = router;