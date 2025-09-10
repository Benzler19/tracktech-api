const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getSiteBy = function getSiteBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb1.site_table_uuid, tb1.site_name, tb1.description, tb1.contract
                FROM ${db["base"]}.tb_site AS tb1
                WHERE true `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getSiteById = function getSiteById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_device
                WHERE site_table_uuid = ${connection.escape(data.site_table_uuid)} 
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertSite = function insertSite(data, connection) {
  return new Promise((resolve, reject) => {
    // let sql = ""
    let site_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_device SET
                  site_table_uuid = ${connection.escape(site_table_uuid)},
                  site_name = ${connection.escape(data.site_name)},
                  description = ${connection.escape(data.description)},
                  contract = ${connection.escape(data.contract)},
                  create_date = now(),
                  create_by =  ${connection.escape(data.create_by)},
                  is_active = ${connection.escape(data.is_active)}
    `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: device_table_uuid }, require: true })
      }
    })
  })
}

Task.updateSiteById = function updateSiteById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE  ${db["base"]}.tb_device SET
                  site_name = ${connection.escape(data.site_name)},
                  description = ${connection.escape(data.description)},
                  contract = ${connection.escape(data.contract)},
                  update_date = now(),
                  update_by = ${connection.escape(data.update_by)}
                 WHERE site_table_uuid = ${connection.escape(data.site_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteSiteById = function deleteSiteById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
    DELETE FROM ${db["base"]}.tb_site WHERE site_table_uuid = ${connection.escape(data.site_table_uuid)}`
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
