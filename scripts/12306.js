// 12306 去开屏（基于 kokoryh/ddgksf2013 脚本修改）
// v1 开屏位返回「无广告」后 App 仍停品牌页；v2 回到假素材方案但 skipTime 改 0，
// 并补 code:"00"，试图让开屏倒计时直接结束。
!function () {
  let a = JSON.parse($request.body);
  let e = "0007" === a.placementNo
    ? '{"code":"00","materialsList":[{"billMaterialsId":"255","filePath":"h","creativeType":1}],"advertParam":{"skipTime":0}}'
    : "G0054" === a.placementNo
      ? '{"code":"00","materialsList":[{}]}'
      : '{"code":"00","message":"无广告返回"}';
  "undefined" != typeof $task ? $done({ body: e }) : $done({ response: { body: e } });
}();
