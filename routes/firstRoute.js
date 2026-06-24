const express = require('express')
const {createEntry} = require("../controller/firstController")

const router = express.Router()


router.post('/create',createEntry)
// router.get('/fetch',fetchCreation)


module.exports = router