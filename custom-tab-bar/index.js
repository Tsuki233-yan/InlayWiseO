Component({
  data: {
    selected: 0,
    color: "#999999",
    selectedColor: "#8b262a",
    list: [
      {
        pagePath: "/pages/index/index",
        text: "首页"
      },
      {
        pagePath: "/pages/patterns/patterns",
        text: "纹样库"
      },
      {
        pagePath: "/pages/products/products",
        text: "轻文创"
      },
      {
        pagePath: "/pages/about/about",
        text: "联系我们"
      }
    ]
  },
  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      wx.switchTab({url})
      this.setData({
        selected: data.index
      })
    }
  }
})