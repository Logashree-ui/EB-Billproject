const express = require('express');
const router = express.Router();
const billController = require('../controllers/billController');
// const {sample}=require("../middleware/storage")


// all bills
router.get('/', billController.getBillsPage);

// add a bill
router.post('/add', billController.addBill);

// Delete bill
router.get('/delete/:id', billController.deleteBill);

// Show update form
router.get('/edit/:id', billController.editBillPage);

// Update bill
router.post('/edit/:id', billController.updateBill);

router.get("/img",(req,res)=>{
    res.render("image")
})

const multer=require('multer')
const storage=multer.diskStorage({
    destination:function(req,img,cb){
        cb(null,"./uploads/")
    },filename:function(req,img,cb){
        cb(null,img.originalname)
    }
})

const upload=multer({storage})

router.post("/imgUpload",upload.single("img"),billController.imgUpload);

module.exports = router;
