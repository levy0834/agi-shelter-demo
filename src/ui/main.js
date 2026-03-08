import { ShelterGame } from "../core/game.js";

const app = document.getElementById("app");
const game = new ShelterGame();

const labels = {
  supplies: "物资",
  energy: "能源",
  population: "人口",
  order: "秩序",
  hope: "希望"
};

function effectText(effects = {}) {
  return Object.keys(effects)
    .map((k) => {
      const v = effects[k];
      const name = labels[k] || k;
      const sign = v > 0 ? "+" : "";
      return `${name}${sign}${v}`;
    })
    .join(" / ");
}

function resourcePanel() {
  const res = game.state.resources;
  return `
    <section class="panel status">
      <div class="week">第 ${game.state.week} / ${game.state.maxWeek} 周</div>
      <div class="route">主导路线：${game.routeLabel()}</div>
      <div class="grid">
        ${Object.keys(labels)
          .map((k) => `<div class="cell"><span>${labels[k]}</span><strong>${res[k]}</strong></div>`)
          .join("")}
      </div>
    </section>
  `;
}

function stagePanel() {
  const { phase, currentCrisis, actionChoices, lastEvent, projectChoices } = game.state;

  if (game.state.gameOver) {
    return `
      <section class="panel stage gameover">
        <h2>${game.state.ending.title}</h2>
        <p>${game.state.ending.text}</p>
        <button data-act="restart">重新开局</button>
      </section>
    `;
  }

  if (phase === "crisis") {
    return `
      <section class="panel stage">
        <h2>1. 危机阶段</h2>
        <p><strong>${currentCrisis.title}</strong>：${currentCrisis.text}</p>
        <p class="effects">影响：${effectText(currentCrisis.effects)}</p>
        <button data-act="resolve-crisis">进入行动选择</button>
      </section>
    `;
  }

  if (phase === "action") {
    return `
      <section class="panel stage">
        <h2>2. 行动选择</h2>
        <p>本周只能执行一项行动，每个选项都有代价。</p>
        <div class="cards">
          ${actionChoices
            .map(
              (a) => `
              <button class="card" data-act="action" data-id="${a.id}">
                <h3>${a.title}</h3>
                <p>${a.text}</p>
                <small>${effectText(a.effects)}</small>
              </button>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  if (phase === "event") {
    return `
      <section class="panel stage">
        <h2>3. 事件结算</h2>
        <p>外部变量正在发生。</p>
        <button data-act="resolve-event">结算事件</button>
      </section>
    `;
  }

  if (phase === "project") {
    return `
      <section class="panel stage">
        <h2>4. 建设/政策</h2>
        <p>${lastEvent ? `事件：${lastEvent.title}（${effectText(lastEvent.effects)}）` : ""}</p>
        <div class="cards">
          ${projectChoices
            .map(
              (p) => `
              <button class="card" data-act="project" data-id="${p.id}">
                <h3>${p.title}</h3>
                <p>${p.text}</p>
                <small>成本：${effectText(
                  Object.fromEntries(Object.entries(p.cost).map(([k, v]) => [k, -v]))
                )}</small>
                <small>收益：${effectText(p.effects)}</small>
              </button>`
            )
            .join("")}
        </div>
        <button class="ghost" data-act="skip-project">本周不建设</button>
      </section>
    `;
  }

  return `
    <section class="panel stage">
      <h2>5. 周总结</h2>
      <p>本周净变化：${effectText(game.state.weeklyDelta)}</p>
      <button data-act="next-week">进入下一周</button>
    </section>
  `;
}

function logPanel() {
  return `
    <section class="panel log">
      <h2>周报</h2>
      <ul>
      ${game.state.logs.map((l) => `<li>${l}</li>`).join("")}
      </ul>
    </section>
  `;
}

function render() {
  app.innerHTML = `
    <main class="shell">
      <header>
        <h1>AGI避难所</h1>
        <p>在废墟里经营地下社会，每一步都要付血的代价。</p>
      </header>
      ${resourcePanel()}
      ${stagePanel()}
      ${logPanel()}
    </main>
  `;
}

app.addEventListener("click", (e) => {
  const target = e.target.closest("button");
  if (!target) return;
  const act = target.dataset.act;
  const id = target.dataset.id;

  if (act === "resolve-crisis") game.resolveCrisis();
  if (act === "action") game.chooseAction(id);
  if (act === "resolve-event") game.resolveEvent();
  if (act === "project") game.chooseProject(id);
  if (act === "skip-project") game.skipProject();
  if (act === "next-week") game.nextFromSummary();
  if (act === "restart") game.reset();

  render();
});

render();
