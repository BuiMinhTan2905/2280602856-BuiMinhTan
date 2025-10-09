var express = require('express');
var router = express.Router();
const Response = require('../utils/Response'); // Import hàm Response

/* GET home page (API test) */
router.get('/', function (req, res, next) {
  return Response(res, 200, true, "Server hoạt động bình thường", {
    service: "NNPTUD-S5 API",
    status: "Running",
    time: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })
  });
});

module.exports = router;
