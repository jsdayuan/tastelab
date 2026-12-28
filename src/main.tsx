import { useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen,
  Globe,
  ChevronDown,
  Monitor,
  ChartColumnIncreasing,
  ShoppingCart,
  Smartphone,
  Undo2,
  ArrowRight,
  Download,
  Share,
  FileText,
  X,
  Copy,
  ImageDown,
} from "lucide-react";
import "@fontsource-variable/inter";
import "@fontsource/dm-serif-display/latin-400.css";
import "@fontsource/dm-serif-display/latin-400-italic.css";
import {
  fields,
  tokens,
  scenes,
  profile,
  titles,
  orders,
  validScene,
  parseLink,
  type Scene,
  type Answer,
} from "./taste";
import { documents, download, save, card } from "./kit";
import { Preview } from "./Preview";
import "./app.css";
type Lang = 0 | 1;
type T = (en: string, zh: string) => string;
const icons = [Monitor, ChartColumnIncreasing, ShoppingCart, Smartphone];
const repo = "https://github.com/jsdayuan/tastelab";
function SceneTabs({
  value,
  change,
  lang,
}: {
  value: Scene;
  change: (s: Scene) => void;
  lang: Lang;
}) {
  return (
    <div className="tabs">
      {scenes.map((s, i) => {
        const Icon = icons[i];
        return (
          <button key={s} aria-pressed={value === s} onClick={() => change(s)}>
            <Icon />
            {titles[s][lang]}
          </button>
        );
      })}
    </div>
  );
}
function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      aria-label={title}
      onClick={(e) => {
        if (e.currentTarget === e.target) close();
      }}
    >
      <section>
        <div className="row">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  );
}
function Quiz({
  scene,
  code,
  t,
  lang,
  change,
  update,
}: {
  scene: Scene;
  code: string;
  t: T;
  lang: Lang;
  change: (s: Scene) => void;
  update: (code: string) => void;
}) {
  const index = code.length,
    field = orders[scene][index];
  const choose = (v: Answer) => update(code + v);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (
        e.repeat ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        document.querySelector("dialog") ||
        e.target instanceof HTMLSelectElement
      )
        return;
      const key = e.key.toLowerCase();
      if (key === "a" || key === "b") choose(key);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <main className="quiz">
      <h1>
        {t("Which feels more like ", "哪一种更像")}
        <em>{t("you?", "你？")}</em>
      </h1>
      <p className="tagline">
        {t(
          "Pick your favorite in 12 pairs to build a design skill for your AI.",
          "从 12 组界面中选出你的偏好，生成专属 AI 设计 Skill。",
        )}
      </p>
      <SceneTabs value={scene} change={change} lang={lang} />
      <div className="progress">
        <span aria-live="polite">
          <b>{String(index + 1).padStart(2, "0")}</b> / 12
        </span>
        {index > 0 && <strong>{fields[field][lang]}</strong>}
        <div>
          {orders[scene].map((k, i) => (
            <i className={i <= index ? "filled" : ""} key={k} />
          ))}
        </div>
        <button disabled={!index} onClick={() => update(code.slice(0, -1))}>
          <Undo2 />
          {t("Undo", "撤销")}
        </button>
      </div>
      <div className="choices">
        {(["a", "b"] as const).map((v) => (
          <button
            className="choice"
            key={v}
            aria-label={t("Choose ", "选择 ") + v.toUpperCase()}
            onClick={() => choose(v)}
          >
            <Preview scene={scene} focus={field} p={{ [field]: v }} />
            <span className="choose">
              <kbd>{v.toUpperCase()}</kbd>
              {t("Choose ", "选择 ") + v.toUpperCase()}
              <ArrowRight />
            </span>
          </button>
        ))}
      </div>
      <button className="skip" onClick={() => choose("-")}>
        {t("No preference", "无偏好")}
        <ArrowRight />
      </button>
    </main>
  );
}
function Result({
  scene,
  code,
  t,
  lang,
  update,
  exit,
  shared,
}: {
  shared: boolean;
  scene: Scene;
  code: string;
  t: T;
  lang: Lang;
  update: (code: string) => void;
  exit: () => void;
}) {
  const [preview, setPreview] = useState(scene);
  const [modal, setModal] = useState<"skill" | "share" | "reset">();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const p = profile(scene, code),
    { skill } = documents(scene, code);
  const link = location.href.split("#")[0] + "#v1/" + scene + "/" + code;
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(t("Copied", "已复制"));
    } catch {
      setMessage(
        t("Select the text and copy manually.", "请选中文本手动复制。"),
      );
    }
  }
  async function kit() {
    setBusy(true);
    setMessage("");
    try {
      await download(scene, code);
      setMessage(
        t(
          "Unzip and move the folder to .agents/skills/ or .claude/skills/.",
          "解压后，将整个文件夹放进项目的 .agents/skills/ 或 .claude/skills/。",
        ),
      );
    } catch (error) {
      setMessage(t("Download failed. ", "下载失败。") + String(error));
    } finally {
      setBusy(false);
    }
  }
  const close = () => {
    setModal(undefined);
    setMessage("");
  };
  return (
    <main className="result">
      <div className="row title">
        <div>
          <h1>
            {t("Your design ", "你的设计 ")}
            <em>{t("skill", "Skill")}</em>
          </h1>
          <div className="sub">
            {titles[scene][lang]} · {code.replaceAll("-", "").length}
            {t(" choices", " 个偏好")}
            <button
              disabled={busy}
              onClick={() => (shared ? exit() : setModal("reset"))}
            >
              <Undo2 />
              {shared ? t("My profiles", "我的偏好") : t("Retake", "重测")}
            </button>
          </div>
        </div>
        <div className="actions">
          <button className="primary" disabled={busy} onClick={kit}>
            <Download />
            {busy
              ? t("Preparing…", "打包中…")
              : t("Download kit", "下载设计包")}
          </button>
          <button
            className="outline"
            onClick={() => {
              setMessage("");
              setModal("share");
            }}
          >
            <Share />
            {t("Share", "分享")}
          </button>
        </div>
      </div>
      {!modal && message && <p role="status">{message}</p>}
      <div className="results">
        <section className="showcase">
          <SceneTabs value={preview} change={setPreview} lang={lang} />
          <Preview scene={preview} p={p} />
          <div className="swatches" aria-label={t("Theme colors", "主题颜色")}>
            {Object.entries(tokens(p))
              .slice(0, 6)
              .map(([key, color]) => (
                <span
                  key={key}
                  style={{ background: color }}
                  title={key + " " + color}
                />
              ))}
          </div>
        </section>
        <section className="prefs">
          <h2>{t("Preferences", "设计偏好")}</h2>
          {orders[scene].map((k, i) => {
            const f = fields[k];
            return (
              <label key={k}>
                {f[lang]}
                <select
                  disabled={busy}
                  value={code[i]}
                  onChange={(e) => {
                    update(
                      code.slice(0, i) + e.target.value + code.slice(i + 1),
                    );
                    setMessage("");
                  }}
                >
                  <option value="a">{f[2 + lang]}</option>
                  <option value="b">{f[4 + lang]}</option>
                  <option value="-">{t("Open", "无偏好")}</option>
                </select>
              </label>
            );
          })}
          <button
            className="textlink"
            onClick={() => {
              setMessage("");
              setModal("skill");
            }}
          >
            <FileText />
            {t("View", "查看")} SKILL.md <ArrowRight />
          </button>
        </section>
      </div>
      <button className="skip" onClick={exit}>
        {t("Try another scenario", "测试其他场景")}
        <ArrowRight />
      </button>

      {modal === "reset" && (
        <Modal
          title={t("Retake this scenario?", "重新测试这个场景？")}
          close={close}
        >
          <p>
            {t(
              "This clears the 12 answers for this scenario only.",
              "仅会清空当前场景的 12 个答案。",
            )}
          </p>
          <button className="primary" onClick={() => update("")}>
            {t("Start over", "重新开始")}
          </button>
        </Modal>
      )}
      {modal === "skill" && (
        <Modal title="SKILL.md" close={close}>
          <pre>{skill}</pre>
          <button className="primary" onClick={() => copy(skill)}>
            <Copy />
            {t("Copy", "复制")}
          </button>{" "}
          <button
            className="outline"
            onClick={() => save(new Blob([skill]), "SKILL.md")}
          >
            <Download />
            SKILL.md
          </button>
          <p role="status">{message}</p>
        </Modal>
      )}
      {modal === "share" && (
        <Modal title={t("Share your profile", "分享设计偏好")} close={close}>
          <p>
            {t(
              "Anyone with this link can open a copy of your choices.",
              "打开链接即可查看你的选择副本。",
            )}
          </p>
          <input
            readOnly
            aria-label="URL"
            value={link}
            onFocus={(e) => e.target.select()}
          />
          <div className="actions">
            <button className="primary" onClick={() => copy(link)}>
              <Copy />
              {t("Copy link", "复制链接")}
            </button>
            <button className="outline" onClick={() => card(scene, code, link)}>
              <ImageDown />
              {t("Save PNG", "保存图片")}
            </button>
          </div>
          <p role="status">{message}</p>
        </Modal>
      )}
    </main>
  );
}
const key = "tastelab-v1:";
function read(k: string) {
  try {
    return localStorage.getItem(key + k) ?? "";
  } catch (e) {
    if (e instanceof DOMException && e.name === "SecurityError") return "";
    throw e;
  }
}
function initial() {
  const saved = read("scene");
  const codes = Object.fromEntries(
    scenes.map((s) => [s, /^[ab-]{0,12}$/.test(read(s)) ? read(s) : ""]),
  ) as Record<Scene, string>;
  return { scene: validScene(saved) ? saved : ("website" as Scene), codes };
}
function App() {
  const [{ scene, codes }, setData] = useState(initial);
  const [shared, setShared] = useState(() => parseLink(location.hash));
  const [lang, setLang] = useState<Lang>(() =>
    read("lang") === "zh" ||
    (!read("lang") && navigator.language.startsWith("zh"))
      ? 1
      : 0,
  );
  const [info, showInfo] = useState(false);
  const [picker, setPicker] = useState(false);
  const [warn, setWarn] = useState(false);
  const current = shared?.scene ?? scene,
    code = shared?.code ?? codes[scene];
  const t: T = (a, b) => (lang ? b : a);
  function store(k: string, v: string) {
    try {
      localStorage.setItem(key + k, v);
    } catch (e) {
      if (e instanceof DOMException) setWarn(true);
      else throw e;
    }
  }
  useEffect(() => {
    document.documentElement.lang = lang ? "zh-CN" : "en";
  }, [lang]);
  useEffect(() => {
    const sync = () => setShared(parseLink(location.hash));
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function change(s: Scene) {
    if (location.hash)
      history.replaceState(null, "", location.pathname + location.search);
    setShared(undefined);
    setPicker(false);
    setData({ scene: s, codes });
    store("scene", s);
    window.scrollTo(0, 0);
  }
  function update(next: string) {
    if (shared && next) {
      setShared({ scene: current, code: next });
      history.replaceState(null, "", "#v1/" + current + "/" + next);
      return;
    }
    if (shared) return;
    store(current, next);
    setData({ scene: current, codes: { ...codes, [current]: next } });
    if ((next.length === 12 && code.length !== 12) || next.length === 0)
      window.scrollTo(0, 0);
  }
  return (
    <>
      <header>
        <button className="logo" onClick={() => setPicker(true)}>
          <img src="./mark.svg" alt="" />
          TasteLab
        </button>
        <nav>
          <button
            onClick={() => showInfo(true)}
            aria-label={t("How it works", "使用说明")}
          >
            <BookOpen />
            <span>{t("How it works", "使用说明")}</span>
          </button>
          <label className="lang">
            <Globe />
            {lang ? "中文" : "EN"}
            <ChevronDown size={16} />
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => {
                const l = e.target.value === "1" ? 1 : 0;
                setLang(l);
                store("lang", l ? "zh" : "en");
              }}
            >
              <option value="0">English</option>
              <option value="1">中文</option>
            </select>
          </label>
          <a href={repo} target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.26.8-.57v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.94 0-1.31.47-2.39 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.58 11.58 0 0 1 6.02 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.83 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.44.38.82 1.1.82 2.22v3.32c0 .31.22.68.83.57A12 12 0 0 0 12 .5Z" />
            </svg>
            <span>GitHub</span>
          </a>
        </nav>
      </header>
      {warn && (
        <p role="alert">
          {t(
            "Local storage unavailable. Download before leaving.",
            "浏览器无法保存进度，请离开前下载。",
          )}
        </p>
      )}
      {code.length === 12 ? (
        <Result
          shared={!!shared}
          key={current}
          scene={current}
          code={code}
          t={t}
          lang={lang}
          update={update}
          exit={() => setPicker(true)}
        />
      ) : (
        <Quiz
          scene={current}
          code={code}
          t={t}
          lang={lang}
          change={change}
          update={update}
        />
      )}
      {picker && (
        <Modal
          title={t("Choose a scenario", "选择场景")}
          close={() => setPicker(false)}
        >
          {scenes.map((s) => (
            <button key={s} className="pick row" onClick={() => change(s)}>
              {titles[s][lang]} <span>{codes[s].length} / 12 →</span>
            </button>
          ))}
        </Modal>
      )}
      {info && (
        <Modal
          title={t("How it works", "使用说明")}
          close={() => showInfo(false)}
        >
          <p>
            {t(
              "Choose a scenario, then click a design or press A or B. Each pair tests one preference. Skip a pair to leave that decision open.",
              "先选择场景，点击喜欢的设计或按 A、B。每组比较一个偏好，跳过表示不限定。",
            )}
          </p>
          <p>
            {t(
              "Adjust the 12 settings and preview your style on other screens. Switching previews keeps the original skill scope. Open choices use sample defaults.",
              "完成后可以修改 12 项偏好，切换预览不会改变 Skill 的适用场景。未选项用示例默认值展示。",
            )}
          </p>
          <p>
            {t(
              "Unzip the kit. Place the entire tastelab-… folder inside one project directory below, then open a new session and ask your agent to apply the skill.",
              "解压设计包，把 tastelab-… 文件夹整体放到项目中对应的目录，再开一个会话，让助手使用该 Skill。",
            )}
          </p>
          <pre>Codex .agents/skills/{"\n"}Claude Code .claude/skills/</pre>
          <p>
            {t(
              "Your choices stay in this browser. Share links contain just the scenario and your answers. No model or API key required.",
              "偏好保存在当前浏览器。分享链接只包含场景与答案。无需模型或 API Key。",
            )}
          </p>
        </Modal>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
