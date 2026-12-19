# proxy-modules

简的代理模块库：Shadowrocket / Nextin（星岛梦）通用 `.sgmodule` 模块集中存放，一处更新、处处导入。

## 导入方式

- **Nextin**：设置 → HTTPS 重写 (MitM) → 导入重写规则 → 在 URL 栏粘贴下面的 raw 链接 → 读取 URL → 导入。
- **Shadowrocket**：配置 → 模块 → 新建模块 → 粘贴 raw 链接。

## ⭐ 合集版（推荐，一次导入）

| 模块 | 说明 | raw 链接 |
|---|---|---|
| ⭐ 简用模块合集（一条链接） | 自维护 8 个（微博 v3/酷安/懂车帝/Surge 去开屏/众安/币安图片/抖音商城/拼多多直连）+ 第三方 9 个（12306/智行/百度网盘/知乎/番茄小说/B站增强/RedNote/YouTube Enhance/聚合去广告，源与校验值见 upstream-sources.json，每周监控原作者更新同步；聚合的 B站部分已剔除避免与 B站增强重复处理）。仅 Shadowrocket，Nextin 不要导入。启用后停用/删除对应的单独模块 | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/jian-modules.sgmodule |
| 合集精简版 | 微博 v3 + 酷安 + 懂车帝 v2，仅 6 个解密域名。Surge 大合集在 Nextin 里会拖慢全局并误伤锁证书 App（2026-12-03 实测），已剔除 | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/all-modules-lite.sgmodule |
| 主流版合集（Nextin 日常用这个） | 精简版 + 从大合集定点抽取的主流 App 条目（淘宝/天猫/菜鸟/闲鱼、京东、拼多多、美团/外卖、饿了么、飞猪、携程、滴滴、12306、豆瓣、知乎、米家/小米商城、转转、得物、大麦、CSDN、B站），共 37 个解密域名；微信/支付宝/银行/运营商域名一律不碰 | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/all-modules-plus.sgmodule |
| 全部模块合集（仅 Shadowrocket 用） | 微博 v3 + 酷安 + 懂车帝 v2 + Surge 去开屏（移动修复版）的合并版；代价是只能整组启用/停用，不能按 App 单独开关。**不要在 Nextin 里导入这个** | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/all-modules.sgmodule |

## 单个模块（按 App 单独管理时用）

| 模块 | 说明 | raw 链接 |
|---|---|---|
| 微博去开屏修复版 v3 | 微博开屏三层拦截 + 信息流分段广告过滤；搜索类接口不挂脚本（2026-12-19 修复热搜话题页打不开） | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/weibo-nosplash-v3.sgmodule |
| 酷安净化（墨鱼版脚本） | 酷安开屏/信息流/评论广告净化 | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/coolapk-purify.sgmodule |
| 懂车帝去开屏 v2 | 懂车帝开屏广告拦截 | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/dongchedi-nosplash-v2.sgmodule |
| Surge 去开屏（移动修复版） | 通用去开屏合集，已剔除全部 10086 条目（原版会打死中国移动 App 账户接口） | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/surge-nosplash-mobile-fix.sgmodule |
| 众安银行直连 | ZA Bank 全部域名 + 固定 IP 直连（走代理会打不开/巨慢） | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/za-bank-direct.sgmodule |
| 币安图片直连 | bscdnweb.com 国内 CDN 直连加速（仅图片，主站仍需代理） | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/binance-img-direct.sgmodule |
| 抖音商城直连加速 | 抖音商城图片/CDN 域名直连 | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/douyin-mall-direct.sgmodule |
| 拼多多图片加速 | pddpic.com 直连（含 QUIC 处理） | https://raw.githubusercontent.com/Lingjian66/proxy-modules/main/pinduoduo-img-direct.sgmodule |

## 维护约定

- 模块有更新时直接改本仓库对应文件并推送，客户端重新导入即生效。
- 本仓库只放自维护模块；第三方模块（聚合去广告、YouTube Enhance 等）继续用作者原链接订阅，不搬运。
- 文件内不含任何账号、密码、节点信息。
