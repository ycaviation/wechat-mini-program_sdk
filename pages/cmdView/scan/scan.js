const {
  // 表盘API
  BluetoothEventCallback,
  BluetoothManager,
  logi,
} = requirePlugin("hello-plugin")

const app = getApp()
var sBluetoothManager;
var sBluetoothEventCallback;

Page({
  /**
   * 页面的初始数据
   */
  data: {
    hiddenmodalput: true,
    triggered: true,
    connectedDevice: null,
    deviceList: [
      // { id: 0, name: "device 1", status: 0 },
      // { id: 1, name: "device 2", status: 0 },
      // { id: 2, name: "device 3", status: 1 }
    ],
    isConnectedBluetooth: false,
    nameText: "",
    BDevName: "",
  },
  _freshing: false,
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    this.setData({
      BDevName: app.globalData.BDevName,
      isConnectedBluetooth: app.globalData.isConnectedBluetooth,
    })
    if (!app.globalData.isConnectedBluetooth) {
      sBluetoothManager = app.globalData.bluetoothManager;
      // 初始化回调
      sBluetoothEventCallback = new BluetoothEventCallback();
      sBluetoothEventCallback.onFoundDev = this._onFoundDevs
      sBluetoothEventCallback.onDevStatusSuccess = this._onDevConnectSuccess
      sBluetoothEventCallback.onDevStatusDisconnect = this._onDevDisconnect
      sBluetoothEventCallback.onDevStatusFailed = this._onDevConnectFailed
      // 添加回调事件
      sBluetoothManager.addBluetoothEventCallback(sBluetoothEventCallback)
      this._scanDevice()
    }
  },
  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 0
      })
    }
  },
  // 移除回调
  onUnload() {
    sBluetoothManager.removeBluetoothEventCallback(sBluetoothEventCallback)
  },
  // 断开连接
  closeBLEConnection() {
    sBluetoothManager.disconnectDevice()
    this.setData({
      isConnectedBluetooth: false
    })
    app.globalData.isConnectedBluetooth = false
    this.onLoad()
  },
  // 过滤
  onFilterContent(e) {
    // console.log(e)
    this.setData({
      hiddenmodalput: !this.data.hiddenmodalput
    })
  },

  // 杰理连接设备
  onSelectedDevice(e) {
    console.log(e.target.dataset.index)
    sBluetoothManager.stopScan()

    let device = e.currentTarget.dataset.item;
    let connectedDevice = sBluetoothManager.getConnectedDevice();
    if (connectedDevice != null) {
      if (device.deviceId !== connectedDevice.deviceId) {
        wx.showToast({
          title: '请先断开已连接的设备',
          icon: 'none'
        })
        return;
      } else {
        wx.showModal({
          title: '提示',
          content: '是否要断开该设备',
          success(res) {
            if (res.confirm) {
              sBluetoothManager.disconnectDevice()
            } else if (res.cancel) {
              console.log('用户点击取消')
            }
          }
        })
      }
    } else {
      if (sBluetoothManager.connectDevice(device, false)) {
        wx.showLoading({
          title: '连接中',
        })

      } else {
        wx.showModal({
          title: '提示',
          content: "请不要频繁断开连接设备",
          showCancel: true
        });
      }
    }
  },

  onRefresh() {

    if (this._freshing) return
    this._freshing = true

    console.log("搜索设备...")
    this._scanDevice()

    setTimeout(() => {
      this.setData({
        triggered: false,
      })
      this._freshing = false
    }, 500)

  },

  //取消按钮
  onCancel() {
    this.setData({
      hiddenmodalput: true,
      modalContent: ""
    });
  },
  //确认
  onConfirm() {
    this.setData({
      hiddenmodalput: true,
      modalContent: ""
    })
  },
  onInput(e) {
    this.setData({
      nameText: e.detail.value
    })
    this._scanDevice()
  },
  // 搜索设备
  _scanDevice() {
    //Android平台检测是否有开启位置权限，
    let info = wx.getSystemInfoSync()
    console.error(info)
    //检测是否有位置权限
    if (info.platform == "android" && !info.locationAuthorized) {
      wx.showToast({
        title: '请授予微信位置权限(GPS)',
        icon: 'none'
      })
      return
    }
    //检测是否打开gps位置开关
    if (info.platform == "android" && !info.locationEnabled) {
      wx.showToast({
        title: '请打开位置信息(GPS)',
        icon: 'none'
      })
      return
    }
    sBluetoothManager.startScan();
  },
  _onFoundDevs(devices) {
    devices.sort((a, b) => b.RSSI - a.RSSI);
    logi("_onFoundDevs:" + JSON.stringify(devices))

    let devicesTemp = new Array(devices.length + 1);
    let isContainConnected = false
    let isConnected = sBluetoothManager.isConnected()
    if (isConnected) {
      // 获取已连接的设备
      let connectedDevice = sBluetoothManager.getConnectedDevice() ? sBluetoothManager.getConnectedDevice() : []
      devicesTemp[0] = connectedDevice
      for (let index = 0; index < devices.length; index++) {
        devicesTemp[index + 1] = devices[index]
        if (connectedDevice.deviceId == devices[index].deviceId) {
          isContainConnected = true
        }
      }
    }

    var devicesShow = new Array();
    // const pattern=/^[A-Za-z0-9]+\s[A-Za-z0-9]+$/
    if (!isContainConnected && isConnected) {
      if (this.data.nameText.length > 0) {
        for (let i = 0; i < devicesTemp.length; i++) {
          let tmp = devicesTemp[i]
          let upName = tmp.name.toUpperCase()
          // if (!pattern.test(upName)) {
          //   continue
          // }
          logi("device:" + JSON.stringify(tmp))
          let upNameText = this.data.nameText.toUpperCase()
          if (upName.indexOf(upNameText) >= 0) {
            devicesShow.push(tmp)
          }
        }
        this.setData({
          deviceList: devicesShow
        })
      } else {
        this.setData({
          deviceList: devicesTemp
        })
      }
    } else {
      if (this.data.nameText.length > 0) {
        for (let i = 0; i < devices.length; i++) {
          let tmp = devices[i]
          let upName = tmp.name.toUpperCase()
          let upNameText = this.data.nameText.toUpperCase()
          if (upName.indexOf(upNameText) >= 0) {
            devicesShow.push(tmp)
          }
        }
        this.setData({
          deviceList: devicesShow
        })
      } else {
        this.setData({
          deviceList: devices
        })
      }
    }
  },
  _onDevDisconnect(result) {
    this.setData({
      connectedDevice: null
    })
  },
  _onDevConnectFailed(result) {
    this.setData({
      connectedDevice: null
    })
    wx.hideLoading({
      success: () => {
        wx.showToast({
          title: '连接失败',
          icon: 'none'
        })
      },
    })
  },
  _onDevConnectSuccess(device) {
    this.setData({
      connectedDevice: device
    })
    wx.hideLoading({
      success: () => {
        wx.showToast({
          title: '连接成功',
          icon: 'none'
        })
      },
    })
    app.globalData.deviceId = device.deviceId
    app.globalData.BDevName = device.name
    app.globalData.isConnectedBluetooth = true;
    this.setData({
      BDevName: device.name,
      isConnectedBluetooth: true
    })
    wx.reLaunch({
      url: '/pages/index/index'
    })
  },

})