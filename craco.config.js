const path = require('path');
const webpack = require('webpack');
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');

const PORT = process.env.PORT || 3005; 

module.exports = {
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      webpackConfig.resolve.alias['@src'] = path.resolve(__dirname, `src`);
      webpackConfig.resolve.alias['@public'] = path.resolve(__dirname, `public`);
    

   webpackConfig.resolve = {
  ...webpackConfig.resolve,
  alias: {
    ...webpackConfig.resolve.alias,
    '@src': path.resolve(__dirname, 'src'),
    '@public': path.resolve(__dirname, 'public'),
    'node:buffer': 'buffer',
    'node:fs': false,
    'node:http': 'stream-http',
    'node:https': 'https-browserify',
    'node:net': 'net-browserify',
    'node:path': 'path-browserify',
    'node:stream': 'stream-browserify',
    'node:util': 'util',
    'node:os': 'os-browserify/browser',
    'node:crypto': 'crypto-browserify',
    'node:zlib': 'browserify-zlib',
    'node:vm': 'vm-browserify',
    'node:url': 'url', // ← importante para el nuevo error
  },
  fallback: {
    https: require.resolve('https-browserify'),
    http: require.resolve('stream-http'),
    stream: require.resolve('stream-browserify'),
    crypto: require.resolve('crypto-browserify'),
    tls: require.resolve('tls-browserify'),
    net: require.resolve('net-browserify'),
    zlib: require.resolve('browserify-zlib'),
    path: require.resolve('path-browserify'),
    vm: require.resolve('vm-browserify'),
    os: require.resolve('os-browserify/browser'),
    buffer: require.resolve('buffer/'),
    util: require.resolve('util/'),
    url: require.resolve('url/'), // ← nuevo
    fs: false,
    child_process: false,
    http2: false,
    worker_threads: false,
    async_hooks: false,
  }
};

 webpackConfig.plugins.push(
  new NodePolyfillPlugin(),
  new webpack.ProvidePlugin({
    Buffer: ['buffer', 'Buffer'],
    process: require.resolve('process/browser.js'),
  }),
     new webpack.IgnorePlugin({
    resourceRegExp: /^node:(net|url|util|zlib|fs|http|https|stream|buffer|path|crypto|vm|os|child_process|http2|worker_threads|async_hooks)$|^googleapis$/,
  })
);
 
      
      webpackConfig.entry = {
        main: path.resolve(__dirname, 'src/index.jsx'),
      };

      webpackConfig.output.publicPath = '/';

      webpackConfig.module.rules = webpackConfig.module.rules.filter(
        rule => !rule.use || !rule.use.some(
          use => use.loader && use.loader.includes('source-map-loader')
        )
      );

      webpackConfig.ignoreWarnings = [
        /Failed to parse source map/,
        /source-map-loader/,
        /ENOENT: no such file or directory/,
      ];

      return webpackConfig;
    },
  },
  devServer: {
    port: PORT,
    hot: true,
    proxy: {
      '/couchdb': {
        target: 'http://127.0.0.1:5984',
        pathRewrite: { '^/couchdb': '' },
        changeOrigin: true,
        secure: false
      }
    }
  },
  cache: {
    type: 'filesystem',
  },
  style: {
    modules: {
      localIdentName: '[local]_[hash:base64:5]',
    },
  },
};


