// -------------------- Import thư viện --------------------
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose');

// -------------------- Kết nối MongoDB --------------------
mongoose.connect('mongodb://127.0.0.1:27017/NNPTUD-S5')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

// Log chi tiết trạng thái kết nối
mongoose.connection.on('connected', () => {
  console.log('✅ Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.log('❌ Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️  Mongoose disconnected');
});

// -------------------- Import router --------------------
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var rolesRouter = require('./routes/roles');
var authRouter = require('./routes/auth');

// ✅ Thêm router product và category (đúng chuẩn số nhiều)
var productsRouter = require('./routes/product');
var categoriesRouter = require('./routes/category');

// -------------------- Khởi tạo ứng dụng Express --------------------
var app = express();

// -------------------- Cấu hình view engine --------------------
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// -------------------- Middleware --------------------
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// -------------------- Định tuyến --------------------
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/roles', rolesRouter);
app.use('/auth', authRouter);

// ✅ Gắn router product và category mới
app.use('/products', productsRouter);
app.use('/categories', categoriesRouter);

// -------------------- Xử lý lỗi 404 --------------------
app.use(function(req, res, next) {
  next(createError(404));
});

// -------------------- Bộ xử lý lỗi chung --------------------
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // Trả JSON thay vì render trang lỗi
  res.status(err.status || 500);
  res.json({ 
    status: err.status || 500, 
    message: err.message || 'Internal Server Error' 
  });
});

// -------------------- Xuất module --------------------
module.exports = app;

// -------------------- Log khởi động --------------------
console.log('🚀 Express app khởi động thành công! Mở http://localhost:3000 để kiểm tra.');
