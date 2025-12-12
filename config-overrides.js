const webpack = require("webpack");

module.exports = function override(config) {
  // Fix source-map warnings from timeago.js
  config.ignoreWarnings = [
    {
      message: /Failed to parse source map/,
    },
  ];

  // Add fallbacks for Node modules removed in Webpack 5
  config.resolve.fallback = {
    ...config.resolve.fallback,
    buffer: require.resolve("buffer/"),
    stream: require.resolve("stream-browserify"),
    util: require.resolve("util/"),
  };

  // Provide Buffer globally
  config.plugins.push(
    new webpack.ProvidePlugin({
      Buffer: ["buffer", "Buffer"],
    })
  );

  return config;
};
