// 12306 去开屏（基于 kokoryh/Script js/12306.js 修改）
// 原版对开屏位 0007 返回假素材+skipTime:1，App 仍停在品牌页等点跳过；
// 改为与其它广告位一致返回「无广告」，让 App 直接进首页。
!function () {
  let a = JSON.parse($request.body);
  let e = "G0054" === a.placementNo
    ? '{"code":"00","materialsList":[{}]}'
    : '{"code":"00","message":"无广告返回"}';
  "undefined" != typeof $task ? $done({ body: e }) : $done({ response: { body: e } });
}();
