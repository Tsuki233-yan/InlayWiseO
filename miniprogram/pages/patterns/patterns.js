// pages/patterns/patterns.js
const { mockPatterns } = require('./mockPatterns');

Page({
  data: {
    patternList: [],
    filteredPatterns: [],
    patternTypes: [],
    patternColors: [],
    selectedType: '',
    selectedColor: '',
    showDetail: false,
    selectedPattern: {},
    showTypeFilter: false,
    showColorFilter: false
  },

  onLoad() {
    this.getPatternData();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 1
      })
    }
  },

  getPatternData() {
    wx.showLoading({ title: '加载纹样中...' });
    
    // 尝试从云数据库获取数据
    try {
      const db = wx.cloud.database();
      db.collection('patterns').get({
        success: res => {
          if (res.data && res.data.length > 0) {
            const formatData = res.data.map(item => {
              return {
                _id: item._id,
                image_url: item.image_url || '',
                name: item['纹样名称'] || item.name || '未命名',
                type: item['纹样类型'] || item.type || '非遗纹样',
                colors: item['主色/配色'] || item.colors || '',
                recommend: item['适用产品建议'] || item.recommend || '创意文创'
              }
            });
            this.updatePatternState(formatData);
          } else {
            console.log("数据库为空，使用 Mock 数据");
            this.updatePatternState(mockPatterns);
          }
          wx.hideLoading();
        },
        fail: err => {
          console.log("数据库连接失败或未配置，使用 Mock 数据", err);
          this.updatePatternState(mockPatterns);
          wx.hideLoading();
        }
      });
    } catch (e) {
      console.log("云开发未初始化，使用 Mock 数据");
      this.updatePatternState(mockPatterns);
      wx.hideLoading();
    }
  },

  updatePatternState(data) {
    // 提取不重复的纹样类型
    const types = [...new Set(data.map(item => item.type))];
    
    // 提取所有颜色（处理 "红/白/蓝" 这种格式）
    let allColors = [];
    data.forEach(item => {
      if (item.colors) {
        const splitColors = item.colors.split(/[/,，]/);
        allColors.push(...splitColors);
      }
    });
    const colors = [...new Set(allColors)].filter(c => c.trim());

    this.setData({ 
      patternList: data,
      filteredPatterns: data,
      patternTypes: types,
      patternColors: colors
    });
  },

  // 筛选逻辑
  filterPatterns() {
    const { patternList, selectedType, selectedColor } = this.data;
    let filtered = patternList;

    if (selectedType) {
      filtered = filtered.filter(item => item.type === selectedType);
    }

    if (selectedColor) {
      filtered = filtered.filter(item => item.colors.includes(selectedColor));
    }

    this.setData({ filteredPatterns: filtered });
  },

  // 显示类型筛选弹窗
  showTypeFilter() {
    this.setData({ showTypeFilter: true });
  },

  // 隐藏类型筛选弹窗
  hideTypeFilter() {
    this.setData({ showTypeFilter: false });
  },

  // 显示颜色筛选弹窗
  showColorFilter() {
    this.setData({ showColorFilter: true });
  },

  // 隐藏颜色筛选弹窗
  hideColorFilter() {
    this.setData({ showColorFilter: false });
  },

  // 选择纹样类型
  selectType(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({ 
      selectedType: type,
      showTypeFilter: false 
    });
    this.filterPatterns();
  },

  // 选择主色
  selectColor(e) {
    const color = e.currentTarget.dataset.color;
    this.setData({ 
      selectedColor: color,
      showColorFilter: false 
    });
    this.filterPatterns();
  },

  // 显示纹样详情
  showPatternDetail(e) {
    const pattern = e.currentTarget.dataset.pattern;
    this.setData({ 
      selectedPattern: pattern,
      showDetail: true 
    });
  },

  // 隐藏纹样详情
  hidePatternDetail() {
    this.setData({ showDetail: false });
  },

  // 阻止事件冒泡
  catchTap() {
    // 空函数，用于阻止事件冒泡
  }
});