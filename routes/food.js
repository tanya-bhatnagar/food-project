var express = require("express");
var router = express.Router();
var pool = require("./pool");
var upload = require("./multer");
var LocalStorage = require('node-localstorage').LocalStorage;
localStorage = new LocalStorage('./scratch');
router.get("/food_interface", function (req, res, next) {
  try{
    var data=JSON.parse(localStorage.getItem("ADMIN"))
    if(data)
    res.render("foodinterface", { message: "" });
    else
    res.render('loginpage', { message: '' });
    }
    catch(e)
    {
      res.render('loginpage', { message: '' });
    }
  });;

router.get("/display_by_id_interface", function (req, res, next) {
  try{
    var data=JSON.parse(localStorage.getItem("ADMIN"))
    if(data)
    res.render("display_by_id", { message: "" });
    else
    res.render('loginpage', { message: '' });
    }
    catch(e)
    {
      res.render('loginpage', { message: '' });
    }
});

router.post(
    "/food_submit",
    upload.single("picture"),
    function (req, res, next) {
      console.log("DATA:", req.body);
      console.log("Files:", req.file);
      pool.query(
        "insert into fooddata(foodname, categoryid, subcategoryid, fooditemid, status, foodtype, ingridients, foodtaste, price, offerprice, picture) values(?,?,?,?,?,?,?,?,?,?,?)",
        [
          req.body.foodname,
          req.body.categoryid,
          req.body.subcategoryid,
          req.body.fooditemid,
          req.body.status,
          req.body.foodtype,
          req.body.ingridients,
          req.body.foodtaste,
          req.body.price,
          req.body.offerprice,
          req.file.filename, 
        ],
        function (error, result) {
          if (error) {
            res.render("foodinterface", {
              status: false,
              message: "Fail to Submit Record..",
            });
          } else {
            res.render("foodinterface", {
              status: true,
              message: "Record Submitted Successfully..",
            });
          }
        });
    });

    router.get("/display_all", function (req, res, next) {
      try{
        var data=JSON.parse(localStorage.getItem("ADMIN"))
        if(data)
        { 
      pool.query(
        "select F.*,(select C.categoryname from category C where C.categoryid=F.categoryid) as categoryname,(select S.subcategoryname from subcategory S where S.subcategoryid=F.subcategoryid)as subcategoryname,(select FT.foodname from fooditem FT where FT.fooditemid=F.fooditemid) as foodname  from fooddata F",
        function (error, result) {
          if (error) {
            res.render("displayall", { data: [] });
          } else {
            res.render("displayall", { data: result });
          }
        }
      );
    }
    else
    {
      res.render('loginpage', { message: '' });
    }
  }catch(e){
    res.render('loginpage', { message: '' });
  }
    });

    router.get("/display_by_id", function (req, res, next) {

      pool.query(
        "select F.*,(select C.categoryname from category C where C.categoryid=F.categoryid) as categoryname,(select S.subcategoryname from subcategory S where S.subcategoryid=F.subcategoryid)as subcategoryname,(select FT.foodname from fooditem FT where FT.fooditemid=F.fooditemid) as foodname from fooddata F where F.foodid=?",
        [req.query.foodid],
        function (error, result) {
          if (error) {
            res.render("displaybyid", { data: [] });
          } else {
            if(result.length==1)
            res.render("displaybyid", { data: result[0],status:true });
            else
            res.render("displaybyid", { data:[],status:false });
          }
        }
      );
    });

    router.post("/food_edit_delete", function (req, res, next) {
      if(req.body.btn=="Edit")
        {
        
      pool.query(
        "update fooddata set foodname=?, categoryid=?, subcategoryid=?, fooditemid=?, status=?, foodtype=?, ingridients=?, foodtaste=?, price=?, offerprice=? where foodid=?",
        [
          req.body.foodname,
          req.body.categoryid,
          req.body.subcategoryid,
          req.body.fooditemid,
          req.body.status,
          req.body.foodtype,
          req.body.ingridients,
          req.body.foodtaste,
          req.body.price,
          req.body.offerprice,
          req.body.foodid, 
        ],
        function (error, result) {
          if (error) {
            console.log(error);
            res.redirect("/food/display_all");
          } else {
            res.redirect("/food/display_all");
          }
        })
      }
      else
    {
    
      pool.query(
        "delete from fooddata  where foodid=?",
        [
          req.body.foodid,
        ],
        function (error, result) {
          if (error) {
            console.log(error);
            res.redirect("/food/display_all");
          } else {
            res.redirect("/food/display_all");
          }
        })
    }
    });

    router.get("/edit_image", function (req, res, next) {
    
    res.render("editimage",{data:req.query})
    
    })
    
    
    router.post("/edit_picture",upload.single("picture"), function (req, res, next) {
          
      pool.query(
        "update fooddata set picture=? where foodid=?",
        [
          req.file.filename,
          req.body.foodid],function (error, result) {
            if (error) {
              console.log(error);
              res.redirect("/food/display_all");
            } else {
              res.redirect("/food/display_all");
            }
          })
        })
  module.exports = router;