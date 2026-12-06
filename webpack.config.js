const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
  mode: process.env.NODE_ENV || "development",

  entry: "./src/index.js",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    clean: true
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html"
    }),

    // ⭐ Copy public folder to dist
    new CopyWebpackPlugin({
      patterns: [
        { from: "public", to: "public" }
      ]
    })
  ],

  devServer: {
    static: path.join(__dirname, "dist"),
    port: 3000,
    hot: true,
    historyApiFallback: true,
    proxy: {
      "/api": "http://localhost:5000"
    }
  },

  performance: { hints: false },

  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: { presets: ["@babel/preset-env", "@babel/preset-react"] }
        }
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader", "postcss-loader"]
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg|webp)$/i,
        type: "asset/resource",
        generator: {
          filename: "images/[name][hash][ext]"
        }
      }
    ]
  },

  resolve: { extensions: [".js", ".jsx"] }
};
