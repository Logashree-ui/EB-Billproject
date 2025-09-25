const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const multer = require('multer');

exports.getBillsPage = async (req, res) => {
    const bills = await prisma.bill.findMany();
    res.render('index', { bills });
};

exports.addBill = async (req, res) => {
    const { previousUnit, currentUnit, category } = req.body;
    const netUnit = currentUnit - previousUnit;
    const rate = category === 'Residential' ? 5 : 8;
    const total = netUnit * rate;

    await prisma.bill.create({
        data: {
            previousUnit: parseFloat(previousUnit),
            currentUnit: parseFloat(currentUnit),
            netUnit,
            category,
            total
        }
    });

    res.redirect('/');
};

exports.deleteBill = async (req, res) => {
    const { id } = req.params;
    await prisma.bill.delete({
        where: { id: parseInt(id) }
    });
    res.redirect('/');
};

exports.editBillPage = async (req, res) => {
    const { id } = req.params;
    const bill = await prisma.bill.findUnique({
        where: { id: parseInt(id) }
    });

    if (!bill) {
        return res.redirect('/');
    }

    res.render('edit', { bill });
};

exports.updateBill = async (req, res) => {
    const { id } = req.params;
    const { previousUnit, currentUnit, category } = req.body;
    const netUnit = currentUnit - previousUnit;
    const rate = category === 'Residential' ? 5 : 8;
    const total = netUnit * rate;

    await prisma.bill.update({
        where: { id: parseInt(id) },
        data: {
            previousUnit: parseFloat(previousUnit),
            currentUnit: parseFloat(currentUnit),
            netUnit,
            category,
            total
        }
    });

    res.redirect('/');
};


exports.imgUpload =async(req, res) =>{
    console.log("function worked")
    img=req.file
    console.log(img)
    await prisma.imageUpload.create({
        data:{
            imageName:img.originalname
        }
    })
    res.send("image uploaded")

}
