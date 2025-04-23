// index.js
// import { BTManager } from "../../lib/bluetoothManager"
const {
  handleToast,
  handleAlert,
} = require("../../utils/alertUtil"); /**提示框工具类*/

var JlModel;
const appControlAPI = requirePlugin("hello-plugin")
const app = getApp() // 获取应用实例
Page({
  data: {
    blebuttonText: "off.png",/* 首页右上角连接状态图标 */
    isConnectedBluetooth: false, /* 是否连接蓝牙设备 */
    flag: false,
  },
  /** 
   * 生命周期回调—监听页面加载
   * 页面加载时触发。一个页面只会调用一次，可以在 onLoad 的参数中获取打开当前页面路径中的参数。
   */
  onLoad() {
    var that = this;

    if (app.globalData.isConnectedBluetooth == true) {
      handleToast("蓝牙已连接", "warning", 3.5)
      const isJL = appControlAPI.isJieLi()
      console.log("当前是否为杰理设备：",isJL);
      that.setData({
        blebuttonText: "connect.png",
        isConnectedBluetooth: app.globalData.isConnectedBluetooth,
        flag: isJL && app.globalData.supportOTA,
      })
      // 判断是否为杰理设备并开启认证初始化
      if(this.data.flag){
        require('../../lib/index',(mod)=>{
          JlModel = mod
          // 设备已连接，开始认证
          if(app.globalData.isConnectedBluetooth){
            JlModel && JlModel.startJLAuth()
          }
        }, ({ errMsg, mod }) => {
          console.error(`path: ${mod}, ${errMsg}`)
        })
      }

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
      // url: '/pages/cmdView/scan/scan'   // 带表盘功能
      url: '/pages/bleList/bleList'  // 不带表盘
    })
  },

})