const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getDeviceBy = function getDeviceBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_device AS tb1
                WHERE true 
                ORDER BY tb1.device_name ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getDeviceById = function getDeviceById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_device
                WHERE device_table_uuid = ${connection.escape(data.device_table_uuid)} `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}



Task.insertDevice = function insertDevice(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = "";
    let device_table_uuid = uuidv4();
    sql += `INSERT INTO ${db["base"]}.tb_device SET
                  device_table_uuid = ${connection.escape(device_table_uuid)},
                  device_name = ${connection.escape(data.device_name)},
                  device_brand = ${connection.escape(data.device_brand)},
                  device_version = ${connection.escape(data.device_version)},
                  sn_serial =  ${connection.escape(data.sn_serial)},
                  color =  ${connection.escape(data.color)},
                  purchase_date = ${connection.escape(data.purchase_date)}, 
                  purchase_location = ${connection.escape(data.purchase_location)}, 
                  date_warrant_start =  ${connection.escape(data.date_warrant_start)},
                  date_warrant_end =  ${connection.escape(data.date_warrant_end)},
                  warrant_type =  ${connection.escape(data.warrant_type)},
                  location =  ${connection.escape(data.location)},
                  is_active = ${connection.escape(data.is_active)},
                  file_name = ${connection.escape(data.file_name)},
                  customer_table_uuid = ${connection.escape(data.customer_table_uuid)},
                  create_date = now(),
                  create_by = ${connection.escape(data.create_by)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: device_table_uuid }, require: true });
      }
    });
  });
};


Task.updateDeviceById = function updateDeviceById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE  ${db["base"]}.tb_device SET
                  device_name = ${connection.escape(data.device_name)},
                  device_brand = ${connection.escape(data.device_brand)},
                  device_version = ${connection.escape(data.device_version)},
                  sn_serial =  ${connection.escape(data.sn_serial)},
                  color =  ${connection.escape(data.color)},
                  purchase_date = ${connection.escape(data.purchase_date)}, 
                  purchase_location = ${connection.escape(data.purchase_location)}, 
                  date_warrant_start =  ${connection.escape(data.date_warrant_start)},
                  date_warrant_end =  ${connection.escape(data.date_warrant_end)},
                  warrant_type =  ${connection.escape(data.warrant_type)},
                  location =  ${connection.escape(data.location)},
                  is_active = ${connection.escape(data.is_active)},
                  file_name = ${connection.escape(data.file_name)},
                  customer_table_uuid = ${connection.escape(data.customer_table_uuid)},
                  update_date = now(),
                  update_by = ${connection.escape(data.update_by)}
                 WHERE device_table_uuid = ${connection.escape(data.device_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteDeviceById = function deleteDeviceById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
    DELETE FROM ${db["base"]}.tb_device WHERE device_table_uuid = ${connection.escape(data.device_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

module.exports = Task