const { CustomerService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getCustomerBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CustomerService.getCustomerBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCustomerById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CustomerService.getCustomerById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateCustomerById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CustomerService.updateCustomerById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertCustomer = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CustomerService.insertCustomer(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteCustomerById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CustomerService.deleteCustomerById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task