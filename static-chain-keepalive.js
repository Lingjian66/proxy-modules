// 静态链保活:每10分钟经日本静态链发一个204小请求,防止链长连接空闲被回收
// 只走链本身,不带任何账号信息;失败静默,下个周期再试
$httpClient.get({
  url: "https://www.gstatic.com/generate_204",
  timeout: 8000,
  node: "日本静态IP-103.5.248.188"
}, function () { $done(); });
