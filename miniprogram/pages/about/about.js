// pages/about/about.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 3
      })
    }
  },

  /**
   * 保存抖音图片到相册
   */
  saveDouyinImg() {
    const imgPath = 'https://636c-cloud1-3gme9v18ece07fe8-1408024539.tcb.qcloud.la/images/lxfs/douyin.jpg';
    
    // 检查是否授权保存到相册
    wx.getSetting({
      success: (res) => {
        if (res.authSetting['scope.writePhotosAlbum'] === false) {
          // 已经拒绝过授权，提示引导开启
          wx.showModal({
            title: '提示',
            content: '需要您的相册保存权限，请在设置中开启',
            success: (modalRes) => {
              if (modalRes.confirm) {
                wx.openSetting();
              }
            }
          });
        } else {
          // 未请求过或已授权
          this.doSaveImage(imgPath);
        }
      }
    });
  },

  /**
   * 执行保存操作
   */
  doSaveImage(path) {
    wx.showLoading({
      title: '正在保存...',
    });

    // 获取图片临时路径（对于本地资源也建议获取一次，以确保兼容性）
    wx.getImageInfo({
      src: path,
      success: (res) => {
        wx.saveImageToPhotosAlbum({
          filePath: res.path,
          success: () => {
            wx.hideLoading();
            wx.showToast({
              title: '保存成功',
              icon: 'success'
            });
          },
          fail: (err) => {
            wx.hideLoading();
            console.error('保存失败', err);
            wx.showToast({
              title: '保存失败',
              icon: 'none'
            });
          }
        });
      },
      fail: (err) => {
        wx.hideLoading();
        console.error('获取图片信息失败', err);
        wx.showToast({
          title: '图片加载失败',
          icon: 'none'
        });
      }
    });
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