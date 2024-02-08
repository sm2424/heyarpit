// const readingTime = require('eleventy-plugin-reading-time');
const date = require('./src/filters/date');
const embedYouTube = require("eleventy-plugin-youtube-embed");

module.exports = function (eleventyConfig) {

    const markdownIt = new require('markdown-it')({
        typographer: true,
        linkify: true,
      });

    eleventyConfig.setLibrary('md', markdownIt);
  
    eleventyConfig.addPassthroughCopy("./src/assets/bootstrap");
    eleventyConfig.addPassthroughCopy("./src/assets/css");
    eleventyConfig.addPassthroughCopy("./src/assets/font-awesome");
    eleventyConfig.addPassthroughCopy("./src/assets/img");
    eleventyConfig.addPassthroughCopy("./src/assets/js");
    eleventyConfig.addPassthroughCopy("./src/assets/pcss");
    eleventyConfig.addPassthroughCopy("./src/assets/php");
    eleventyConfig.addPassthroughCopy("./src/robots.txt");

    eleventyConfig.addAsyncFilter("debug", (data) => {
        console.log(data)
        return data
      });
    
    // eleventyConfig.addPlugin(readingTime);
    eleventyConfig.addFilter("formatedDate", date);
    eleventyConfig.addPlugin(embedYouTube);

    return {
        dir: {
            input: "src",
            output: "public",
        },
    };
};