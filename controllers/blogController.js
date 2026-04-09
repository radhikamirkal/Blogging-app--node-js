const blogs = require('../models/blogs');
const base64 = require('base-64');

const home = async (req, res) => {
    const perPage=5;
    const page= req.query.page || 1;
    try{
        const Blogs= await blogs.find()
        .skip((perPage*page)-perPage)
        .limit(perPage)

        const count= await blogs.countDocuments();
        const totalPages= Math.ceil(count/perPage);
        res.render('home', { message: null, blogData: Blogs, current: page, pages: totalPages })
    }
    catch(err){
        res.render('home', { message: "Error fetching blogs", blogData: [] })
    }
    
}

const myblogs = async (req, res) => {
    const {message} = req.query
    const userId= req.session.userId;
    const myblogs = await blogs.find({userId})
    res.render('myblogs', { message: message? base64.decode(message):null, blogData: myblogs })
}

const addblog = async (req, res) => {
    res.render('addBlog', { message: null })
}

const editblog = async (req, res) => {
    try{
        const {blogId}= req.query
        const blogData= await blogs.findOne({_id:blogId})
        res.render('editblog', {message:null, blogData})
    }
    catch(err){
        const error=base64.encode('Blog cannot be edited');
        res.redirect(`/myblogs?message=${error}`);
    }
}

const createBlog = async (req, res) => {
    try {
        const { title, content } = req.body;

        const newBlog = new blogs({
            title,
            body: content,
            userId: req.session.userId
        });

        await newBlog.save(); // ✅ THIS WAS MISSING

        return res.redirect('/myblogs?message=Blog created successfully');

    } catch (err) {
        console.log(err);
        return res.render('addBlog', { message: "Blog cannot be created" });
    }
}

const updateBlog = async (req, res) => {
    try {
        
        const {blogId}= req.query
        blogs.findByIdAndUpdate({_id:blogId}, req.body)
        .then(response => {
            res.redirect('/myblogs?message=Blog updated successfully');
        })
        .catch(err => {
            const error=base64.encode('Blog cannot be edited');
            res.redirect(`/myblogs?message=${error}`);
        })

    }
    catch(err){
        const error=base64.encode('Blog cannot be edited');
        res.redirect(`/myblogs?message=${error}`);
    }
}

const deleteBlog = async (req, res) => {
    try {
        const {blogId}= req.query
        blogs.findByIdAndDelete({_id:blogId})
        .then(response => {
            res.redirect('/myblogs?message=Blog deleted successfully');
        })
        .catch(err => {
            const error=base64.encode('Blog cannot be deleted');
            res.redirect(`/myblogs?message=${error}`);
        })  
    } catch (err) {
            const error=base64.encode('Blog cannot be deleted');
            res.redirect(`/myblogs?message=${error}`);    }

}

module.exports = {
    home
    , myblogs
    , addblog
    , createBlog
    ,deleteBlog
    ,editblog
    ,updateBlog
}