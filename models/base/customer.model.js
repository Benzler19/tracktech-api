const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task
}

Task.getCustomerBy = function getCustomerBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_customer AS tb1
                WHERE true 
                ORDER BY tb1.customer_name ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getCustomerById = function getCustomerById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
              FROM ${db["base"]}.tb_customer AS tb1
              WHERE tb1.customer_table_uuid = ${connection.escape(data.customer_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    })
  })
}

Task.insertCustomer = function insertCustomer(data, connection) {
  return new Promise((resolve, reject) => {
    const customer_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_customer SET 
                    customer_table_uuid = ${connection.escape(customer_table_uuid)}, 
                    customer_id = ${connection.escape(data.customer_id)},
                    customer_name = ${connection.escape(data.customer_name)}, 
                    address = ${connection.escape(data.address)},   
                    phone_number = ${connection.escape(data.phone_number)},
                    fax_number = ${connection.escape(data.fax_number)},
                    customer_email = ${connection.escape(data.customer_email)},
                    is_active = ${connection.escape(data.is_active)},
                    create_date = now(),
                    create_by = ${connection.escape(data.create_by)}`
        connection.query(sql, function (err, res) {
          if (err) {
            reject({ data: [], require: false, err: err });
          } else {
            resolve({ data: [], require: true });
          }
        });
    });
};

Task.updateCustomerById = function updateCustomerById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_customer SET 
              customer_id = ${connection.escape(data.customer_id)},
              customer_name = ${connection.escape(data.customer_name)},
              address = ${connection.escape(data.address)}, 
              phone_number = ${connection.escape(data.phone_number)}, 
              fax_number = ${connection.escape(data.fax_number)}, 
              customer_email = ${connection.escape(data.customer_email)},
              is_active = ${connection.escape(data.is_active)},
              update_date = now(),
              update_by = ${connection.escape(data.update_by)}
              WHERE customer_table_uuid = ${connection.escape(data.customer_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.deleteCustomerById = function deleteCustomerById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_customer WHERE customer_table_uuid = ${connection.escape(data.customer_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

module.exports = Task;
