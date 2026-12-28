import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Menu,
  ShoppingBag,
  Heart,
  ChartColumn,
  Layers,
  House,
  Compass,
  UserRound,
  MapPin,
  CalendarDays,
  ArrowRight,
  Settings,
  Package,
  Search,
  Plus,
} from "lucide-react";
import {
  type Scene,
  type Profile,
  type Field,
  variables,
  isB,
  fields,
} from "./taste";
import "./preview.css";

function Brand() {
  return (
    <b className="alto">
      <svg
        width="60"
        height="32"
        viewBox="0 0 60 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        <path d="M1 30 14 15l5 6L32 4l13 17 4-5 10 14M19 21l-3 4m29-4 3 4" />
      </svg>{" "}
      Alto
    </b>
  );
}
function Alps({ serif }: { serif: boolean }) {
  return (
    <div className="alps">
      <img alt="" src="./alps.webp" />
      <div className="coverNav">
        <Brand />
        <Menu size={38} />
      </div>
      <div className="mountain">
        <strong>THE ITALIAN ALPS</strong>
        <div className={serif ? "serif" : ""}>Dolomites</div>
        <span>
          Explore trip <ArrowUpRight size={22} />
        </span>
      </div>
      <div className="coverFoot">
        <b>01 ─── 04</b>46.5242° N, 12.1357° E
      </div>
    </div>
  );
}
function Website({ focus }: { focus?: Field }) {
  const coast =
    focus && ["hero", "align", "scale", "nav", "caps"].includes(focus);
  const panel =
    focus &&
    ["mode", "accent", "radius", "space", "edge", "cta"].includes(focus);
  return (
    <div
      className={"site " + (panel ? "panels" : "") + (coast ? " coastal" : "")}
    >
      <img alt="" src={coast ? "./coast.webp" : "./forma.webp"} />
      <div className="coverNav">
        <b>{coast ? "Atlas" : "Forma"}</b>
        <Menu size={32} />
        <span>
          {coast
            ? "Destinations　　 Journal　　 About"
            : "Collection　　 Journal　　 About"}
        </span>
      </div>
      <div className="copy">
        <small>{coast ? "Portugal / 04" : "Collection / 01"}</small>
        <strong>
          {coast ? (
            <>
              Wild
              <br />
              Atlantic.
            </>
          ) : (
            <>
              Room to
              <br />
              breathe.
            </>
          )}
        </strong>
        {panel && (
          <p>
            Deep seats, soft curves and tactile fabrics. Meet the new
            collection.
          </p>
        )}
        <b className="action">
          {coast ? "Plan your trip" : "Explore collection"}{" "}
          <ArrowRight size={19} />
        </b>
      </div>
    </div>
  );
}
function Trend({ bars }: { bars: boolean }) {
  const values = [
    15, 39, 27, 52, 36, 56, 48, 69, 65, 46, 59, 42, 52, 77, 68, 85,
  ];
  return (
    <svg
      width="100%"
      height="90"
      viewBox="0 0 320 96"
      preserveAspectRatio="none"
      fill="var(--tl-accent)"
    >
      {[20, 50, 80].map((y) => (
        <path key={y} stroke="var(--tl-line)" d={`M0 ${y}H320`} />
      ))}
      {bars ? (
        values.map((v, i) => (
          <rect key={v} rx="3" x={20 * i} width="14" y={94 - v} height={v} />
        ))
      ) : (
        <polyline
          points={values.map((v, i) => `${i * 21},${94 - v}`).join(" ")}
          stroke="var(--tl-accent)"
          fill="none"
          strokeWidth="3"
        />
      )}
    </svg>
  );
}
function Dashboard({ p }: { p: Profile }) {
  return (
    <div className="admin">
      <div className="rail">
        <b>
          <Layers /> Orbit
        </b>
        <span>
          <ChartColumn /> Overview
        </span>
        <span>
          <Package /> Orders
        </span>
        <span>
          <UserRound /> People
        </span>
        <span>
          <Settings /> Settings
        </span>
      </div>
      <div className="desk">
        <div className="between">
          <strong>Overview</strong>
          <b className="action">
            <Plus size={16} /> New order
          </b>
        </div>
        <div className="block metric">
          <div>
            Total sales<b>$24,680</b>
            <small>+18.6%</small>
          </div>
          <Trend bars={isB(p, "chart")} />
        </div>
        <div className="block table">
          {[
            ["Order", "Client", "Status", "Total"],
            ["#1065", "Studio Kin", "Paid", "$920"],
            ["#1064", "Alto Labs", "Pending", "$276"],
            ["#1063", "Peak Co.", "Paid", "$612"],
            ["#1062", "Linea", "Paid", "$398"],
            ["#1061", "Mono", "Pending", "$524"],
            ["#1060", "Nova", "Paid", "$102"],
          ]
            .slice(0, isB(p, "space") ? 5 : 7)
            .map(([id, name, status, total], i) => (
              <div key={id}>
                <span>{id}</span>
                <b>{name}</b>
                <span>
                  <span className={i ? "state " + status : ""}>{status}</span>
                </span>
                <span>{total}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
function Store() {
  return (
    <div className="store">
      <div className="between">
        <b>Forma</b>
        <span>Shop　　 About　　 Journal</span>
        <ShoppingBag />
      </div>
      <div className="shop block">
        <img src="./forma.webp" alt="" />
        <div className="detail">
          <small>LOUNGE / 02</small>
          <div className="productName">
            <strong>Milo</strong>
            <b>$890</b>
          </div>
          <p>A sculptural lounge chair in soft, richly textured bouclé.</p>
          <b>Finish</b>
          <div className="options">
            <i>Clay</i>
            <i>Oat</i>
            <i>Ink</i>
          </div>
          <b className="action">
            Add to bag <ShoppingBag size={20} />
          </b>
        </div>
      </div>
    </div>
  );
}
function Mobile() {
  return (
    <div className="mobile">
      <div className="phone block">
        <div className="between">
          <b>9:41</b>
          <span>● ● ●</span>
        </div>
        <div className="between">
          <strong>My trips</strong>
          <Search />
        </div>
        <div className="lead">
          <img src="./coast.webp" alt="" />
          <div className="between">
            <b>Algarve</b>
            <span className="action">
              <Heart size={21} />
              <span>Save trip</span>
            </span>
          </div>
        </div>
        <div className="itinerary">
          <div>
            <CalendarDays /> May 21 – 26 <ArrowRight />
          </div>
          <div>
            <MapPin /> Lagos, Portugal <ArrowRight />
          </div>
        </div>
        <div className="dock">
          {[House, Compass, Heart, UserRound].map((Icon, i) => (
            <span key={i}>
              <Icon size={24} />
              <small>{["Home", "Explore", "Saved", "Profile"][i]}</small>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Preview({
  scene,
  p,
  focus,
}: {
  scene: Scene;
  p: Profile;
  focus?: Field;
}) {
  const flags = (Object.keys(fields) as Field[])
    .filter((k) => isB(p, k))
    .map((k) => "is-" + k)
    .join(" ");
  return (
    <div className="frame" aria-hidden="true">
      <div style={variables(p) as CSSProperties} className={"demo " + flags}>
        {scene === "website" ? (
          focus === "type" ? (
            <Alps serif={isB(p, "type")} />
          ) : (
            <Website focus={focus} />
          )
        ) : scene === "dashboard" ? (
          <Dashboard p={p} />
        ) : scene === "store" ? (
          <Store />
        ) : (
          <Mobile />
        )}
      </div>
    </div>
  );
}
