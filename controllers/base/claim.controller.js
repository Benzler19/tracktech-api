const { ClaimService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getClaimBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ClaimService.getClaimBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getClaimById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ClaimService.getClaimById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertClaim = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClaimService.insertClaim(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateClaimById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClaimService.updateClaimById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteClaimById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ClaimService.deleteClaimById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
