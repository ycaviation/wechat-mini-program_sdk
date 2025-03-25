
// import { BluetoothManager,init } from "./lib/bluetoothManager";
const bluetooth = requirePlugin("hello-plugin")
const util = require("./utils/util");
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
    /** 蓝牙设备信息 */
    bluetoothManager: null,
  },

  onLaunch() {
    // 初始化
    bluetooth.init((res)=>{
      this.globalData.bluetoothManager = res
    })
    bluetooth.onBLEConnectionStateChange((res)=>{
      console.log("监听到蓝牙状态发生改变：",res);
    })

    // 后台登录，刷新token
    wx.login({
      success:(res)=>{
        console.log("login:",JSON.stringify(res));
        console.log(res.code);
        
        if(res.code){
          util.wxLogin(res.code, (res) => {
            // 登录成功会返回用户信息，包含token
            console.log("wxLogin:",JSON.stringify(res.data));
            if (typeof res.data === 'object') {
              const responseData = res.data ;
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
