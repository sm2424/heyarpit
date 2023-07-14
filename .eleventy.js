const embedYouTube = require("eleventy-plugin-youtube-embed");
const pluginEmbedTweet = require("eleventy-plugin-embed-tweet");


module.exports = function (eleventyConfig) {

  
    eleventyConfig.addPassthroughCopy("./src/assets/bootstrap");
    eleventyConfig.addPassthroughCopy("./src/assets/css");
    eleventyConfig.addPassthroughCopy("./src/assets/font-awesome");
    eleventyConfig.addPassthroughCopy("./src/assets/img");
    eleventyConfig.addPassthroughCopy("./src/assets/js");
    eleventyConfig.addPassthroughCopy("./src/assets/pcss");
    eleventyConfig.addPassthroughCopy("./src/assets/php");

    eleventyConfig.addPlugin(embedYouTube);
    eleventyConfig.addPlugin(pluginEmbedTweet);

    return {
        dir: {
            input: "src",
            output: "public",
        },
    };
};