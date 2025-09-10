const { authJwt } = require("../../middlewares");
const { upload } = require("../../utils/uploads/upload-file");
const express = require("express");
const fs = require("fs");
const path = require('path'); // เพิ่ม path module
const { AttachmentController, DeviceController, SiteController, CustomerController, ClaimController } = require("../../controllers");

module.exports = function (app) {
  //attachment
  app.post("/attachment/getAttachmentBy", authJwt.verifyToken, AttachmentController.getAttachmentBy)
  app.post("/attachment/getAttachmentById", authJwt.verifyToken, AttachmentController.getAttachmentById)
  app.post("/attachment/getAttachmentByRefId", authJwt.verifyToken, AttachmentController.getAttachmentByRefId)
  app.post("/attachment/insertAttachment", authJwt.verifyToken, AttachmentController.insertAttachment)
  app.post("/attachment/updateAttachmentById", authJwt.verifyToken, AttachmentController.updateAttachmentById)
  app.post("/attachment/updateAttachmentByRefId", authJwt.verifyToken, AttachmentController.updateAttachmentByRefId)
  app.post("/attachment/deleteAttachmentById", authJwt.verifyToken, AttachmentController.deleteAttachmentById)

  app.post("/device/getDeviceBy",  DeviceController.getDeviceBy)
  app.post("/device/getDeviceById", DeviceController.getDeviceById)
  app.post("/device/insertDevice",  authJwt.verifyToken, DeviceController.insertDevice)
  app.post("/device/updateDeviceById",  authJwt.verifyToken, DeviceController.updateDeviceById)
  app.post("/device/deleteDeviceById",   authJwt.verifyToken, DeviceController.deleteDeviceById)
  
  app.post("/device/getDeviceBySite", authJwt.verifyToken, DeviceController.getDeviceBySite)
  app.post("/device/getDeviceByCameraId",  authJwt.verifyToken, DeviceController.getDeviceByCameraId)

  app.post("/site/getSiteBy", authJwt.verifyToken, SiteController.getSiteBy)
  app.post("/site/getSiteById", authJwt.verifyToken, SiteController.getSiteById)
  app.post("/site/insertSite", authJwt.verifyToken, SiteController.insertSite)
  app.post("/site/updateSiteById", authJwt.verifyToken, SiteController.updateSiteById)
  app.post("/site/deleteSiteById", authJwt.verifyToken, SiteController.deleteSiteById)

  app.post("/customer/getCustomerBy",  authJwt.verifyToken, CustomerController.getCustomerBy)
  app.post("/customer/getCustomerById", CustomerController.getCustomerById)
  app.post("/customer/insertCustomer",  authJwt.verifyToken, CustomerController.insertCustomer)
  app.post("/customer/updateCustomerById",  authJwt.verifyToken, CustomerController.updateCustomerById)
  app.post("/customer/deleteCustomerById",  authJwt.verifyToken,  CustomerController.deleteCustomerById)

  app.post('/claim/getClaimBy', ClaimController.getClaimBy);
  app.post('/claim/getClaimById', ClaimController.getClaimById);
  app.post('/claim/insertClaim', authJwt.verifyToken, ClaimController.insertClaim);
  app.post('/claim/updateClaimById', authJwt.verifyToken, ClaimController.updateClaimById);
  app.post('/claim/deleteClaimById',  authJwt.verifyToken, ClaimController.deleteClaimById);

  // Upload routes
  app.post("/upload/insertUpload", authJwt.verifyToken, (req, res) => {
    upload(req, res, function(err) {
      if (err) {
        return res.status(400).json({
          require: false,
          unauthorized: false,
          message: "File upload error",
          error: err.message
        });
      }
      
      return res.status(200).json({
        require: true,
        unauthorized: false,
        message: "Files uploaded successfully",
        files: req.files ? req.files.map(file => file.filename) : []
      });
    });
  });

  app.get("/upload/getUpload/:name", function (req, res) {
    const name = req.params.name
    const filePath = "./uploads/" + name
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.json({ require: false })
      } else {
        res.set("Content-Type", "image/jpg")
        res.send(data)
      }
    })
  })

  app.delete("/upload/deleteUpload", authJwt.verifyToken, (req, res) => {
    // console.log("Received DELETE /upload/deleteUpload");
    // console.log("Request body:", req.body);
    try {
      const { filename } = req.body;
      if (!filename) {
        return res.status(400).json({
          require: false,
          message: "ไม่พบชื่อไฟล์ที่ต้องการลบ"
        });
      }
      const filePath = path.resolve(__dirname, '../../uploads', filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      return res.status(200).json({
        require: true,
        message: "ลบไฟล์สำเร็จหรือไฟล์ไม่มีอยู่แล้ว"
      });
    } catch (error) {
      return res.status(500).json({
        require: false,
        message: "เกิดข้อผิดพลาดในการลบไฟล์",
        error: error.message
      });
    }
  });
}
