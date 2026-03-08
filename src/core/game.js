import { crises, actions, events, projects, endings, RESOURCE_KEYS } from "../content/data.js";
import { pickN, pickOne } from "../platform/random.js";

const MAX_WEEK = 11;
const PHASES = ["crisis", "action", "event", "project", "summary"];

function clamp(num, min = 0, max = 100) {
  return Math.max(min, Math.min(max, num));
}

function initResources() {
  return { supplies: 62, energy: 58, population: 52, order: 55, hope: 50 };
}

function initRoutes() {
  return { authority: 0, technology: 0, humanity: 0, gamble: 0 };
}

function applyMap(target, delta = {}) {
  Object.keys(delta).forEach((k) => {
    target[k] = (target[k] ?? 0) + delta[k];
  });
}

function resourceDeltaOnly(delta = {}) {
  const out = {};
  RESOURCE_KEYS.forEach((k) => {
    if (typeof delta[k] === "number") out[k] = delta[k];
  });
  return out;
}

export class ShelterGame {
  constructor() {
    this.reset();
  }

  reset() {
    this.state = {
      week: 1,
      maxWeek: MAX_WEEK,
      phase: "crisis",
      resources: initResources(),
      routes: initRoutes(),
      built: [],
      logs: ["避难所主控台已上线。第 1 周开始。"],
      currentCrisis: null,
      actionChoices: [],
      projectChoices: [],
      lastEvent: null,
      weeklyDelta: { supplies: 0, energy: 0, population: 0, order: 0, hope: 0 },
      gameOver: false,
      failed: false,
      ending: null
    };
    this.startWeek();
  }

  startWeek() {
    this.state.phase = "crisis";
    this.state.weeklyDelta = { supplies: 0, energy: 0, population: 0, order: 0, hope: 0 };
    this.state.currentCrisis = pickOne(crises);
    this.state.actionChoices = pickN(actions, 3);
    this.state.projectChoices = pickN(projects, 3);
    this.state.lastEvent = null;
  }

  addLog(text) {
    this.state.logs.unshift(text);
    this.state.logs = this.state.logs.slice(0, 18);
  }

  applyEffects(delta = {}, label = "") {
    const resourcesDelta = resourceDeltaOnly(delta);
    applyMap(this.state.resources, resourcesDelta);
    applyMap(this.state.weeklyDelta, resourcesDelta);

    const routeDelta = {
      authority: delta.authority || 0,
      technology: delta.technology || 0,
      humanity: delta.humanity || 0,
      gamble: delta.gamble || 0
    };
    applyMap(this.state.routes, routeDelta);

    RESOURCE_KEYS.forEach((k) => {
      this.state.resources[k] = clamp(this.state.resources[k]);
    });

    if (label) this.addLog(label);
  }

  runBaseDecay() {
    const base = { supplies: -6, energy: -4, hope: -2 };
    this.applyEffects(base, "基础消耗：物资-6 / 能源-4 / 希望-2");

    if (this.state.resources.supplies < 20) {
      this.applyEffects({ population: -2, order: -2 }, "短缺惩罚：物资过低导致人口-2 / 秩序-2");
    }
    if (this.state.resources.energy < 15) {
      this.applyEffects({ hope: -3, order: -2 }, "断电惩罚：能源过低导致希望-3 / 秩序-2");
    }
    if (this.state.resources.order < 20) {
      const penalties = ["supplies", "energy", "population", "hope"];
      const key = pickOne(penalties);
      this.applyEffects({ [key]: -3 }, `内耗惩罚：秩序过低导致${this.labelResource(key)}-3`);
    }
  }

  labelResource(k) {
    return {
      supplies: "物资",
      energy: "能源",
      population: "人口",
      order: "秩序",
      hope: "希望"
    }[k] || k;
  }

  resolveCrisis() {
    if (this.state.phase !== "crisis" || this.state.gameOver) return;
    this.runBaseDecay();
    this.applyEffects(this.state.currentCrisis.effects, `危机【${this.state.currentCrisis.title}】生效`);
    this.state.phase = "action";
  }

  chooseAction(actionId) {
    if (this.state.phase !== "action" || this.state.gameOver) return;
    const chosen = this.state.actionChoices.find((a) => a.id === actionId);
    if (!chosen) return;

    this.applyEffects(chosen.effects, `行动【${chosen.title}】执行`);
    this.applyEffects(chosen.route || {});
    this.state.phase = "event";
  }

  resolveEvent() {
    if (this.state.phase !== "event" || this.state.gameOver) return;
    const e = pickOne(events);
    this.state.lastEvent = e;
    this.applyEffects(e.effects, `事件【${e.title}】发生`);
    this.state.phase = "project";
  }

  canAfford(cost = {}) {
    return Object.keys(cost).every((k) => (this.state.resources[k] ?? 0) >= cost[k]);
  }

  chooseProject(projectId) {
    if (this.state.phase !== "project" || this.state.gameOver) return;
    const chosen = this.state.projectChoices.find((p) => p.id === projectId);
    if (!chosen) return;

    if (!this.canAfford(chosen.cost)) {
      this.addLog(`建设【${chosen.title}】资源不足，改为维持现状。`);
    } else {
      const inverseCost = {};
      Object.keys(chosen.cost).forEach((k) => {
        inverseCost[k] = -chosen.cost[k];
      });
      this.applyEffects(inverseCost, `建设【${chosen.title}】投入`);
      this.applyEffects(chosen.effects, `建设【${chosen.title}】完成`);
      this.applyEffects(chosen.route || {});
      if (!this.state.built.includes(chosen.id)) this.state.built.push(chosen.id);
    }

    this.state.phase = "summary";
    this.finalizeWeek();
  }

  skipProject() {
    if (this.state.phase !== "project" || this.state.gameOver) return;
    this.addLog("本周未新增建设。");
    this.state.phase = "summary";
    this.finalizeWeek();
  }

  failReason() {
    const r = this.state.resources;
    if (r.supplies <= 0 && this.state.weeklyDelta.supplies < 0) return "物资耗尽且持续恶化，避难所补给链断裂。";
    if (r.population < 15) return "人口跌破最低阈值，避难所失去维持能力。";
    if (r.order <= 0) return "秩序崩盘，内部暴乱不可逆。";
    if (r.hope <= 0) return "希望归零，避难所自行瓦解。";
    if (r.energy <= 0 && ["cold_wave", "raider_signal"].includes(this.state.currentCrisis.id)) {
      return "能源归零并遭遇高压危机，系统全面失守。";
    }
    return "";
  }

  dominantRoute() {
    const entries = Object.entries(this.state.routes).sort((a, b) => b[1] - a[1]);
    const [topKey, topVal] = entries[0];
    const secondVal = entries[1][1];
    if (topVal < 7 || topVal - secondVal <= 1) return "balanced";
    return topKey;
  }

  settleEnding() {
    const total = Object.values(this.state.resources).reduce((a, b) => a + b, 0);
    if (total < 130) {
      this.state.ending = endings.lowSurvival;
      return;
    }
    this.state.ending = endings[this.dominantRoute()];
  }

  finalizeWeek() {
    const reason = this.failReason();
    if (reason) {
      this.state.gameOver = true;
      this.state.failed = true;
      this.state.ending = { title: "避难所失守", text: reason };
      return;
    }

    if (this.state.week >= this.state.maxWeek) {
      this.state.gameOver = true;
      this.settleEnding();
      return;
    }

    this.state.week += 1;
    this.startWeek();
  }

  nextFromSummary() {
    if (this.state.phase === "summary" && !this.state.gameOver) {
      this.startWeek();
    }
  }

  routeLabel() {
    const map = {
      authority: "铁血管制",
      technology: "技术生存",
      humanity: "人道共生",
      gamble: "赌徒冒险",
      balanced: "均衡发展"
    };
    return map[this.dominantRoute()] || "均衡发展";
  }

  phaseIndex() {
    return PHASES.indexOf(this.state.phase);
  }
}
