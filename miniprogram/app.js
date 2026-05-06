// app.js
App({
  onLaunch: function () {
    this.globalData = {
      // 这是你专属的云环境 ID
      env: "cloud1-3gme9v18ece07fe8",
    };
    if (!wx.cloud) {
      console.error("请使用 2.2.3 或以上的基础库以使用云能力");
    } else {
      wx.cloud.init({
        env: this.globalData.env,
        traceUser: true,
      });
    }
  },
});