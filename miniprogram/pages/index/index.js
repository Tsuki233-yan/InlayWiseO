const { mockProducts } = require('../products/mockProducts');
const db = wx.cloud.database();

Page({
  data: {
    popularProducts: [],
    showModal: false,
    modalTitle: '',
    modalContent: '',
    cultureData: {
      history: {
        title: '溯源 · 千年织梦',
        content: '秀山土家织锦，土家语称“西兰卡普”，意为“花铺盖”。其历史可追溯至秦汉时期，明清时期达到鼎盛。在漫长的岁月里，它不仅是土家族人的日常生活用品，更是承载着民族记忆、图腾崇拜与审美追求的文化瑰宝，被誉为中国五大名锦之一。'
      },
      craft: {
        title: '匠心 · 指尖造物',
        content: '土家织锦采用独特的“通经断纬、反面挑花”技艺。织造者不需底稿，全凭心中丘壑。在木质织机前，通过数经、挑经、穿纬、击筘等复杂工序，将五彩丝线化作繁复精美的图案。这种“反面挑花”的技艺，使得织物正反两面图案相同，色泽对比强烈，极具艺术冲击力。'
      },
      tools: {
        title: '灵器 · 木石交响',
        content: '核心工具为土家传统的斜木织机。这种织机由大梁、马头、踏脚板、梭子、筘（kòu）等数十个木质构件组成，结构古朴而科学。至今，秀山的匠人们仍沿用这种流传千年的手工织造设备，它被学术界称为研究古代丝织技艺的“活化石”，见证了手工艺术的原始生命力。'
      },
      literature: {
        title: '辞章 · 文心锦绣',
        content: '西兰卡普常出现在土家族的歌谣与诗词中。如著名的土家情歌《西兰卡普》，歌咏了土家姑娘织造织锦时的灵动与对美好生活的向往。文学作品中常将其比作“铺在床上的彩虹”，它不仅是实物，更是文学意象中关于民族根脉与爱情守望的象征。'
      }
    }
  },

  onLoad() {
    this.fetchPopularProducts();
  },

  /**
   * 获取热门文创产品
   */
  fetchPopularProducts() {
    try {
      db.collection('products').limit(4).get({
        success: (res) => {
          let combinedData = [...mockProducts];
          if (res.data && res.data.length > 0) {
            // 规范化云端数据的 ID
            const normalizedCloudData = res.data.map(item => ({
              ...item,
              id: item._id || item.id
            }));
            const cloudIds = normalizedCloudData.map(item => item.id);
            const filteredMock = mockProducts.filter(m => !cloudIds.includes(m.id));
            combinedData = [...normalizedCloudData, ...filteredMock];
          }
          this.setData({
            popularProducts: combinedData.slice(0, 4)
          });
        },
        fail: (err) => {
          console.error("首页拉取云端数据失败：", err);
          this.setData({
            popularProducts: mockProducts.slice(0, 4)
          });
        }
      });
    } catch (e) {
      this.setData({
        popularProducts: mockProducts.slice(0, 4)
      });
    }
  },

  /**
   * 显示文化详情弹窗
   */
  showCultureDetail(e) {
    const type = e.currentTarget.dataset.type;
    const detail = this.data.cultureData[type];
    if (detail) {
      this.setData({
        showModal: true,
        modalTitle: detail.title,
        modalContent: detail.content
      });
    }
  },

  /**
   * 关闭弹窗
   */
  closeModal() {
    this.setData({
      showModal: false
    });
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 0
      })
    }
  },
  toPatterns() {
    wx.switchTab({
      url: '/pages/patterns/patterns'
    });
  },
  toProducts() {
    wx.switchTab({
      url: '/pages/products/products'
    });
  },
  toAbout() {
    wx.switchTab({
      url: '/pages/about/about'
    });
  }
});