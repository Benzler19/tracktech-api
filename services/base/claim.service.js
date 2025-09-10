const { ClaimModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getClaimBy = (data, connection) => ClaimModel.getClaimBy(data, connection);
Task.getClaimById = (data, connection) => ClaimModel.getClaimById(data, connection);
Task.insertClaim = (data, connection) => ClaimModel.insertClaim(data, connection);
Task.updateClaimById = (data, connection) => ClaimModel.updateClaimById(data, connection);
Task.deleteClaimById = (data, connection) => ClaimModel.deleteClaimById(data, connection);


module.exports = Task;
