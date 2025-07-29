const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/rpc',
    createProxyMiddleware({
      target: 'http://localhost:8555',
      changeOrigin: true,
      pathRewrite: {
        '^/rpc': '',
      },
      ws: true,
    })
  );
}; 