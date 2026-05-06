Page({
  data: {
    products: ['阳雀纹挂件', '四十八勾纹挂件', '蝴蝶纹挂件', '二十四勾纹挂件', '岩墙花挂件'],
    productIndex: -1,
    identity: ''
  },

  onLoad: function(options) {
    if (options.name) {
      const productName = decodeURIComponent(options.name);
      let index = this.data.products.indexOf(productName);
      
      // 如果传过来的商品不在默认列表里，则加入列表
      if (index === -1) {
        const newProducts = [...this.data.products, productName];
        this.setData({
          products: newProducts,
          productIndex: newProducts.length - 1
        });
      } else {
        this.setData({
          productIndex: index
        });
      }
    }
  },

  // 产品选择
  bindProductChange: function(e) {
    this.setData({
      productIndex: e.detail.value
    })
  },

  // 身份选择
  bindIdentityChange: function(e) {
    this.setData({
      identity: e.detail.value
    })
  },

  // 表单提交
  submitForm: function(e) {
    const formData = e.detail.value;
    const { productIndex, products } = this.data;

    // 1. 必填验证
    if (productIndex === -1) {
      wx.showToast({ title: '请选择产品款式', icon: 'none' });
      return;
    }
    if (!formData.quantity) {
      wx.showToast({ title: '请输入购买数量', icon: 'none' });
      return;
    }
    if (!formData.receiverName) {
      wx.showToast({ title: '请输入收件人姓名', icon: 'none' });
      return;
    }
    if (!formData.phone || formData.phone.length !== 11) {
      wx.showToast({ title: '请输入11位电话', icon: 'none' });
      return;
    }
    if (!formData.address) {
      wx.showToast({ title: '请输入送货地址', icon: 'none' });
      return;
    }
    if (!formData.deliveryTime) {
      wx.showToast({ title: '请输入期望送达时间', icon: 'none' });
      return;
    }
    if (!formData.identity) {
      wx.showToast({ title: '请选择身份', icon: 'none' });
      return;
    }
    if (!formData.idNumber) {
      wx.showToast({ title: '请输入学号/工号', icon: 'none' });
      return;
    }

    // 组合数据用于提交
    const finalData = {
      ...formData,
      productName: products[productIndex],
      createTime: new Date() // 添加下单时间
    };

    console.log('准备提交的订单数据：', finalData);

    // 2. 真实提交到云数据库
    wx.showLoading({ title: '提交中...' });
    
    const db = wx.cloud.database();
    // 注意：这里的 'orders' 必须和你云开发后台创建的集合名称完全一致
    db.collection('orders').add({
      data: finalData,
      success: res => {
        wx.hideLoading();
        wx.showModal({
          title: '提交成功',
          content: '您的订单信息已收到，我们将尽快为您安排。',
          showCancel: false,
          success() {
            wx.navigateBack(); // 返回上一页
          }
        });
        console.log('[数据库] [新增记录] 成功，记录 _id: ', res._id);
      },
      fail: err => {
        wx.hideLoading();
        wx.showToast({
          icon: 'none',
          title: '提交失败，请检查网络'
        });
        console.error('[数据库] [新增记录] 失败：', err);
      }
    });
  }
})