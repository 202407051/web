var express = require('express');
var router = express.Router();

/* 교수관리 페이지 */
router.get('/pro', function(req, res, next) {
  res.render('index', { title: '교수관리', pageName:'professors.ejs' });
});
/* 교수관리 페이지 */
router.get('/stu', function(req, res, next) {
  res.render('index', { title: '학생관리', pageName:'students.ejs' });
});
/* 교수관리 페이지 */
router.get('/cou', function(req, res, next) {
  res.render('index', { title: '강좌관리', pageName:'courses.ejs' });
});

module.exports = router;
