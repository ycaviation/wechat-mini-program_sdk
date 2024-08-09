// pages/cmdView/appSet/appSet.js
const util = require("../../../utils/util");
const appControlAPI = requirePlugin("hello-plugin")
const alertUtil = require("../../../utils/alertUtil")
const {

  // API的状态码
  succeed,
  failed,
  timeout,
  unavailable,
  dataError,
  crcError,
  noRecord,

  // 控制类型
  realStepDataUpload,
  realHeartRateDataUpload,
  realBloodOxygenUpload,
  realBloodPressureUpload,

  // MARK: - 实时数据上传类型

  realTimeDataTypeStep,
  realTimeDataTypeHeartRate,
  realTimeDataTypeBloodOxygen,
  realTimeDataTypeBloodPressure,
  realTimeDataTypeHrv,
  realTimeDataTypeRespirationRate,
  realTimeDataTypeseSportMode,
  realTimeDataTypeCombinedData,


  receivedRealTimeStep,
  receivedRealTimeHeartRate,
  receivedRealTimeBloodOxygen,
  receivedRealTimeBloodPressure,
  receivedRealTimePPG,
  receivedRealTimeECG,
  receivedRealTimeMonitoringMode,


  // MARK: - 天气类型
  weatherTypeUnknow,
  weatherTypeSunny,
  weatherTypeCloudy,
  weatherTypeWind,
  weatherTypeRain,
  weatherTypeSnow,
  weatherTypeFoggy,

  // MARK: - 血糖校准模式
  bloodGlucoseCalibrationModeBeforeMeal,
  bloodGlucoseCalibrationModeAfterMeal,

  // MARK: - 波形上传控制
  waveUploadStateOff,
  waveUploadStateUploadWithOutSerialnumber,
  waveUploadStateUploadSerialnumber,

  waveUploadDataTypePPG,
  waveUploadDataTypeECG,
  waveUploadDataTypeMultiAxisSensor,
  waveUploadDataTypeAmbientLight,

} = require("../../../utils/constant")

Page({

  /**
   * 页面的初始数据
   */
  data: {
    canvasText: "接收到设备信息："
  },
  onLoad() {
    this.getRealSport()
  },
  // mark:-
  // mark : 寻找手环
  findDevice() {
    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)
    appControlAPI.findDevice(5, 1, (state, res) => {
      if (state == succeed) {
        that.setData({
          canvasText: that.data.canvasText + "\n设置寻找设备：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n设置寻找设备：fail"
        })
      }
      alertUtil.closeToast()
    })
  },
  // mark:-  血压校准
  BloodPressureCalibration() {
    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)
    appControlAPI.deviceBloodPressureCalibration(115, 75, (state, res) => {
      if (state == succeed) {
        that.setData({
          canvasText: that.data.canvasText + "\n血压校准：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n血压校准：fail"
        })
      }
      alertUtil.closeToast()
    })
  },

  // MARK: - 血糖校准
  BloodGlucoseCalibration() {

    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)

    appControlAPI.deviceBloodGlucoseCalibratioin(4, 9, bloodGlucoseCalibrationModeBeforeMeal, (state, res) => {
      if (state == succeed) {
        that.setData({
          canvasText: that.data.canvasText + "\n血糖校准：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n血糖校准：fail"
        })
      }
      alertUtil.closeToast()
    })
  },

  // MARK: - 尿酸校准
  UricAcidCalibration() {

    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)

    appControlAPI.deviceUricAcidCalibratioin(700, (state, res) => {
      if (state == succeed) {
        that.setData({
          canvasText: that.data.canvasText + "\n尿酸校准：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n尿酸校准：fail"
        })
      }
      alertUtil.closeToast()
    })
  },
  // MARK: - 血脂校准
  BloodFatCalibration() {

    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)

    appControlAPI.deviceBloodFatCalibratioin(2,99, (state, res) => {
      if (state == succeed) {
        that.setData({
          canvasText: that.data.canvasText + "\n血脂校准：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n血脂校准：fail"
        })
      }
      alertUtil.closeToast()
    })
  },

  // mark: - 
  // mark: 实时上传健康数据 （血压）
  realTimeBloodPressureUplod(e) {

    var flag = e.currentTarget.dataset.flag
    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)
    util.printLog("发送指令: " + flag, e.currentTarget.dataset)
    appControlAPI.realTimeDataUplod(flag, realTimeDataTypeBloodPressure, (state, res) => {
      // util.printLog("接收成功",res)
      if (state == 0) {
        that.setData({
          canvasText: that.data.canvasText + "\n开启血压实时上传：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n开启血压实时上传：fail"
        })
      }
      alertUtil.closeToast()
    })
  },

  systemOperator(e) {
    util.printLog("111", e.currentTarget.dataset)
    var system = e.currentTarget.dataset.system
    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)
    appControlAPI.deviceSystemOperator(system, (state, res) => {
      util.printLog("111111111", res)
      if (state == 0) {
        that.setData({
          canvasText: that.data.canvasText + "\n设置系统操作：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n系统操作：fail"
        })
      }
      alertUtil.closeToast()
    })
  },
  // mark:-
  // mark: 设置天气
  setWeather() {

    var that = this
    alertUtil.handleToast("命令执行中 ", "loading", 0)
    appControlAPI.sendDeviceWeatherData(19, 20, 22, weatherTypeSunny, (state, res) => {

      if (state == 0) {
        that.setData({
          canvasText: that.data.canvasText + "\n设置天气：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n设置天气：fail"
        })
      }
      alertUtil.closeToast()
    })
  },
  // mark:- 
  // mark: 获取实时步数
  getRealSport() {
    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)
    appControlAPI.receiveRealTimeData(function (realTimeDataType, res) {

      if (realTimeDataType == receivedRealTimeStep) {
        util.printLog(JSON.stringify(res))
        that.setData({
          canvasText: that.data.canvasText + "\n实时步数：" + JSON.stringify(res)
        })
        alertUtil.closeToast()
      }
    })
    util.printLog('========dataTyep ' + realStepDataUpload)
    appControlAPI.realTimeDataUplod(true, realStepDataUpload, (state, res) => {

    })
  },

  // MARK: - PPG上传

  // 开始PPG上传
  uploadPPGDataOn() {

    // 开启
    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)

    appControlAPI.receiveRealTimeData(function (realTimeDataType, res) {

      if (realTimeDataType == receivedRealTimePPG) {
        util.printLog(JSON.stringify(res))
        that.setData({
          canvasText: that.data.canvasText + "\n实时PPG：" + JSON.stringify(res)
        })
        alertUtil.closeToast()
      }
    })

    appControlAPI.waveDataUploadControl(waveUploadStateUploadWithOutSerialnumber, waveUploadDataTypePPG, (state, res) => {

      if (state == 0) {
        that.setData({
          canvasText: that.data.canvasText + "\n开启PPG上传：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n开启PPG上传：fail"
        })
      }
      alertUtil.closeToast()
    })
  },

  // 结束PPG上传
  uploadPPGDataOff() {

    var that = this
    alertUtil.handleToast("命令执行中", "loading", 0)
    appControlAPI.waveDataUploadControl(waveUploadStateOff, waveUploadDataTypePPG, (state, res) => {

      if (state == 0) {
        that.setData({
          canvasText: that.data.canvasText + "\n关闭PPG上传：success"
        })
      } else {
        that.setData({
          canvasText: that.data.canvasText + "\n关闭PPG上传：fail"
        })
      }
      alertUtil.closeToast()
    })

  },

})