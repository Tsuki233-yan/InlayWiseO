// pages/products/products.js
const { mockProducts } = require('./mockProducts');
// 初始化数据库引用
const db = wx.cloud.database();

Page({
  data: {
    products: [], 
    filteredProducts: [],
    selectedCategory: 'all',
    navScrollLeft: 0,
    showDetail: false,
    selectedProduct: {}
  },

  onLoad() {
    // 页面加载时，调用获取云端数据的方法
    this.fetchProductsFromCloud();
  },

  // 从云数据库获取商品数据
  fetchProductsFromCloud() {
    wx.showLoading({ title: '加载中...' }); 

    try {
      db.collection('products').get({
        success: (res) => {
          // 核心改进：将云端数据与本地 Mock 数据合并
          // 这样既保留了你云端上传的，也补全了本地新增的分类
          let combinedData = [...mockProducts];
          
          if (res.data && res.data.length > 0) {
            // 如果云端有数据，将其加入列表（并根据 ID 去重，优先保留云端）
            const cloudIds = res.data.map(item => item._id || item.id);
            const filteredMock = mockProducts.filter(m => !cloudIds.includes(m.id));
            combinedData = [...res.data, ...filteredMock];
          }

          this.setData({
            products: combinedData,
            filteredProducts: combinedData
          });
          wx.hideLoading(); 
        },
        fail: (err) => {
          console.error("拉取云端数据失败，使用 Mock 数据：", err);
          this.setData({
            products: mockProducts,
            filteredProducts: mockProducts
          });
          wx.hideLoading();
        }
      });
    } catch (e) {
      console.error("云能力未初始化，使用 Mock 数据", e);
      this.setData({
        products: mockProducts,
        filteredProducts: mockProducts
      });
      wx.hideLoading();
    }
  },

  // === 注意：这里删除了之前重复的那个 onLoad ===

  // 导航左滑
  scrollLeftAction() {
    let left = this.data.navScrollLeft - 100;
    this.setData({
      navScrollLeft: left < 0 ? 0 : left
    });
  },

  // 导航右滑
  scrollRightAction() {
    this.setData({
      navScrollLeft: this.data.navScrollLeft + 100
    });
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 2
      })
    }
  },

  // 选择分类
  selectCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ selectedCategory: category });
    this.filterProducts(category);
  },

  // 筛选产品
  filterProducts(category) {
    let filtered = this.data.products;
    if (category !== 'all') {
      filtered = filtered.filter(item => item.category === category);
    }
    this.setData({ filteredProducts: filtered });
  },

  // 跳转到订单预订页面
  goToOrder(e) {
    const productName = e.currentTarget.dataset.name || this.data.selectedProduct.name;
    wx.navigateTo({
      url: `/pages/order/order?name=${encodeURIComponent(productName)}`
    });
  },

  // 显示商品详情
  showProductDetail(e) {
    const product = e.currentTarget.dataset.product;
    this.setData({ 
      selectedProduct: product,
      showDetail: true 
    });
  },

  // 隐藏商品详情
  hideProductDetail() {
    this.setData({ showDetail: false });
  },

  // 预览图片
  previewProductImage(e) {
    const url = e.currentTarget.dataset.src;
    wx.previewImage({
      current: url,
      urls: [url]
    });
  },

  // 阻止冒泡
  catchTap() {}
});