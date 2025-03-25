// pages/cmdView/login/login.js

const util = require("../../../utils/util");

Page({

  /**
   * 页面的初始数据
   */
  data: {
    p: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  
  login(){
    wx.login({
      success:(res)=>{
        console.log("login:",JSON.stringify(res));
        console.log(res.code);
        
        if(res.code){
          util.wxLogin(res.code, (res) => {
            console.log("wxLogin:",JSON.stringify(res.data));
            if (typeof res.data === 'object') {
              const responseData = res.data ;
              console.log("login", responseData.data)//res.data中有openid
              wx.setStorageSync('login', responseData.data)
            } 
            
          })
        }
        
      }
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})