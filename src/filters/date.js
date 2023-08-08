const moment = require('moment')
module.exports = (date) => {
    // console.log("received ==>", date)
    return moment(date).format('ll')
}