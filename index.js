const express = require('express');
const mongoose = require('mongoose');
const app = express();  
const router = require('./routes');
const session = require('express-session');
const { checkAuth } = require('./utils/auth');

app.set('view engine', 'ejs');

mongoose.connect("mongodb+srv://radhikamirkal_db_user:XmqknINmIORmDq1S@cluster0.3c6ldvi.mongodb.net/myDatabase?retryWrites=true&w=majority")
.then((res) => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.log(err);
}
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'dummy-key',
    resave: true,
    saveUninitialized: true,
}))

app.use(checkAuth)

app.use(router);




app.listen(3000, () => {
    console.log("Server is running on port 3000");
});