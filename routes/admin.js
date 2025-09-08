var express = require('express');
var router = express.Router();
var pool = require('./pool')
var LocalStorage = require('node-localstorage').LocalStorage;
localStorage = new LocalStorage('./scratch');

/* GET home page. */
router.get('/login_page', function(req, res, next) {
  res.render('loginpage', { message: '' });
});

router.get('/logout', function(req, res, next) {
    localStorage.clear()
    res.redirect('/admin/login_page')
  });
router.post('/chk_admin_login', function(req, res, next) {
    pool.query("SELECT * FROM admins WHERE (emailid=? OR mobileno=?) AND password=?", [req.body.emailid, req.body.emailid, req.body.password], function(error, result) {
        if (error) {
            res.render('loginpage', { message: 'Database error, please contact the database administrator.' });
        } else {
            if (result.length == 1) 
            {
                localStorage.setItem('ADMIN',JSON.stringify(result[0]))
                res.render('dashboard', { data: result[0] });
            } 
            else 
            res.render('loginpage', { message: 'Invalid email/password/mobile number.' });
            
        }
    });
});

module.exports = router;
