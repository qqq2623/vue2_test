const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,

  // 配置代理方式1 : 
  // devServer: {
  //   proxy: 'http://10.1.1.140:81'
  // }

  devServer: {
    proxy: {
      '/api': {
        target: 'http://10.1.1.140:81',
        pathRewrite: { '^/api': '' },
        // ws: true,            // 是否代理 websockets
        // changeOrigin: true   // 是否改变原始主机头为目标URL   
      },
      // '/foo': {
      //   target: '<other_url>'
      // }
    }
  }
  
})
