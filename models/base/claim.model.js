const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getClaimBy = function getClaimBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                  SELECT *
                  FROM ${db["base"]}.tb_claim AS tb1
                  WHERE true 
                  ORDER BY tb1.claim_status ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}


Task.getClaimById = function getClaimById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_claim
        WHERE claim_table_uuid = 
        ${connection.escape(data.claim_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertClaim = function insertClaim(data, connection) {
  return new Promise((resolve, reject) => {
    const claim_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_claim SET 
                  claim_table_uuid = ${connection.escape(claim_table_uuid)},
                  claim_name = ${connection.escape(data.claim_name)},
                  claim_id = ${connection.escape(data.claim_id)},
                  claim_status = ${connection.escape(data.claim_status)}, 
                  claim_date = ${connection.escape(data.claim_date)}, 
                  claim_location = ${connection.escape(data.claim_location)}, 
                  claim_process = ${connection.escape(data.claim_process)}, 
                  claim_description = ${connection.escape(data.claim_description)}, 
                  claim_img = ${connection.escape(data.claim_img)},
                  device_table_uuid = ${connection.escape(data.device_table_uuid)},
                  date_recive = ${connection.escape(data.date_recive)},
                  create_date = now(),
                  create_by = ${connection.escape(data.create_by)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: claim_table_uuid }, require: true });
      }
    });
  });
};

Task.updateClaimById = function updateClaimById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_claim SET 
                  claim_name = ${connection.escape(data.claim_name)},
                  claim_id = ${connection.escape(data.claim_id)},
                  claim_status = ${connection.escape(data.claim_status)}, 
                  claim_date = ${connection.escape(data.claim_date)}, 

                  claim_date_approve = ${connection.escape(data.claim_date_approve)}, 
                  claim_date_notapprove = ${connection.escape(data.claim_date_notapprove)}, 
                  claim_date_inprogress = ${connection.escape(data.claim_date_inprogress)}, 
                  claim_date_cancel = ${connection.escape(data.claim_date_cancel)}, 
                  claim_date_complete = ${connection.escape(data.claim_date_complete)}, 

                  claim_location = ${connection.escape(data.claim_location)}, 
                  claim_process = ${connection.escape(data.claim_process)}, 
                  claim_description = ${connection.escape(data.claim_description)}, 
                  claim_img = ${connection.escape(data.claim_img)},
                  device_table_uuid = ${connection.escape(data.device_table_uuid)},
                  date_recive = ${connection.escape(data.date_recive)},
                  update_date = now(),
                  update_by = ${connection.escape(data.update_by)}
      WHERE claim_table_uuid = ${connection.escape(data.claim_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteClaimById = function deleteClaimById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_claim WHERE claim_table_uuid = ${connection.escape(data.claim_table_uuid)}`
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
