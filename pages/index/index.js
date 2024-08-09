// index.js

const {
  handleToast,
  handleAlert,
} = require("../../utils/alertUtil"); /**提示框工具类*/

const bluetooth = requirePlugin("hello-plugin")
const { printLog } = require("../../utils/util");
const app = getApp() // 获取应用实例
Page({
  data: {
    blebuttonText: "off.png",/* 首页右上角连接状态图标 */
    isConnectedBluetooth: false, /* 是否连接蓝牙设备 */
  },
  /** 
   * 生命周期回调—监听页面加载
   * 页面加载时触发。一个页面只会调用一次，可以在 onLoad 的参数中获取打开当前页面路径中的参数。
   */
  onLoad() {
    
    var that = this;
    // handleToast('进入小程序首页', "err", 6.0)

    // bluetooth.initBluetooth((res) => {
    //   // 逻辑代码
    //   bluetooth.connectDevice('CC47FFA8-9E27-640E-CDE8-EB08B8525734', function(state, response){
      
    //     bluetooth.findDevice(5, 1, (state, res) => {
 
    //     })
  
    //   })
    // });

    // return
 
    if (app.globalData.isConnectedBluetooth == true) {
      handleToast("蓝牙已连接", "warning", 3.5)
      that.setData({
        blebuttonText: "connect.png",
        isConnectedBluetooth: app.globalData.isConnectedBluetooth
      })
    } else {
      // 没有连接蓝牙提示
      handleToast("蓝牙未连接！点击右上角图标即可连接设备", "warning", 3.5)
    }
 

  },
  /** 监听页面下滑事件 */
  onPullDownRefresh: function () {},
  /**
   * 点击蓝牙图标跳转至蓝牙列表界面
   */
  clickConnectBle() {
    wx.reLaunch({
      url: '../bleList/bleList'
    })
  },

})