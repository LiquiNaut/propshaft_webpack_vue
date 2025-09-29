const path = require("path");
const webpack = require("webpack");
const { VueLoaderPlugin } = require("vue-loader");

module.exports = {
  mode: process.env.NODE_ENV === "production" ? "production" : "development",
  devtool: "source-map",
  entry: { application: "./app/javascript/application.js" },
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "app/assets/builds"),
    publicPath: "/assets/",
    sourceMapFilename: "[file].map",
  },
  module: {
    rules: [
      { test: /\.vue$/, loader: "vue-loader" },
      { test: /\.css$/i, use: ["vue-style-loader", "css-loader"] },
    ],
  },
  resolve: {
    extensions: [".js", ".vue"],
    alias: { vue: "vue/dist/vue.esm-bundler.js" },
  },
  plugins: [
    new VueLoaderPlugin(),
    new webpack.optimize.LimitChunkCountPlugin({ maxChunks: 1 }),
  ],
};
