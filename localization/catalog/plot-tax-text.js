// プロット・グループごとの消費税の固定文。[key, ja_JP, en_US, en_GB, ko_KR, zh_CN, zh_TW]
export default [
  [
    "plot.tax.prefix.plot",
    "[プロット]",
    "[Plot]",
    "[Plot]",
    "[플롯]",
    "[地块]",
    "[地塊]"
  ],
  [
    "plot.tax.prefix.group",
    "[プロットグループ]",
    "[Plot group]",
    "[Plot group]",
    "[플롯 그룹]",
    "[地块组]",
    "[地塊組]"
  ],
  [
    "plot.tax.where.chunk",
    "チャンク (%1$s, %2$s)",
    "Chunk (%1$s, %2$s)",
    "Chunk (%1$s, %2$s)",
    "청크 (%1$s, %2$s)",
    "区块 (%1$s, %2$s)",
    "區塊 (%1$s, %2$s)"
  ],
  [
    "plot.tax.where.group",
    "グループ「%1$s」",
    "group \"%1$s\"",
    "group \"%1$s\"",
    "그룹 \"%1$s\"",
    "组“%1$s”",
    "組「%1$s」"
  ],
  [
    "plot.tax.set",
    "%1$s の消費税を %2$s%% にしました。この場所の樽ショップでは、国の税率 (%3$s%%) の代わりにこの税率を使います。",
    "Set the consumption tax of %1$s to %2$s%%. Barrel shops here use this rate instead of the national rate (%3$s%%).",
    "Set the consumption tax of %1$s to %2$s%%. Barrel shops here use this rate instead of the national rate (%3$s%%).",
    "%1$s의 소비세를 %2$s%%로 설정했습니다. 이곳의 통 상점은 국가 세율(%3$s%%) 대신 이 세율을 사용합니다.",
    "已将%1$s的消费税设为 %2$s%%。此处的木桶商店将使用此税率，而不是国家税率（%3$s%%）。",
    "已將%1$s的消費稅設為 %2$s%%。此處的木桶商店將使用此稅率，而不是國家稅率（%3$s%%）。"
  ],
  [
    "plot.tax.reset",
    "%1$s の消費税を、国の税率 (%2$s%%) に戻しました。",
    "The consumption tax of %1$s now follows the national rate (%2$s%%) again.",
    "The consumption tax of %1$s now follows the national rate (%2$s%%) again.",
    "%1$s의 소비세를 국가 세율(%2$s%%)로 되돌렸습니다.",
    "已将%1$s的消费税恢复为国家税率（%2$s%%）。",
    "已將%1$s的消費稅恢復為國家稅率（%2$s%%）。"
  ],
  [
    "plot.tax.already_country",
    "%1$s は、もともと国の税率 (%2$s%%) です。",
    "%1$s already follows the national rate (%2$s%%).",
    "%1$s already follows the national rate (%2$s%%).",
    "%1$s은(는) 이미 국가 세율(%2$s%%)을 따르고 있습니다.",
    "%1$s本来就使用国家税率（%2$s%%）。",
    "%1$s本來就使用國家稅率（%2$s%%）。"
  ],
  [
    "plot.tax.invalid",
    "消費税は 0〜100 の数で入れてください (小数は 2 桁まで)。国の税率に戻すときは reset です。例: %1$s",
    "Enter the consumption tax as a number from 0 to 100 (up to 2 decimal places). Use reset to follow the national rate. Example: %1$s",
    "Enter the consumption tax as a number from 0 to 100 (up to 2 decimal places). Use reset to follow the national rate. Example: %1$s",
    "소비세는 0~100 사이의 숫자로 입력하세요(소수점 2자리까지). 국가 세율로 되돌리려면 reset을 사용합니다. 예: %1$s",
    "请输入 0~100 的数字作为消费税（最多 2 位小数）。要恢复国家税率请使用 reset。例：%1$s",
    "請輸入 0~100 的數字作為消費稅（最多 2 位小數）。要恢復國家稅率請使用 reset。例：%1$s"
  ],
  [
    "plot.tax.denied",
    "消費税を決めるには、この土地の国の taxAdmin (税の設定) の権限が要ります。",
    "Setting the consumption tax requires the taxAdmin (tax settings) permission of the country that owns this land.",
    "Setting the consumption tax requires the taxAdmin (tax settings) permission of the country that owns this land.",
    "소비세를 정하려면 이 땅을 소유한 국가의 taxAdmin(세금 설정) 권한이 필요합니다.",
    "设置消费税需要拥有此土地的国家的 taxAdmin（税务设置）权限。",
    "設定消費稅需要擁有此土地的國家的 taxAdmin（稅務設定）權限。"
  ],
  [
    "plot.tax.info.custom",
    "消費税: %1$s%% (この土地だけの税率。国は %2$s%%)",
    "Consumption tax: %1$s%% (rate for this land only; national rate %2$s%%)",
    "Consumption tax: %1$s%% (rate for this land only; national rate %2$s%%)",
    "소비세: %1$s%% (이 땅에만 적용되는 세율. 국가 세율 %2$s%%)",
    "消费税：%1$s%%（仅此土地的税率；国家税率 %2$s%%）",
    "消費稅：%1$s%%（僅此土地的稅率；國家稅率 %2$s%%）"
  ],
  [
    "plot.tax.info.country",
    "消費税: %1$s%% (国の税率のまま)",
    "Consumption tax: %1$s%% (national rate)",
    "Consumption tax: %1$s%% (national rate)",
    "소비세: %1$s%% (국가 세율 그대로)",
    "消费税：%1$s%%（沿用国家税率）",
    "消費稅：%1$s%%（沿用國家稅率）"
  ],
  [
    "plot.tax.help.plot",
    "/plot tax <0〜100|reset> — このプロットの消費税を決める (taxAdmin)",
    "/plot tax <0-100|reset> — set this plot's consumption tax (taxAdmin)",
    "/plot tax <0-100|reset> — set this plot's consumption tax (taxAdmin)",
    "/plot tax <0~100|reset> — 이 플롯의 소비세 설정 (taxAdmin)",
    "/plot tax <0~100|reset> — 设置此地块的消费税（taxAdmin）",
    "/plot tax <0~100|reset> — 設定此地塊的消費稅（taxAdmin）"
  ],
  [
    "plot.tax.help.group",
    "/plotgroup tax <名前> <0〜100|reset> — グループの消費税を決める (taxAdmin)",
    "/plotgroup tax <name> <0-100|reset> — set a group's consumption tax (taxAdmin)",
    "/plotgroup tax <name> <0-100|reset> — set a group's consumption tax (taxAdmin)",
    "/plotgroup tax <이름> <0~100|reset> — 그룹의 소비세 설정 (taxAdmin)",
    "/plotgroup tax <名称> <0~100|reset> — 设置地块组的消费税（taxAdmin）",
    "/plotgroup tax <名稱> <0~100|reset> — 設定地塊組的消費稅（taxAdmin）"
  ]
];
