const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');

const scssFiles = 'styles/**/*.scss';
const cssDest = 'styles/';

const jsFiles = 'scripts/**/*.js';
const jsDest = 'scripts/';

function compileSass() {
    return gulp.src(scssFiles)
        .pipe(sass().on('error', sass.logError))
        .pipe(gulp.dest(cssDest));
}

function compileJs() {
    return gulp.src(jsFiles)
        .pipe(concat('main.js'))
        .pipe(uglify())            
        .pipe(gulp.dest(jsDest));  
}

function watchFiles() {
    gulp.watch(scssFiles, compileSass);
    gulp.watch(jsFiles, compileJs);
}

exports.default = gulp.series(
    gulp.parallel(compileSass, compileJs),
    watchFiles
);
