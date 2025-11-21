var express = require('express');
var router = express.Router();
const userModel = require('./users');
const postModel = require('./posts')
const upload = require('./multer')
const passport = require('passport');
const localstrategy = require('passport-local');
const posts = require('./posts');
passport.use(new localstrategy(userModel.authenticate()))

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('register')
});
router.get('/login', function(req, res, next) {
  res.render('login',{error: req.flash('error')})
});

router.get('/posts/:id',isLoggedIn,async function(req,res){
  const post = await postModel.findById(req.params.id)
  res.render('post',{post})
})

router.get('/feed',isLoggedIn,async function(req, res) {
const user = await userModel.findOne({ username: req.session.passport.user });
 const posts = await postModel.find().populate("users")
  res.render('feed',{ posts,user })
});

router.post('/userprofile',isLoggedIn,upload.single("profilephoto"), async function(req,res){
const user = await userModel.findOne({ username: req.session.passport.user });
  user.profileimage = req.file.filename
  await user.save()
  res.redirect('/profile')
})

router.post('/upload',isLoggedIn,upload.single('file'),async function(req, res, next) {
  if(!req.file){
   return res.send("no file uploaded")
  }
  const user = await userModel.findOne({ username: req.session.passport.user });
   const postdata = await postModel.create({
    image: req.file.filename,
    PostText: req.body.filecaption,
    users: user._id
  })
  user.posts.push(postdata._id)
  await user.save()
  res.redirect('/profile')

});

router.get('/profile',isLoggedIn,async function(req, res, next) {
  const user = await userModel.findOne({
    username: req.session.passport.user
  })
  .populate("posts")
  console.log(user)
  res.render('profile',{user});
});

router.post('/register', function(req, res, next) {
  const data = new userModel({
    username: req.body.username,
    email: req.body.email
  })
  userModel.register(data,req.body.password)
  .then(function(registereduser){
    passport.authenticate('local')(req,res,function(){
      res.redirect('/profile')
    })
  })
});

router.post('/login',passport.authenticate("local",{
  successRedirect: '/profile' ,
  failureRedirect: '/login',
  failureFlash: true
}), function(req, res, next) {
 
});

router.get('/logout',function(req,res,next){
  req.logout(function(err){
    if (err){return next(err)}
    res.redirect('/')
  })
})


function isLoggedIn(req,res,next){
  if (req.isAuthenticated()){
    return next()
  }
  res.redirect('/login')
}


module.exports = router;
