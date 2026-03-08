export const RESOURCE_KEYS = ["supplies", "energy", "population", "order", "hope"];

export const crises = [
  { id: "cold_wave", title: "极寒锋面", text: "地表温度骤降，供暖与电网承压。", effects: { energy: -5, hope: -2 } },
  { id: "dust_storm", title: "尘暴回灌", text: "通风系统堵塞，维修团队超负荷。", effects: { supplies: -4, order: -1 } },
  { id: "raider_signal", title: "掠夺者电讯", text: "外围侦测到不明武装活动。", effects: { order: -3, hope: -1 } },
  { id: "reactor_leak", title: "反应堆渗漏", text: "旧时代模块老化，需紧急封堵。", effects: { energy: -6, population: -1 } },
  { id: "water_short", title: "净水告急", text: "净化滤芯严重磨损。", effects: { supplies: -5, population: -1 } },
  { id: "food_rot", title: "储粮霉变", text: "潮湿区扩散，粮仓损失。", effects: { supplies: -6, hope: -1 } },
  { id: "rumor_panic", title: "谣言扩散", text: "居民间出现“撤离潮”传闻。", effects: { order: -4, hope: -2 } },
  { id: "med_shortage", title: "药品见底", text: "常用药库存不足。", effects: { population: -2, hope: -2 } },
  { id: "sensor_blind", title: "监控盲区", text: "外围传感器批量失效。", effects: { order: -3, energy: -2 } },
  { id: "power_spike", title: "电涌冲击", text: "配电损耗异常提升。", effects: { energy: -7 } },
  { id: "micro_quake", title: "浅层震动", text: "避难层结构受损，维修消耗加大。", effects: { supplies: -3, energy: -3 } },
  { id: "silent_week", title: "死寂周", text: "没有外部冲击，但士气持续走低。", effects: { hope: -4 } }
];

export const actions = [
  { id: "rationing", title: "强制配给", text: "集中配发物资并限制消费。", effects: { supplies: 7, hope: -4, order: 2 }, route: { authority: 2 } },
  { id: "repair_grid", title: "抢修电网", text: "投入工程队恢复能源稳定。", effects: { energy: 8, supplies: -4 }, route: { technology: 2 } },
  { id: "open_clinic", title: "开放诊疗", text: "优先保障伤病者与老人。", effects: { population: 3, supplies: -3, hope: 3 }, route: { humanity: 2 } },
  { id: "risk_salvage", title: "高危搜刮", text: "派出小队进入禁区回收。", effects: { supplies: 9, population: -2, hope: -1 }, route: { gamble: 2 } },
  { id: "curfew", title: "宵禁巡逻", text: "夜间全域宵禁减少冲突。", effects: { order: 6, hope: -3 }, route: { authority: 2 } },
  { id: "drone_scan", title: "无人机勘测", text: "扩展可见区域并回收数据。", effects: { energy: -2, supplies: 3, hope: 1 }, route: { technology: 2 } },
  { id: "shared_kitchen", title: "共炊制度", text: "统一厨房提高效率。", effects: { supplies: 4, order: 1, hope: 2 }, route: { humanity: 2 } },
  { id: "bet_exchange", title: "黑市交换", text: "以未来配额换取当下资源。", effects: { supplies: 6, order: -3, hope: 1 }, route: { gamble: 2 } },
  { id: "discipline_trial", title: "公开审判", text: "严惩偷盗者以立威。", effects: { order: 7, population: -1, hope: -2 }, route: { authority: 3 } },
  { id: "ai_dispatch", title: "AI 调度", text: "由模型接管班次与仓储。", effects: { energy: -1, supplies: 4, order: 2 }, route: { technology: 3 } },
  { id: "mutual_aid", title: "互助小组", text: "建立家庭互援网络。", effects: { hope: 5, order: 1, supplies: -2 }, route: { humanity: 3 } },
  { id: "outside_lottery", title: "外勤抽签", text: "随机选派外勤，缓解不公争议。", effects: { supplies: 5, hope: -2, order: -1 }, route: { gamble: 3 } },
  { id: "seal_sector", title: "封锁区段", text: "舍弃一片居住区换取安全。", effects: { population: -3, order: 5, supplies: 3 }, route: { authority: 2 } },
  { id: "battery_swap", title: "电池换芯", text: "拆解旧仓储更新储能模块。", effects: { energy: 7, supplies: -3, hope: 1 }, route: { technology: 2 } },
  { id: "comfort_ceremony", title: "追思仪式", text: "公开悼念与承诺重建。", effects: { hope: 6, supplies: -1 }, route: { humanity: 2 } },
  { id: "speculative_trade", title: "投机贸易", text: "用能源押注未来补给线。", effects: { supplies: 8, energy: -5, order: -2 }, route: { gamble: 3 } }
];

export const events = [
  { id: "e1", title: "旧仓门开启", text: "找到一批可食用军粮。", effects: { supplies: 5 } },
  { id: "e2", title: "零件短缺", text: "维修延误导致能源浪费。", effects: { energy: -4 } },
  { id: "e3", title: "夜间冲突", text: "配给争执升级。", effects: { order: -4, hope: -1 } },
  { id: "e4", title: "义工涌现", text: "居民自发参与清理。", effects: { order: 2, hope: 3 } },
  { id: "e5", title: "感染扩散", text: "隔离不及时造成伤亡。", effects: { population: -3, supplies: -2 } },
  { id: "e6", title: "应急发电复活", text: "备用机组重新上线。", effects: { energy: 6 } },
  { id: "e7", title: "偷窃案告破", text: "治安短暂恢复。", effects: { order: 3 } },
  { id: "e8", title: "孩子的广播", text: "一段广播鼓舞了多数人。", effects: { hope: 4 } },
  { id: "e9", title: "外墙坍塌", text: "维修挤占储备。", effects: { supplies: -4, energy: -2 } },
  { id: "e10", title: "密封良好", text: "本周污染未渗透。", effects: { population: 1, hope: 1 } },
  { id: "e11", title: "伪造配额", text: "有人篡改仓储记录。", effects: { order: -3, supplies: -2 } },
  { id: "e12", title: "拆解成功", text: "旧设备拆出可用模块。", effects: { supplies: 3, energy: 2 } },
  { id: "e13", title: "误判警报", text: "连续警报引发疲劳。", effects: { hope: -3 } },
  { id: "e14", title: "外部交易", text: "与流动队交换药品。", effects: { population: 2, supplies: -2 } },
  { id: "e15", title: "地热井稳态", text: "地热回路短暂高效。", effects: { energy: 4 } },
  { id: "e16", title: "通信恢复", text: "收到其他据点信号。", effects: { hope: 3, technology: 1 } },
  { id: "e17", title: "配给抗议", text: "大厅出现静坐。", effects: { order: -5, humanity: 1 } },
  { id: "e18", title: "巡逻伏击", text: "外勤遭遇损失。", effects: { population: -2, order: -1 } },
  { id: "e19", title: "微型农仓收成", text: "新一轮作物产出。", effects: { supplies: 4, hope: 2 } },
  { id: "e20", title: "AI 预测命中", text: "提前避开了损失。", effects: { supplies: 2, energy: 2, technology: 1 } },
  { id: "e21", title: "审讯外泄", text: "强硬手段引发恐惧。", effects: { hope: -3, authority: 1 } },
  { id: "e22", title: "冒险者归来", text: "带回稀缺电容。", effects: { energy: 5, gamble: 1 } },
  { id: "e23", title: "集体誓言", text: "居民重申共存协议。", effects: { order: 2, hope: 2, humanity: 1 } },
  { id: "e24", title: "数据黑箱", text: "关键模型参数遗失。", effects: { technology: -1, hope: -2, energy: -1 } }
];

export const projects = [
  { id: "p1", title: "钢制配给闸", text: "配给自动化，减少浪费。", cost: { supplies: 4 }, effects: { supplies: 3, order: 2 }, route: { authority: 1 } },
  { id: "p2", title: "二级电池阵列", text: "建立冗余储能。", cost: { supplies: 3, energy: 1 }, effects: { energy: 4 }, route: { technology: 1 } },
  { id: "p3", title: "公共食堂", text: "统一后勤并改善公平感。", cost: { supplies: 3 }, effects: { hope: 2, order: 1 }, route: { humanity: 1 } },
  { id: "p4", title: "外勤赌约基金", text: "激励高风险回收。", cost: { hope: 1 }, effects: { supplies: 2, gamble: 1 }, route: { gamble: 1 } },
  { id: "p5", title: "铁律手册", text: "强化纪律惩戒。", cost: { hope: 2 }, effects: { order: 4 }, route: { authority: 2 } },
  { id: "p6", title: "故障预测台", text: "提前发现设备故障。", cost: { energy: 2 }, effects: { energy: 3, supplies: 1 }, route: { technology: 2 } },
  { id: "p7", title: "心理干预点", text: "缓解长期压抑。", cost: { supplies: 2 }, effects: { hope: 4 }, route: { humanity: 2 } },
  { id: "p8", title: "匿名交易墙", text: "允许灰色交换，降低正面冲突。", cost: { order: 1 }, effects: { supplies: 3, order: -1 }, route: { gamble: 2 } },
  { id: "p9", title: "边界哨塔", text: "提升外围警戒。", cost: { supplies: 2, energy: 1 }, effects: { order: 3 }, route: { authority: 1 } },
  { id: "p10", title: "微型藻电池", text: "可持续电力试验。", cost: { supplies: 2 }, effects: { energy: 3, hope: 1 }, route: { technology: 1 } },
  { id: "p11", title: "照护轮班制", text: "明确老人和幼童照护职责。", cost: { order: 1 }, effects: { population: 2, hope: 2 }, route: { humanity: 1 } },
  { id: "p12", title: "远征协议", text: "标准化远征收益分配。", cost: { supplies: 1, hope: 1 }, effects: { supplies: 3, gamble: 1 }, route: { gamble: 1 } }
];

export const endings = {
  authority: {
    title: "结局：铁血高墙",
    text: "你守住了避难所，但规则冷硬如铁。人类活了下来，心却被关进了更深的地堡。"
  },
  technology: {
    title: "结局：冷芯火种",
    text: "系统稳定、效率提升，你把希望托付给算法。新文明开始于一套可计算的秩序。"
  },
  humanity: {
    title: "结局：微光公社",
    text: "资源仍稀缺，但人们愿意彼此扶持。你保住的不只是生命，还有共同体的意义。"
  },
  gamble: {
    title: "结局：破晓赌局",
    text: "你用一次次冒险换来了明天。避难所像一枚硬币，始终在坠落与翻转之间。"
  },
  balanced: {
    title: "结局：均衡样本",
    text: "没有绝对主导路线。这个样本混杂矛盾，也因此保留了未来的多种可能。"
  },
  lowSurvival: {
    title: "结局：余烬流亡",
    text: "你勉强撑到了终局，但避难所已接近空壳。幸存者将带着残火继续迁徙。"
  }
};
