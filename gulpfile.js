var gulp = require("gulp");
var sass = require("gulp-sass")(require("sass"));

function buildSass() {
  return gulp
    .src("style/style.scss")
    .pipe(sass({ outputStyle: "expanded" }).on("error", sass.logError))
    .pipe(gulp.dest("build/css/"));
}

function watchFiles() {
  gulp.watch("style/*.scss", buildSass);
}

exports.sass = buildSass;
exports.watch = watchFiles;
exports.default = gulp.parallel(buildSass, watchFiles);
