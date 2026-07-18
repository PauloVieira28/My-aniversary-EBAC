const gulp = require('gulp');
const dartSass = require('sass');
const gulpSass = require('gulp-sass')(dartSass);

const scssSource = 'src/scss/style.scss';
const scssWatch = 'src/scss/**/*.scss';
const cssOutput = 'src/css';

function sass() {
  return gulp
    .src(scssSource)
    .pipe(gulpSass().on('error', gulpSass.logError))
    .pipe(gulp.dest(cssOutput));
}

function watch() {
  gulp.watch(scssWatch, sass);
}

exports.sass = sass;
exports.watch = watch;
exports.default = gulp.series(sass, watch);
