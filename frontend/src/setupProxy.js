const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/rpc',
    createProxyMiddleware({
      target: 'http://localhost:8545',
      changeOrigin: true,
      pathRewrite: {
        '^/rpc': '',
      },
      ws: true,
    })
  );
  app.use(
    '/ws',
    createProxyMiddleware({
      target: 'ws://localhost:8554',
      changeOrigin: true,
      ws: true,
      pathRewrite: {
        '^/ws': '',
      },
    })
  );
};
