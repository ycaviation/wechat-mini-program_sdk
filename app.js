const bluetooth = requirePlugin("hello-plugin")
const util = require("./utils/util");
const globalData_ = requirePlugin("hello-plugin")
// app.js
App({

  /**
   * 全局变量声明
   */
  globalData: {
    userInfo: null,
    /** 用户信息 */
    isConnectedBluetooth: false,
    /** 是否连接蓝牙 */
    BDevName: "",
    devcieInfo: null,
    supportOTA: false, // 是否开启杰理OTA
    isJlAutned: false, // 判断是否已认证
  },

  onLaunch() {
    bluetooth.onBLEConnectionStateChange((res) => {
      console.log("监听到蓝牙状态发生改变：", res);
      if (!res.connected) {
        setTimeout(() => {
          wx.showToast({
            title: '蓝牙断开',
            icon: 'fail',
            duration: 1500,
            success: () => {
              setTimeout(() => {
                this.globalData.isConnectedBluetooth = false;
                this.globalData.isJlAutned = false;
                this.globalData.BDevName = "";
                globalData_.resetConnectGloablData();
                wx.reLaunch({
                  url: '/pages/index/index',
                });
              }, 2000); // 设置定时器，2秒后执行跳转
            }
          });
        }, 1000)

      }
    });


    // 后台登录，刷新token
    wx.login({
      success: (res) => {
        console.log("login:", JSON.stringify(res));
        console.log(res.code);

        if (res.code) {
          util.wxLogin(res.code, (res) => {
            // 登录成功会返回用户信息，包含token
            console.log("wxLogin:", JSON.stringify(res.data));
            if (typeof res.data === 'object') {
              const responseData = res.data;
              console.log("login", responseData.data) //res.data中有openid
              // 缓存用户信息
              this.globalData.userInfo = responseData.data
              wx.setStorageSync('user', responseData.data)
            }
            // 获取到数据 进行
            // wx.showToast({
            //   title: "登录成功",
            //   icon: 'none',
            //   duration: 2000
            // })

          })
        }

      }
    })

  },

})