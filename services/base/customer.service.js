const { CustomerModel } = require("../../models");

const Task = function (task) {
  this.task = task.task;
};

Task.getCustomerBy = (data, connection) => CustomerModel.getCustomerBy(data, connection);
Task.getCustomerById = (data, connection) => CustomerModel.getCustomerById(data, connection);
Task.insertCustomer = (data, connection) => CustomerModel.insertCustomer(data, connection);
Task.updateCustomerById = (data, connection) => CustomerModel.updateCustomerById(data, connection);
Task.deleteCustomerById = (data, connection) => CustomerModel.deleteCustomerById(data, connection);


module.exports = Task;
