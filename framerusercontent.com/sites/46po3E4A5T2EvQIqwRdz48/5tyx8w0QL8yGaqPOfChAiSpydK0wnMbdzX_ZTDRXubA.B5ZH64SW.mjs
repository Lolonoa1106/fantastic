import { a as pe } from "./chunk-6EXR2XKY.mjs";
import {
  Aa as ve,
  Ba as Ir,
  D as ce,
  G as Oe,
  L as rt,
  M as me,
  O as l,
  R as ae,
  T as dr,
  U as ue,
  V as tt,
  X as Fe,
  Y as b,
  _ as at,
  b as Rr,
  c as a,
  ca as Fr,
  d as Cr,
  da as Be,
  ea as I,
  f as Ce,
  fa as L,
  g as mr,
  ga as pr,
  ha as nt,
  i as ze,
  j as Ge,
  k as E,
  ka as ot,
  l as Se,
  la as He,
  m as J,
  n as R,
  o as ne,
  oa as hr,
  p as ge,
  pa as it,
  q as e,
  r as n,
  ra as st,
  s as Sr,
  t as ke,
  ta as _e,
  u as Ue,
  ua as Ke,
  v as c,
  va as Xe,
  w as fr,
  wa as p,
  x as kr,
  y as et,
  ya as Ze,
  z as qe,
  za as Ee,
} from "./chunk-YQF4XZU7.mjs";
import { a as lt } from "./chunk-Z7RJ75H2.mjs";
import "./chunk-HZL4YIMB.mjs";
import { b as D, c as x } from "./chunk-A3IIQ6X3.mjs";
var Tr;
(function (r) {
  (r.Grid = "grid"), (r.Waves = "waves");
})(Tr || (Tr = {}));
function Ye({
  type: r,
  speed: t,
  reverse: o,
  lines: i,
  gap: f,
  backgroundColor: g,
  radius: h,
  preview: s,
  scale: u,
  style: y,
  font: F,
  gridStyle: T,
  gridText: S,
  gridColors: v,
  waveColors: m,
}) {
  let O = Vt(),
    { length: G, width: w, rounded: W } = i,
    C =
      (T === "text" ? Math.max(parseFloat(F.fontSize), 10) : Math.max(G, w)) +
      f,
    M = !(me.current() === me.canvas) || s,
    [d, k] = ne({ width: 0, height: 0 }),
    A = R(null),
    U = R(null),
    P = qe(A, { once: !1, amount: "some" }),
    j =
      Math.max(1, Math.ceil(d.width / C)) +
      (Math.ceil(d.width / C) % 2 === 1 ? 1 : 0),
    ee = Math.max(1, Math.ceil(d.height / C)),
    z = j * ee;
  E(() => {
    if (!A.current) return;
    let X = A.current;
    k({ width: X.offsetWidth, height: X.offsetHeight });
    let Z = new ResizeObserver((B) => {
      for (let N of B) {
        let ie = N.target;
        k({ width: ie.offsetWidth, height: ie.offsetHeight });
      }
    });
    return (
      Z.observe(A.current),
      () => {
        Z.disconnect();
      }
    );
  }, [C]),
    E(() => {
      if (!M || !P) return;
      let X,
        Z = 0,
        B = 0,
        N = 1e3 / 30,
        ie = (Y) => {
          (!B || Y - B >= N) &&
            ((Z = (Z + 10 * (o ? -1 : 1)) % 864e5),
            U.current &&
              (U.current.style.setProperty("--t", Z),
              U.current.style.setProperty("--speed-factor", t / 25)),
            (B = Y)),
            (X = requestAnimationFrame(ie));
        };
      return (X = requestAnimationFrame(ie)), () => cancelAnimationFrame(X);
    }, [t, o, M, P]);
  let Q = "",
    H = [];
  switch (r) {
    case "grid":
      (Q = `
@property --t {
  syntax: "<integer>";
  initial-value: 0;
  inherits: true
}

@property --speed-factor {
  syntax: "<number>";
  initial-value: 1;
  inherits: true
}

div.${O}-c {
  position: relative;
  width: fit-content;
  height: fit-content;
  margin: 0 auto;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

div.${O}-l {
  position: absolute;
  --offset-x: calc(var(--x) - 0.5);
  --abs-x: calc(max(var(--offset-x), -1 * var(--offset-x)));
  --offset-y: calc(var(--y) - 0.5);
  --abs-y: calc(max(var(--offset-y), -1 * var(--offset-y)));
  will-change: transform, opacity, color;

  --l: calc(
      sin(var(--abs-x) / cos(sin(var(--abs-y) * 2 + 60) * 2.5) * 3 - (var(--t) * var(--speed-factor)) / 350)
    );
	--top-range: max(min(calc((var(--l) - 0.6) / 0.4 * 100%), 100%), 0%);
	--base-color: color-mix(in ${v.interpolation}, 
		${v.center} calc(var(--abs-x) * 200%), 
		${v.sides} calc((0.5 - var(--abs-x)) * 200%)
	);
	color: ${
    v.in
      ? `color-mix(in ${v.interpolation}, 
			var(--base-color) calc(100% - var(--top-range)), 
			${v.in} var(--top-range)
		)`
      : "var(--base-color)"
  };
	opacity: max(var(--l), 0.05);

  ${
    T === "text"
      ? `text-align: center;
       display: flex;
       justify-content: center;
       align-items: center;
       width: ${C}px;
       height: ${C}px;`
      : `background: currentColor;
			 width: ${w}px;
       height: ${G}px;
       --sign-x: calc(var(--offset-x) / var(--abs-x));
       rotate: calc(var(--l) * 90deg * var(--sign-x));
       border-radius: ${W ? Math.min(G, w) / 2 : 0}px;`
  }
}`),
        H.push(
          e("div", {
            ref: U,
            className: `${O}-c`,
            style: {
              "--t": 0,
              width: `${j * C}px`,
              height: `${ee * C}px`,
              pointerEvents: "none",
            },
            children: Array.from({ length: z }).map((Z, B) => {
              let N = (B % j) * C,
                ie = Math.floor(B / j) * C,
                Y = ((B + 1) % j) / (j + 1),
                fe = (ee - Math.floor(B / j)) / ee,
                xe =
                  T === "text" ? S.split("")[B % Math.max(1, S.length)] : null;
              return e(
                "div",
                {
                  className: `${O}-l`,
                  style: {
                    "--x": Y,
                    "--y": fe,
                    left: T === "lines" ? N + C / 2 : N,
                    top: ie,
                  },
                  children: xe,
                },
                B
              );
            }),
          })
        );
      break;
    case "waves":
      Q = `
.${O}-l {
	--dash-width: ${10 * u};
	--gap-width: ${100 * u};

	stroke-dasharray: var(--dash-width) var(--gap-width);
	stroke-dashoffset: var(--dash-width);
	will-change: stroke, stroke-dashoffset;
	animation: ${O}-pulse 2s cubic-bezier(0.65, 0, 0.35, 1) infinite alternate-reverse;
	animation-delay: var(--delay);
}

@keyframes ${O}-pulse {
	0% { stroke-dashoffset: var(--dash-width); }
	50% { stroke: ${m.color2}; }
	100% { stroke-dashoffset: calc(var(--gap-width) * -8px + 40px); }
}`;
      let X =
        Math.max(1, Math.ceil(d.width / (f + w))) +
        (Math.ceil(d.width / (f + w)) % 2 === 1 ? 1 : 0);
      H.push(
        e(
          "svg",
          {
            ref: U,
            style: {
              position: "absolute",
              left: "0",
              top: "0",
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            },
            viewBox: `0 0 ${d.width} ${d.height}`,
            preserveAspectRatio: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: Array.from({ length: X }).map((Z, B) => {
              let N = (B / (X - 1)) * d.width,
                ie = 1 - Math.abs((B - X / 2) / X);
              return n(
                "g",
                {
                  style: { "--delay": `${(ie * t) / 50}s` },
                  children: [
                    e("line", {
                      x1: N,
                      y1: "0",
                      x2: N,
                      y2: d.height,
                      stroke: m.lineColor,
                      strokeWidth: w,
                    }),
                    e("line", {
                      x1: N,
                      y1: "0",
                      x2: N,
                      y2: d.height,
                      stroke: m.color1,
                      strokeWidth: w,
                      className: `${O}-l`,
                    }),
                  ],
                },
                B
              );
            }),
          },
          `dash-waves-${X}`
        )
      );
      break;
  }
  return n("div", {
    ref: A,
    style: {
      overflow: "hidden",
      position: "relative",
      backgroundColor: g,
      borderRadius: h,
      ...y,
      ...F,
    },
    children: [e("style", { children: Q }), H],
  });
}
Ye.displayName = "Character Art";
ae(Ye, {
  preview: {
    type: l.Boolean,
    defaultValue: !0,
    description: "Play in Framer editor",
  },
  type: {
    type: l.Enum,
    defaultValue: "grid",
    options: Object.values(Tr),
    optionTitles: ["Grid", "Waves"],
    displaySegmentedControl: !0,
  },
  gridStyle: {
    type: l.Enum,
    defaultValue: "lines",
    options: ["lines", "text"],
    optionTitles: ["Lines", "Text"],
    displaySegmentedControl: !0,
    hidden: (r) => r.type !== "grid",
  },
  gridText: {
    type: l.String,
    defaultValue: "Framer",
    title: "Text",
    hidden: (r) => r.type !== "grid" || r.gridStyle !== "text",
  },
  font: {
    type: "font",
    defaultFontType: "monospace",
    controls: "extended",
    defaultValue: { fontSize: 24, lineHeight: 1 },
    hidden: (r) => r.type !== "grid" || r.gridStyle !== "text",
  },
  speed: {
    type: l.Number,
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
  },
  reverse: {
    type: l.Boolean,
    defaultValue: !1,
    hidden: (r) => r.type !== "grid",
  },
  lines: {
    type: l.Object,
    hidden: (r) => r.type !== "grid" || r.gridStyle !== "lines",
    controls: {
      length: {
        type: l.Number,
        defaultValue: 24,
        min: 10,
        max: 200,
        step: 1,
        displayStepper: !0,
      },
      width: {
        type: l.Number,
        defaultValue: 1,
        min: 0.5,
        max: 100,
        step: 0.5,
        displayStepper: !0,
      },
      rounded: { type: l.Boolean, defaultValue: !1 },
    },
  },
  gap: {
    type: l.Number,
    defaultValue: 5,
    min: 0,
    max: 100,
    step: 1,
    displayStepper: !0,
  },
  scale: {
    type: l.Number,
    defaultValue: 1,
    min: 1,
    max: 10,
    step: 0.5,
    displayStepper: !0,
    hidden: (r) => r.type !== "waves",
  },
  gridColors: {
    type: l.Object,
    title: "Colors",
    hidden: (r) => r.type !== "grid",
    controls: {
      in: { type: l.Color, defaultValue: "#FFFFFF", optional: !0 },
      center: { type: l.Color, defaultValue: "#00FFA6" },
      sides: { type: l.Color, defaultValue: "#FF1500" },
      interpolation: {
        type: l.Enum,
        options: ["lch", "hsl", "srgb"],
        optionTitles: ["LCH", "HSL", "RGB"],
        displaySegmentedControl: !0,
        title: "Mode",
        description: "The color blending method",
      },
    },
  },
  waveColors: {
    type: l.Object,
    title: "Colors",
    buttonTitle: "Colors",
    controls: {
      color1: { type: l.Color, defaultValue: "#FFFFFF" },
      color2: { type: l.Color, defaultValue: "#0099FF" },
      lineColor: { type: l.Color, defaultValue: "#222" },
    },
    hidden: (r) => r.type !== "waves",
  },
  backgroundColor: {
    type: l.Color,
    optional: !0,
    defaultValue: "#000000",
    title: "Background",
  },
  radius: {
    type: l.BorderRadius,
    defaultValue: "0px",
    description:
      "More components at [Framer University](https://frameruni.link/cc).",
  },
});
var Vt = () => `frameruni-${Se().replace(/:/g, "")}`;
var zt = "framer-ZpfHZ",
  Gt = { XvqTw0Be9: "framer-v-jjcw9a" };
var _t = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" },
  Wt = ({ value: r, children: t }) => {
    let o = Ge(ke),
      i = r ?? o.transition,
      f = J(() => ({ ...o, transition: i }), [JSON.stringify(i)]);
    return e(ke.Provider, { value: f, children: t });
  },
  jt = c.create(a),
  qt = ({ height: r, id: t, subtitle: o, title: i, width: f, ...g }) => ({
    ...g,
    WuF2iG84P:
      o ??
      g.WuF2iG84P ??
      "Set up the component by adding background and bouncer elements to the component properties.",
    yeAnKbEUZ: i ?? g.yeAnKbEUZ ?? "Screen Saver",
  }),
  Ht = (r, t) =>
    r.layoutDependency ? t.join("-") + r.layoutDependency : t.join("-"),
  Xt = Ce(function (r, t) {
    let o = R(null),
      i = t ?? o,
      f = Se(),
      { activeLocale: g, setLocale: h } = Oe(),
      s = Be(),
      {
        style: u,
        className: y,
        layoutId: F,
        variant: T,
        yeAnKbEUZ: S,
        WuF2iG84P: v,
        ...m
      } = qt(r),
      {
        baseVariant: O,
        classNames: G,
        clearLoadingGesture: w,
        gestureHandlers: W,
        gestureVariant: C,
        isLoading: _,
        setGestureState: M,
        setVariant: d,
        variants: k,
      } = _e({
        defaultVariant: "XvqTw0Be9",
        ref: i,
        variant: T,
        variantClassNames: Gt,
      }),
      A = Ht(r, k),
      P = ue(zt, ...[]);
    return e(Ue, {
      id: F ?? f,
      children: e(jt, {
        animate: k,
        initial: !1,
        children: e(Wt, {
          value: _t,
          children: e(c.div, {
            ...m,
            ...W,
            className: ue(P, "framer-jjcw9a", y, G),
            "data-framer-name": "Default",
            layoutDependency: A,
            layoutId: "XvqTw0Be9",
            ref: i,
            style: { backgroundColor: "rgba(136, 85, 255, 0.1)", ...u },
            children: n(c.div, {
              className: "framer-uh2i08",
              layoutDependency: A,
              layoutId: "aM7oiNoFL",
              children: [
                e(Ze, {
                  className: "framer-flw0dh",
                  "data-framer-name": "Logo",
                  layout: "position",
                  layoutDependency: A,
                  layoutId: "GthLmGmBt",
                  opacity: 1,
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 28 28"><g><path d="M 0 0 L 28 0 L 28 28 L 0 28 Z" fill="transparent"></path><path d="M 21 7.113 C 21 7.041 21.029 6.971 21.079 6.921 L 27.534 0.465 C 27.613 0.388 27.73 0.365 27.831 0.407 C 27.933 0.449 28 0.548 28 0.658 L 28 13.888 C 28 13.96 27.971 14.028 27.921 14.079 L 21 21 Z M 7 21 L 7 7.658 C 7 7.548 6.933 7.449 6.831 7.407 C 6.73 7.365 6.613 7.388 6.534 7.465 L 0.079 13.921 C 0.028 13.972 0 14.041 0 14.113 L 0 27.728 C 0 27.877 0.122 28 0.273 28 L 13.888 28 C 13.96 28 14.028 27.971 14.079 27.921 L 21 21 Z" fill="rgb(153, 102, 255)"></path></g></svg>',
                  svgContentId: 11036020200,
                  withExternalLayout: !0,
                }),
                n(c.div, {
                  className: "framer-k3ullq",
                  layoutDependency: A,
                  layoutId: "E3DQBYSAf",
                  children: [
                    e(p, {
                      __fromCanvasComponent: !0,
                      children: e(a, {
                        children: e(c.p, {
                          style: {
                            "--font-selector": "SW50ZXItQm9sZA==",
                            "--framer-font-family":
                              '"Inter", "Inter Placeholder", sans-serif',
                            "--framer-font-size": "11px",
                            "--framer-font-weight": "700",
                            "--framer-letter-spacing": "-0.02em",
                            "--framer-line-height": "1em",
                            "--framer-text-alignment": "center",
                            "--framer-text-color":
                              "var(--extracted-r6o4lv, rgb(153, 102, 255))",
                          },
                          children: "Screen Saver",
                        }),
                      }),
                      className: "framer-q0gs4u",
                      "data-framer-name": "Title",
                      fonts: ["Inter-Bold"],
                      layoutDependency: A,
                      layoutId: "UqJwZqJjg",
                      style: {
                        "--extracted-r6o4lv": "rgb(153, 102, 255)",
                        "--framer-link-text-color": "rgb(0, 153, 255)",
                        "--framer-link-text-decoration": "underline",
                      },
                      text: S,
                      verticalAlignment: "top",
                      withExternalLayout: !0,
                    }),
                    e(p, {
                      __fromCanvasComponent: !0,
                      children: e(a, {
                        children: e(c.p, {
                          style: {
                            "--framer-font-size": "11px",
                            "--framer-letter-spacing": "-0.03em",
                            "--framer-line-height": "1.4em",
                            "--framer-text-alignment": "center",
                            "--framer-text-color":
                              "var(--extracted-r6o4lv, rgba(153, 102, 255, 0.7))",
                          },
                          children:
                            "Set up the component by adding background and bouncer elements to the component properties.",
                        }),
                      }),
                      className: "framer-g5dqhc",
                      "data-framer-name": "Subtitle",
                      fonts: ["Inter"],
                      layoutDependency: A,
                      layoutId: "RJ7UF99m8",
                      style: {
                        "--extracted-r6o4lv": "rgba(153, 102, 255, 0.7)",
                        "--framer-link-text-color": "rgb(0, 153, 255)",
                        "--framer-link-text-decoration": "underline",
                      },
                      text: v,
                      verticalAlignment: "top",
                      withExternalLayout: !0,
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
      }),
    });
  }),
  Zt = [
    "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
    ".framer-ZpfHZ.framer-qanqo2, .framer-ZpfHZ .framer-qanqo2 { display: block; }",
    ".framer-ZpfHZ.framer-jjcw9a { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 200px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 400px; }",
    ".framer-ZpfHZ .framer-uh2i08 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 20px 0px 20px; position: relative; width: 1px; }",
    ".framer-ZpfHZ .framer-flw0dh { flex: none; height: 28px; position: relative; width: 28px; }",
    ".framer-ZpfHZ .framer-k3ullq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; max-width: 200px; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-ZpfHZ .framer-q0gs4u, .framer-ZpfHZ .framer-g5dqhc { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }",
  ],
  $e = Fe(Xt, Zt, "framer-ZpfHZ"),
  ct = $e;
$e.displayName = "Utils/Component Message";
$e.defaultProps = { height: 200, width: 400 };
ae($e, {
  yeAnKbEUZ: {
    defaultValue: "Screen Saver",
    displayTextArea: !1,
    title: "Title",
    type: l.String,
  },
  WuF2iG84P: {
    defaultValue:
      "Set up the component by adding background and bouncer elements to the component properties.",
    displayTextArea: !1,
    title: "Subtitle",
    type: l.String,
  },
});
Ee(
  $e,
  [
    {
      explicitInter: !0,
      fonts: [
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/DXD0Q7LSl7HEvDzucnyLnGBHM.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/vQyevYAyHtARFwPqUzQGpnDs.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2",
          weight: "400",
        },
      ],
    },
  ],
  { supportsExplicitInterCodegen: !0 }
);
var mt;
(function (r) {
  (r.Layer = "layer"), (r.SVG = "svg");
})(mt || (mt = {}));
var ft;
(function (r) {
  (r.Image = "image"), (r.File = "file");
})(ft || (ft = {}));
function Me({
  mode: r,
  layer: t,
  svgType: o,
  svgImage: i,
  svgFile: f,
  baseColor: g,
  shimmerColor: h,
  length: s,
  transition: u,
  direction: y,
  loopMode: F,
  loopDelay: T,
  trigger: S,
  replay: v,
  style: m,
}) {
  let O = me.current() === me.canvas,
    G = r === "layer" ? Rr.count(t) > 0 : !1,
    w = y === "reverse",
    W = F !== "once",
    C = {
      ...u,
      repeat: W ? 1 / 0 : 0,
      repeatType: F === "mirror" ? "reverse" : F,
      repeatDelay: W ? T : 0,
    },
    [_, M] = ne(null),
    [d, k] = ne(!1),
    [A, U] = ne(null),
    [P, j] = ne(null),
    ee = R(null),
    z = qe(ee, { once: !v && !W, amount: "some" }),
    Q = fr(0),
    [H, X] = ne(1),
    [Z, B] = ne({ horizontal: 0, vertical: 0 }),
    [N, ie] = ne({ width: 0, height: 0 }),
    Y = R(null),
    fe = r === "svg" ? !!_ : G,
    xe = () => {
      O ||
        (P && P.stop(),
        j(
          et(0, 1, {
            ...C,
            onUpdate: (re) => {
              Q.set(re);
            },
          })
        ));
    };
  E(() => {
    async function re() {
      if (r !== "svg") return;
      k(!0), U(null), M(null);
      let $ = o === "image" ? i?.src : f;
      if (!$) {
        k(!1);
        return;
      }
      let se = await Yt($);
      if (!se) {
        U(!0), k(!1);
        return;
      }
      M(se), k(!1);
    }
    re();
  }, [r, o, o === "image" ? i?.src : f]),
    E(
      () => (
        S === "appear" && xe(),
        () => {
          P && P.stop();
        }
      ),
      [S, fe]
    ),
    E(() => {
      S === "layerInView" && (z && fe ? xe() : (P && P.stop(), Q.set(0)));
    }, [z, S, fe]),
    E(() => {
      if (!O || r !== "layer" || !G) return;
      let re = () => {
        let $ = Y.current?.querySelector("div:has(> svg)");
        if (!$) {
          requestAnimationFrame(re);
          return;
        }
        ie({ width: $.offsetWidth, height: $.offsetHeight });
      };
      requestAnimationFrame(re);
    }, [O, r, G]),
    E(() => {
      if (!O || r !== "layer" || !G || !Y.current) return;
      let re = Y.current,
        $ = () => {
          let te = re.offsetWidth,
            de = re.offsetHeight,
            le = 1,
            he = { horizontal: 0, vertical: 0 };
          m?.width && m?.height
            ? N.width &&
              N.height &&
              (le = Math.min(te / N.width, de / N.height))
            : m?.width
            ? N.width &&
              ((le = te / N.width), (he.vertical = (de * le - de) / 2))
            : m?.height &&
              N.height &&
              ((le = de / N.height), (he.horizontal = (te * le - te) / 2)),
            X(le),
            B(he);
        },
        se = new ResizeObserver($);
      return (
        se.observe(re),
        $(),
        () => {
          se.disconnect();
        }
      );
    }, [O, r, G, N.width, N.height, m?.width, m?.height]);
  let oe = null,
    ye = null,
    Te = "",
    Ae = 0,
    Pe = 0,
    Ne = 100 + s + s,
    je = s,
    Ve = J(() => {
      if (r !== "svg" || !_ || d) return null;
      let $ = new DOMParser().parseFromString(_, "image/svg+xml"),
        se = $.querySelector("svg"),
        te = $.querySelector("path");
      if (!se || !te) return null;
      let de = parseFloat(se.getAttribute("width") || "100"),
        le = parseFloat(se.getAttribute("height") || "100"),
        he = se.getAttribute("viewBox") || `0 0 ${de} ${le}`,
        Re = te.getAttribute("d") || "",
        cr = te.getAttribute("stroke") || "transparent",
        Qe = te.getAttribute("stroke-width") || "1",
        wr = te.getAttribute("stroke-linecap") || "round",
        br = te.getAttribute("stroke-linejoin") || "round";
      return {
        width: de,
        height: le,
        viewBox: he,
        pathD: Re,
        stroke: cr,
        strokeWidth: Qe,
        strokeLinecap: wr,
        strokeLinejoin: br,
      };
    }, [r, _, d]),
    K = J(() => {
      if (r !== "layer" || !G || O) return null;
      let re = Ar(t),
        $ = Ar(re?.props?.svg);
      if (!$) return null;
      let se = $.match(/[\w-]+="[^"]*"/g),
        te,
        de,
        le,
        he,
        Re;
      for (let Le of se)
        Le.startsWith("d=") && (te = er(Le)),
          Le.startsWith("stroke=") && (de = er(Le)),
          Le.startsWith("stroke-width=") && (le = er(Le)),
          Le.startsWith("stroke-linecap=") && (he = er(Le)),
          Le.startsWith("stroke-linejoin=") && (Re = er(Le));
      let Qe = $.split("viewBox=")[1]
          .split(">")[0]
          .replace(/^"(.+(?="$))"$/, "$1"),
        wr = parseFloat(Qe.split(" ")[2]),
        br = parseFloat(Qe.split(" ")[3]);
      return {
        pathD: te,
        stroke: de,
        strokeWidth: le,
        strokeLinecap: he,
        strokeLinejoin: Re,
        viewBox: Qe,
        viewBoxWidth: wr,
        viewBoxHeight: br,
      };
    }, [r, t, G, O]),
    sr = kr(Q, (re) => {
      let $ = r === "svg" ? Ve?.strokeLinecap : K?.strokeLinecap;
      return $ === "round" || $ === "square" ? Jt(re) : 1;
    }),
    lr = kr(Q, [0, 1], w ? [je, Ne] : [Ne, je]);
  if (r === "svg") {
    if (!d && _ && Ve) {
      let {
        width: re,
        height: $,
        viewBox: se,
        pathD: te,
        stroke: de,
        strokeWidth: le,
        strokeLinecap: he,
        strokeLinejoin: Re,
      } = Ve;
      (Ae = re),
        (Pe = $),
        (Te = se),
        (ye = [
          e("path", {
            d: te,
            stroke: g || de,
            strokeWidth: le,
            strokeLinejoin: Re,
            strokeLinecap: he,
            fill: "transparent",
          }),
          e(c.path, {
            style: { strokeDashoffset: lr },
            strokeDasharray: `${s} 100`,
            d: te,
            stroke: h,
            strokeWidth: le,
            strokeLinejoin: Re,
            strokeLinecap: he,
            fill: "transparent",
            pathLength: 100,
            opacity: sr,
          }),
        ]);
    }
  } else if (G) {
    if (O) oe = Ar(t);
    else if (K) {
      let {
        pathD: re,
        stroke: $,
        strokeWidth: se,
        strokeLinecap: te,
        strokeLinejoin: de,
        viewBox: le,
        viewBoxWidth: he,
        viewBoxHeight: Re,
      } = K;
      (Te = le),
        (Ae = he),
        (Pe = Re),
        (ye = [
          e("path", {
            d: re,
            stroke: $,
            strokeWidth: se,
            strokeLinejoin: de,
            strokeLinecap: te,
            fill: "transparent",
          }),
          e(c.path, {
            style: { strokeDashoffset: lr },
            strokeDasharray: `${s} 100`,
            d: re,
            stroke: h,
            strokeWidth: se,
            strokeLinejoin: de,
            strokeLinecap: te,
            fill: "transparent",
            pathLength: 100,
            opacity: sr,
          }),
        ]);
    }
  }
  return (
    oe &&
      O &&
      (oe = Cr(oe, {
        style: {
          transform: `scale(${H})`,
          transformOrigin: "center",
          ...oe.props.style,
        },
      })),
    oe || ye
      ? e("div", {
          style: {
            display: "flex",
            placeContent: "center",
            placeItems: "center",
            backgroundColor: "transparent",
            overflow: "hidden",
            position: "relative",
            paddingLeft: Z.horizontal,
            paddingRight: Z.horizontal,
            paddingTop: Z.vertical,
            paddingBottom: Z.vertical,
            ...m,
          },
          children: e("div", {
            "data-tag-here": !0,
            ref: Y,
            style: {
              display: "flex",
              placeContent: "center",
              placeItems: "center",
              backgroundColor: "transparent",
              position: "relative",
              ...m,
            },
            children:
              oe ||
              e("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: Te,
                style: {
                  width: m?.width ?? (m?.height ? "auto" : Ae),
                  height: m?.height ?? (m?.width ? "auto" : Pe),
                },
                children: ye,
              }),
          }),
        })
      : (r === "svg" && !d && !_ && !(o === "image" ? i?.src : f)) ||
        (r === "layer" && !G)
      ? e("div", {
          ref: ee,
          style: m,
          children: e(ct, {
            style: m,
            title: A ? "Error loading SVG" : "SVG Path Shimmer",
            subtitle: A
              ? "Invalid SVG file. Please provide a valid SVG."
              : "Connect a graphic layer using the handle or upload an SVG file.",
          }),
        })
      : e("div", { ref: ee, style: m })
  );
}
Me.displayName = "SVG Path Shimmer";
ae(Me, {
  mode: {
    type: l.Enum,
    defaultValue: "layer",
    options: ["layer", "svg"],
    optionTitles: ["Graphic", "SVG"],
    displaySegmentedControl: !0,
  },
  layer: {
    type: l.ComponentInstance,
    description: "Select a Graphic layer",
    hidden: (r) => r.mode !== "layer",
  },
  svgType: {
    type: l.Enum,
    defaultValue: "image",
    options: ["image", "file"],
    optionTitles: ["Image", "File"],
    displaySegmentedControl: !0,
    title: "SVG Type",
    hidden: (r) => r.mode !== "svg",
  },
  svgImage: {
    type: l.ResponsiveImage,
    title: "SVG",
    description: "Must be an SVG file",
    hidden: (r) => r.mode !== "svg" || r.svgType !== "image",
  },
  svgFile: {
    type: l.File,
    allowedFileTypes: ["svg"],
    title: "SVG",
    description: "Must be an SVG file",
    hidden: (r) => r.mode !== "svg" || r.svgType !== "file",
  },
  baseColor: {
    type: l.Color,
    optional: !0,
    title: "Color",
    hidden: (r) => r.mode !== "svg",
  },
  shimmerColor: { type: l.Color, title: "Shimmer", defaultValue: "#0099FF" },
  length: {
    type: l.Number,
    defaultValue: 20,
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
  },
  transition: {
    type: l.Transition,
    defaultValue: { type: "tween", ease: [0, 0, 1, 1], duration: 2, delay: 0 },
  },
  trigger: {
    type: l.Enum,
    defaultValue: "appear",
    options: ["appear", "layerInView"],
    optionTitles: ["Appear", "Layer in View"],
    displaySegmentedControl: !0,
    segmentedControlDirection: "vertical",
  },
  loopMode: {
    type: l.Enum,
    defaultValue: "loop",
    options: ["loop", "mirror", "once"],
    optionTitles: ["Loop", "Mirror", "Once"],
    displaySegmentedControl: !0,
    title: "Animation",
  },
  loopDelay: {
    type: l.Number,
    defaultValue: 0,
    min: 0,
    max: 60,
    step: 0.1,
    hidden: (r) => r.loopMode === "once",
  },
  replay: {
    type: l.Boolean,
    defaultValue: !0,
    hidden: (r) => r.trigger !== "layerInView" || r.loopMode !== "once",
  },
  direction: {
    type: l.Enum,
    defaultValue: "default",
    options: ["default", "reverse"],
    optionTitles: ["Default", "Reverse"],
    displaySegmentedControl: !0,
    description:
      "More components at [Framer University](https://frameruni.link/cc).",
  },
});
function Ar(r) {
  let t;
  return (
    Rr.map(r, (o) => {
      t === void 0 && (t = o);
    }),
    t
  );
}
function er(r) {
  return r.split("=")[1].replace(/['"]+/g, "");
}
async function Yt(r) {
  try {
    let o = await (await fetch(r)).text();
    return !o.includes("<svg") || !o.includes("</svg>") ? null : o;
  } catch (t) {
    return console.error("Error loading SVG:", t), null;
  }
}
function Jt(r) {
  if (r < 0 || r > 1) return 0;
  let t = 0.01,
    o = 1 - t;
  return r <= t ? r / t : r >= o ? (1 - r) / t : 1;
}
var dt = {
    position: "relative",
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  Qt = {
    ...dt,
    borderRadius: 6,
    background: "rgba(136, 85, 255, 0.3)",
    color: "#85F",
    border: "1px dashed #85F",
    flexDirection: "column",
  },
  Pr = {
    onClick: { type: l.EventHandler },
    onMouseEnter: { type: l.EventHandler },
    onMouseLeave: { type: l.EventHandler },
  },
  Kt = {
    type: l.Number,
    title: "Font Size",
    min: 2,
    max: 200,
    step: 1,
    displayStepper: !0,
  },
  $t = {
    font: {
      type: l.Boolean,
      title: "Font",
      defaultValue: !1,
      disabledTitle: "Default",
      enabledTitle: "Custom",
    },
    fontFamily: {
      type: l.String,
      title: "Family",
      placeholder: "Inter",
      hidden: ({ font: r }) => !r,
    },
    fontWeight: {
      type: l.Enum,
      title: "Weight",
      options: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      optionTitles: [
        "Thin",
        "Extra-light",
        "Light",
        "Regular",
        "Medium",
        "Semi-bold",
        "Bold",
        "Extra-bold",
        "Black",
      ],
      hidden: ({ font: r }) => !r,
    },
  };
function Lr(r, t) {
  return pt(!0, r, t);
}
function Ur(r, t) {
  return pt(!1, r, t);
}
function pt(r, t, o = !0) {
  let i = dr();
  E(() => {
    o && i === r && t();
  }, [i]);
}
var ea = () => {
    if (typeof D < "u") {
      let r = D.userAgent.toLowerCase();
      return (
        (r.indexOf("safari") > -1 ||
          r.indexOf("framermobile") > -1 ||
          r.indexOf("framerx") > -1) &&
        r.indexOf("chrome") < 0
      );
    } else return !1;
  },
  Or = () => J(() => ea(), []);
function Br() {
  return J(() => me.current(), []);
}
function Er() {
  return J(() => me.current() === me.canvas, []);
}
function Mr(r) {
  let {
    borderRadius: t,
    isMixedBorderRadius: o,
    topLeftRadius: i,
    topRightRadius: f,
    bottomRightRadius: g,
    bottomLeftRadius: h,
  } = r;
  return J(
    () => (o ? `${i}px ${f}px ${g}px ${h}px` : `${t}px`),
    [t, o, i, f, g, h]
  );
}
var Dr = {
  borderRadius: {
    title: "Radius",
    type: l.FusedNumber,
    toggleKey: "isMixedBorderRadius",
    toggleTitles: ["Radius", "Radius per corner"],
    valueKeys: [
      "topLeftRadius",
      "topRightRadius",
      "bottomRightRadius",
      "bottomLeftRadius",
    ],
    valueLabels: ["TL", "TR", "BR", "BL"],
    min: 0,
  },
};
var aa = {
  padding: {
    type: l.FusedNumber,
    toggleKey: "paddingPerSide",
    toggleTitles: ["Padding", "Padding per side"],
    valueKeys: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
    valueLabels: ["T", "R", "B", "L"],
    min: 0,
    title: "Padding",
  },
};
var gt;
(function (r) {
  (r.Fill = "fill"),
    (r.Contain = "contain"),
    (r.Cover = "cover"),
    (r.None = "none"),
    (r.ScaleDown = "scale-down");
})(gt || (gt = {}));
var ut;
(function (r) {
  (r.Video = "Upload"), (r.Url = "URL");
})(ut || (ut = {}));
var na = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4";
function oa(r) {
  let {
    width: t,
    height: o,
    topLeft: i,
    topRight: f,
    bottomRight: g,
    bottomLeft: h,
    id: s,
    children: u,
    ...y
  } = r;
  return y;
}
function Je(r) {
  let t = oa(r);
  return e(la, { ...t });
}
function ia(r) {
  let t = dr(),
    o = R(!1),
    i = R(!1),
    f = ze((s) => {
      if (!r.current) return;
      let u = (s === 1 ? 0.999 : s) * r.current.duration,
        y = Math.abs(r.current.currentTime - u) < 0.1;
      r.current.duration > 0 && !y && (r.current.currentTime = u);
    }, []),
    g = ze(() => {
      let s = r.current;
      if (!s) return;
      (s.preload = "auto"),
        !(
          s.currentTime > 0 &&
          s.onplaying &&
          !s.paused &&
          !s.ended &&
          s.readyState >= s.HAVE_CURRENT_DATA
        ) &&
          s &&
          !o.current &&
          t &&
          ((o.current = !0),
          (i.current = !0),
          s
            .play()
            .catch((y) => {})
            .finally(() => (o.current = !1)));
    }, []),
    h = ze(() => {
      !r.current || o.current || (r.current.pause(), (i.current = !1));
    }, []);
  return { play: g, pause: h, setProgress: f, isPlaying: i };
}
function sa({
  playingProp: r,
  muted: t,
  loop: o,
  playsinline: i,
  controls: f,
}) {
  let [g] = ne(() => r),
    [h, s] = ne(!1);
  r !== g && !h && s(!0);
  let u = g && t && o && i && !f && !h,
    y;
  return (
    u ? (y = "on-viewport") : g ? (y = "on-mount") : (y = "no-autoplay"), y
  );
}
var la = mr(function (t) {
  let {
      srcType: o = "URL",
      srcUrl: i,
      srcFile: f = "",
      posterEnabled: g = !1,
      controls: h = !1,
      playing: s = !0,
      loop: u = !0,
      muted: y = !0,
      playsinline: F = !0,
      restartOnEnter: T = !1,
      objectFit: S = "cover",
      backgroundColor: v = "rgba(0,0,0,0)",
      radius: m = 0,
      volume: O = 25,
      startTime: G = 0,
      poster: w,
      playing: W,
      progress: C,
      onSeeked: _,
      onPause: M,
      onPlay: d,
      onEnd: k,
      onClick: A,
      onMouseEnter: U,
      onMouseLeave: P,
      onMouseDown: j,
      onMouseUp: ee,
    } = t,
    z = R(),
    Q = Or(),
    H = R(null),
    X = R(null),
    Z = Er(),
    B = Br(),
    N = Z || B === me.export,
    ie = Mr(t),
    Y = N
      ? "no-autoplay"
      : sa({ playingProp: W, muted: y, loop: u, playsinline: F, controls: h }),
    fe = N ? !0 : qe(z),
    xe = N ? !1 : qe(z, { margin: "10%", once: !0 }),
    oe = G === 100 ? 99.9 : G,
    { play: ye, pause: Te, setProgress: Ae, isPlaying: Pe } = ia(z);
  E(() => {
    N || (Y !== "on-viewport" && (W ? ye() : Te()));
  }, [Y, W]),
    E(() => {
      N ||
        (fe && W && Y !== "no-autoplay" && ye(), Y === "on-viewport" && Te());
    }, [Y, fe, W]),
    E(() => {
      !Z || w || g || oe || !z.current || (z.current.currentTime = 0.01);
    }, [g, w, oe]);
  let Ne = R(!1);
  E(() => {
    if (!Ne.current) {
      Ne.current = !0;
      return;
    }
    let K = Sr(C) ? C.get() : (C ?? 0) * 0.01;
    Ae((K ?? 0) || (oe ?? 0) / 100);
  }, [oe, f, i, C]),
    E(() => {
      if (Sr(C)) return C.on("change", (K) => Ae(K));
    }, [C]),
    Lr(() => {
      H.current !== null && z.current && ((!X && u) || !H.current) && ye();
    }),
    Ur(() => {
      z.current &&
        ((X.current = z.current.ended), (H.current = z.current.paused), Te());
    });
  let je = J(() => {
    let K = "";
    if (o === "URL") return i + K;
    if (o === "Upload") return f + K;
  }, [o, f, i, oe]);
  E(() => {
    Q && z.current && Y === "on-mount" && setTimeout(() => ye(), 50);
  }, []),
    E(() => {
      z.current && !y && (z.current.volume = (O ?? 0) / 100);
    }, [O]);
  let Ve = () => {
    let K = z.current;
    K &&
      (K.currentTime < 0.3 && oe > 0 && Ae((oe ?? 0) * 0.01),
      (Pe.current || Y === "on-mount" || (W && Y === "on-viewport" && fe)) &&
        ye());
  };
  return e("video", {
    onClick: A,
    onMouseEnter: U,
    onMouseLeave: P,
    onMouseDown: j,
    onMouseUp: ee,
    src: je,
    loop: u,
    ref: z,
    onSeeked: (K) => _?.(K),
    onPause: (K) => M?.(K),
    onPlay: (K) => d?.(K),
    onEnded: (K) => k?.(K),
    autoPlay:
      Pe.current || Y === "on-mount" || (W && Y === "on-viewport" && fe),
    preload: Pe.current
      ? "auto"
      : N && !w
      ? "metadata"
      : Y !== "on-mount" && !xe
      ? "none"
      : "metadata",
    poster:
      g && !f && i === na
        ? "https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg"
        : g && w
        ? w
        : void 0,
    onLoadedData: Ve,
    controls: h,
    muted: N ? !0 : y,
    playsInline: F,
    style: {
      cursor: A ? "pointer" : "auto",
      width: "100%",
      height: "100%",
      borderRadius: ie,
      display: "block",
      objectFit: S,
      backgroundColor: v,
      objectPosition: "50% 50%",
    },
  });
});
Je.displayName = "Video";
function ca(r) {
  return r.charAt(0).toUpperCase() + r.slice(1);
}
function ma(r) {
  return (r.match(/[A-Z]{2,}|[A-Z][a-z]+|[a-z]+|[A-Z]|\d+/gu) || [])
    .map(ca)
    .join(" ");
}
var xt = ["cover", "fill", "contain", "scale-down", "none"];
ae(Je, {
  srcType: {
    type: l.Enum,
    displaySegmentedControl: !0,
    title: "Source",
    options: ["URL", "Upload"],
  },
  srcUrl: {
    type: l.String,
    title: "URL",
    defaultValue:
      "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
    hidden(r) {
      return r.srcType === "Upload";
    },
  },
  srcFile: {
    type: l.File,
    title: "File",
    allowedFileTypes: ["mp4", "webm"],
    hidden(r) {
      return r.srcType === "URL";
    },
  },
  playing: {
    type: l.Boolean,
    title: "Playing",
    enabledTitle: "Yes",
    disabledTitle: "No",
  },
  ...Dr,
  posterEnabled: {
    type: l.Boolean,
    title: "Poster",
    enabledTitle: "Yes",
    disabledTitle: "No",
  },
  poster: {
    type: l.Image,
    title: "Image",
    hidden: ({ posterEnabled: r }) => !r,
    description:
      "We recommend adding a poster. [Learn more](https://www.framer.com/help/articles/how-are-videos-optimized-in-framer/).",
  },
  backgroundColor: {
    type: l.Color,
    title: "Background",
    defaultValue: "rgba(0,0,0,0)",
  },
  startTime: {
    title: "Start Time",
    type: l.Number,
    min: 0,
    max: 100,
    step: 0.1,
    unit: "%",
  },
  loop: {
    type: l.Boolean,
    title: "Loop",
    enabledTitle: "Yes",
    disabledTitle: "No",
  },
  objectFit: {
    type: l.Enum,
    title: "Fit",
    options: xt,
    optionTitles: xt.map(ma),
  },
  controls: {
    type: l.Boolean,
    title: "Controls",
    enabledTitle: "Show",
    disabledTitle: "Hide",
    defaultValue: !1,
  },
  muted: {
    type: l.Boolean,
    title: "Muted",
    enabledTitle: "Yes",
    disabledTitle: "No",
  },
  volume: {
    type: l.Number,
    max: 100,
    min: 0,
    unit: "%",
    hidden: ({ muted: r }) => r,
    defaultValue: 25,
  },
  onEnd: { type: l.EventHandler },
  onSeeked: { type: l.EventHandler },
  onPause: { type: l.EventHandler },
  onPlay: { type: l.EventHandler },
  ...Pr,
});
var fa = {
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
var da = {
    ...fa,
    borderRadius: 6,
    background: "rgba(149, 149, 149, 0.1)",
    border: "1px dashed rgba(149, 149, 149, 0.15)",
    color: "#a5a5a5",
    flexDirection: "column",
  },
  gr = Ce((r, t) => e("div", { style: da, ref: t }));
var Nr,
  yt,
  pa = (r) => (
    Nr ||
      ((Nr = new Map([
        [
          "bold",
          r.createElement(
            r.Fragment,
            null,
            r.createElement("path", {
              d: "M222.14,105.85l-80-80a20,20,0,0,0-28.28,0l-80,80A19.86,19.86,0,0,0,28,120v96a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V164h24v52a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V120A19.86,19.86,0,0,0,222.14,105.85ZM204,204H164V152a12,12,0,0,0-12-12H104a12,12,0,0,0-12,12v52H52V121.65l76-76,76,76Z",
            })
          ),
        ],
        [
          "duotone",
          r.createElement(
            r.Fragment,
            null,
            r.createElement("path", {
              d: "M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z",
              opacity: "0.2",
            }),
            r.createElement("path", {
              d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z",
            })
          ),
        ],
        [
          "fill",
          r.createElement(
            r.Fragment,
            null,
            r.createElement("path", {
              d: "M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z",
            })
          ),
        ],
        [
          "light",
          r.createElement(
            r.Fragment,
            null,
            r.createElement("path", {
              d: "M217.9,110.1l-80-80a14,14,0,0,0-19.8,0l-80,80A13.92,13.92,0,0,0,34,120v96a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V158h36v58a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V120A13.92,13.92,0,0,0,217.9,110.1ZM210,210H158V152a6,6,0,0,0-6-6H104a6,6,0,0,0-6,6v58H46V120a2,2,0,0,1,.58-1.42l80-80a2,2,0,0,1,2.84,0l80,80A2,2,0,0,1,210,120Z",
            })
          ),
        ],
        [
          "regular",
          r.createElement(
            r.Fragment,
            null,
            r.createElement("path", {
              d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z",
            })
          ),
        ],
        [
          "thin",
          r.createElement(
            r.Fragment,
            null,
            r.createElement("path", {
              d: "M216.49,111.51l-80-80a12,12,0,0,0-17,0l-80,80A12,12,0,0,0,36,120v96a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V156h40v60a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V120A12,12,0,0,0,216.49,111.51ZM212,212H156V152a4,4,0,0,0-4-4H104a4,4,0,0,0-4,4v60H44V120a4,4,0,0,1,1.17-2.83l80-80a4,4,0,0,1,5.66,0l80,80A4,4,0,0,1,212,120Z",
            })
          ),
        ],
      ])),
      (yt = r.forwardRef((t, o) =>
        r.createElement("g", { ref: o, ...t }, Nr.get(t.weight))
      ))),
    yt
  );
var vt = pa;
var ur = {
    onClick: { type: l.EventHandler },
    onMouseDown: { type: l.EventHandler },
    onMouseUp: { type: l.EventHandler },
    onMouseEnter: { type: l.EventHandler },
    onMouseLeave: { type: l.EventHandler },
  },
  ha = (r, t) => r.find((o) => o.toLowerCase().includes(t));
function xr(r, t, o = "", i, f) {
  let g = J(() => {
    if (o == null || o?.length === 0) return null;
    let s = o.toLowerCase().replace(/-|\s/g, "");
    var u;
    return (u = f[s]) !== null && u !== void 0 ? u : ha(r, s);
  }, [i, o]);
  return t ? i : g;
}
var Vr = [
    "Acorn",
    "AddressBook",
    "AddressBookTabs",
    "AirTrafficControl",
    "Airplane",
    "AirplaneInFlight",
    "AirplaneLanding",
    "AirplaneTakeoff",
    "AirplaneTaxiing",
    "AirplaneTilt",
    "Airplay",
    "Alarm",
    "Alien",
    "AlignBottom",
    "AlignBottomSimple",
    "AlignCenterVertical",
    "AlignLeft",
    "AlignLeftSimple",
    "AlignRight",
    "AlignRightSimple",
    "AlignTop",
    "AlignTopSimple",
    "AmazonLogo",
    "Ambulance",
    "Anchor",
    "AnchorSimple",
    "AndroidLogo",
    "Angle",
    "AngularLogo",
    "Aperture",
    "AppStoreLogo",
    "AppWindow",
    "AppleLogo",
    "ApplePodcastsLogo",
    "ApproximateEquals",
    "Archive",
    "ArchiveBox",
    "ArchiveTray",
    "Armchair",
    "ArrowArcLeft",
    "ArrowArcRight",
    "ArrowBendDownLeft",
    "ArrowBendDownRight",
    "ArrowBendLeftDown",
    "ArrowBendLeftUp",
    "ArrowBendRightDown",
    "ArrowBendRightUp",
    "ArrowBendUpLeft",
    "ArrowBendUpRight",
    "ArrowCircleDown",
    "ArrowCircleDownLeft",
    "ArrowCircleDownRight",
    "ArrowCircleLeft",
    "ArrowCircleRight",
    "ArrowCircleUp",
    "ArrowCircleUpLeft",
    "ArrowCircleUpRight",
    "ArrowClockwise",
    "ArrowDown",
    "ArrowDownLeft",
    "ArrowDownRight",
    "ArrowElbowDownLeft",
    "ArrowElbowDownRight",
    "ArrowElbowLeft",
    "ArrowElbowLeftDown",
    "ArrowElbowLeftUp",
    "ArrowElbowRight",
    "ArrowElbowRightDown",
    "ArrowElbowRightUp",
    "ArrowElbowUpLeft",
    "ArrowElbowUpRight",
    "ArrowFatDown",
    "ArrowFatLeft",
    "ArrowFatLineDown",
    "ArrowFatLineLeft",
    "ArrowFatLineRight",
    "ArrowFatLineUp",
    "ArrowFatLinesDown",
    "ArrowFatLinesLeft",
    "ArrowFatLinesRight",
    "ArrowFatLinesUp",
    "ArrowFatRight",
    "ArrowFatUp",
    "ArrowLeft",
    "ArrowLineDown",
    "ArrowLineDownLeft",
    "ArrowLineDownRight",
    "ArrowLineLeft",
    "ArrowLineRight",
    "ArrowLineUp",
    "ArrowLineUpLeft",
    "ArrowLineUpRight",
    "ArrowRight",
    "ArrowSquareDown",
    "ArrowSquareDownLeft",
    "ArrowSquareDownRight",
    "ArrowSquareIn",
    "ArrowSquareLeft",
    "ArrowSquareOut",
    "ArrowSquareRight",
    "ArrowSquareUp",
    "ArrowSquareUpLeft",
    "ArrowSquareUpRight",
    "ArrowUDownLeft",
    "ArrowUDownRight",
    "ArrowULeftDown",
    "ArrowULeftUp",
    "ArrowURightDown",
    "ArrowURightUp",
    "ArrowUUpLeft",
    "ArrowUUpRight",
    "ArrowUp",
    "ArrowUpLeft",
    "ArrowUpRight",
    "ArrowsClockwise",
    "ArrowsDownUp",
    "ArrowsHorizontal",
    "ArrowsIn",
    "ArrowsInCardinal",
    "ArrowsInLineVertical",
    "ArrowsInSimple",
    "ArrowsLeftRight",
    "ArrowsMerge",
    "ArrowsOut",
    "ArrowsOutCardinal",
    "ArrowsOutSimple",
    "ArrowsSplit",
    "ArrowsVertical",
    "Article",
    "ArticleMedium",
    "ArticleNyTimes",
    "Asclepius",
    "Asterisk",
    "AsteriskSimple",
    "At",
    "Atom",
    "Avocado",
    "Axe",
    "Baby",
    "BabyCarriage",
    "Backpack",
    "Backspace",
    "Bag",
    "BagSimple",
    "Balloon",
    "Bandaids",
    "Bank",
    "Barbell",
    "Barcode",
    "Barn",
    "Barricade",
    "Baseball",
    "BaseballCap",
    "BaseballHelmet",
    "Basket",
    "Basketball",
    "Bathtub",
    "BatteryCharging",
    "BatteryEmpty",
    "BatteryFull",
    "BatteryHigh",
    "BatteryLow",
    "BatteryMedium",
    "BatteryPlus",
    "BatteryPlusVertical",
    "BatteryVerticalEmpty",
    "BatteryVerticalFull",
    "BatteryVerticalHigh",
    "BatteryVerticalLow",
    "BatteryWarning",
    "BeachBall",
    "Beanie",
    "Bed",
    "BeerBottle",
    "BeerStein",
    "BehanceLogo",
    "Bell",
    "BellRinging",
    "BellSimple",
    "BellSimpleRinging",
    "BellSimpleSlash",
    "BellSimpleZ",
    "BellSlash",
    "BellZ",
    "Belt",
    "BezierCurve",
    "Bicycle",
    "Binary",
    "Binoculars",
    "Biohazard",
    "Bird",
    "Blueprint",
    "Bluetooth",
    "BluetoothConnected",
    "BluetoothSlash",
    "BluetoothX",
    "Boat",
    "Bomb",
    "Bone",
    "Book",
    "BookBookmark",
    "BookOpen",
    "BookOpenText",
    "BookOpenUser",
    "BookUser",
    "Bookmark",
    "BookmarkSimple",
    "Bookmarks",
    "BookmarksSimple",
    "Books",
    "Boot",
    "Boules",
    "BoundingBox",
    "BowlFood",
    "BowlSteam",
    "BowlingBall",
    "BoxArrowDown",
    "BoxArrowUp",
    "BoxingGlove",
    "BracketsAngle",
    "BracketsCurly",
    "BracketsRound",
    "BracketsSquare",
    "Brain",
    "Brandy",
    "Bread",
    "Bridge",
    "Briefcase",
    "BriefcaseMetal",
    "Broadcast",
    "Broom",
    "Browser",
    "Browsers",
    "Bug",
    "BugBeetle",
    "BugDroid",
    "Building",
    "BuildingApartment",
    "BuildingOffice",
    "Buildings",
    "Bulldozer",
    "Bus",
    "Butterfly",
    "CableCar",
    "Cactus",
    "Cake",
    "Calculator",
    "Calendar",
    "CalendarBlank",
    "CalendarCheck",
    "CalendarDot",
    "CalendarDots",
    "CalendarHeart",
    "CalendarMinus",
    "CalendarPlus",
    "CalendarSlash",
    "CalendarStar",
    "CalendarX",
    "CallBell",
    "Camera",
    "CameraPlus",
    "CameraRotate",
    "CameraSlash",
    "Campfire",
    "Car",
    "CarBattery",
    "CarProfile",
    "CarSimple",
    "Cardholder",
    "Cards",
    "CardsThree",
    "CaretCircleDoubleUp",
    "CaretCircleDown",
    "CaretCircleLeft",
    "CaretCircleRight",
    "CaretCircleUp",
    "CaretCircleUpDown",
    "CaretDoubleDown",
    "CaretDoubleLeft",
    "CaretDoubleRight",
    "CaretDoubleUp",
    "CaretDown",
    "CaretLeft",
    "CaretLineDown",
    "CaretLineLeft",
    "CaretLineRight",
    "CaretLineUp",
    "CaretRight",
    "CaretUp",
    "CaretUpDown",
    "Carrot",
    "CashRegister",
    "CassetteTape",
    "CastleTurret",
    "Cat",
    "CellSignalFull",
    "CellSignalHigh",
    "CellSignalLow",
    "CellSignalMedium",
    "CellSignalNone",
    "CellSignalSlash",
    "CellSignalX",
    "CellTower",
    "Certificate",
    "Chair",
    "Chalkboard",
    "ChalkboardSimple",
    "ChalkboardTeacher",
    "Champagne",
    "ChargingStation",
    "ChartBar",
    "ChartBarHorizontal",
    "ChartDonut",
    "ChartLine",
    "ChartLineDown",
    "ChartLineUp",
    "ChartPie",
    "ChartPieSlice",
    "ChartPolar",
    "ChartScatter",
    "Chat",
    "ChatCentered",
    "ChatCenteredDots",
    "ChatCenteredSlash",
    "ChatCenteredText",
    "ChatCircle",
    "ChatCircleDots",
    "ChatCircleSlash",
    "ChatCircleText",
    "ChatDots",
    "ChatSlash",
    "ChatTeardrop",
    "ChatTeardropDots",
    "ChatTeardropSlash",
    "ChatTeardropText",
    "ChatText",
    "Chats",
    "ChatsCircle",
    "ChatsTeardrop",
    "Check",
    "CheckCircle",
    "CheckFat",
    "CheckSquare",
    "CheckSquareOffset",
    "Checkerboard",
    "Checks",
    "Cheers",
    "Cheese",
    "ChefHat",
    "Cherries",
    "Church",
    "Cigarette",
    "CigaretteSlash",
    "Circle",
    "CircleDashed",
    "CircleHalf",
    "CircleHalfTilt",
    "CircleNotch",
    "CirclesFour",
    "CirclesThree",
    "CirclesThreePlus",
    "Circuitry",
    "City",
    "Clipboard",
    "ClipboardText",
    "Clock",
    "ClockAfternoon",
    "ClockClockwise",
    "ClockCountdown",
    "ClockUser",
    "ClosedCaptioning",
    "Cloud",
    "CloudArrowDown",
    "CloudArrowUp",
    "CloudCheck",
    "CloudFog",
    "CloudLightning",
    "CloudMoon",
    "CloudRain",
    "CloudSlash",
    "CloudSnow",
    "CloudSun",
    "CloudWarning",
    "CloudX",
    "Clover",
    "Club",
    "CoatHanger",
    "CodaLogo",
    "Code",
    "CodeBlock",
    "CodeSimple",
    "CodepenLogo",
    "CodesandboxLogo",
    "Coffee",
    "CoffeeBean",
    "Coin",
    "CoinVertical",
    "Coins",
    "Columns",
    "ColumnsPlusLeft",
    "ColumnsPlusRight",
    "Command",
    "Compass",
    "CompassRose",
    "CompassTool",
    "ComputerTower",
    "Confetti",
    "ContactlessPayment",
    "Control",
    "Cookie",
    "CookingPot",
    "Copy",
    "CopySimple",
    "Copyleft",
    "Copyright",
    "CornersIn",
    "CornersOut",
    "Couch",
    "CourtBasketball",
    "Cow",
    "CowboyHat",
    "Cpu",
    "Crane",
    "CraneTower",
    "CreditCard",
    "Cricket",
    "Crop",
    "Cross",
    "Crosshair",
    "CrosshairSimple",
    "Crown",
    "CrownCross",
    "CrownSimple",
    "Cube",
    "CubeFocus",
    "CubeTransparent",
    "CurrencyBtc",
    "CurrencyCircleDollar",
    "CurrencyCny",
    "CurrencyDollar",
    "CurrencyDollarSimple",
    "CurrencyEth",
    "CurrencyEur",
    "CurrencyGbp",
    "CurrencyInr",
    "CurrencyJpy",
    "CurrencyKrw",
    "CurrencyKzt",
    "CurrencyNgn",
    "CurrencyRub",
    "Cursor",
    "CursorClick",
    "CursorText",
    "Cylinder",
    "Database",
    "Desk",
    "Desktop",
    "DesktopTower",
    "Detective",
    "DevToLogo",
    "DeviceMobile",
    "DeviceMobileCamera",
    "DeviceMobileSlash",
    "DeviceMobileSpeaker",
    "DeviceRotate",
    "DeviceTablet",
    "DeviceTabletCamera",
    "DeviceTabletSpeaker",
    "Devices",
    "Diamond",
    "DiamondsFour",
    "DiceFive",
    "DiceFour",
    "DiceOne",
    "DiceSix",
    "DiceThree",
    "DiceTwo",
    "Disc",
    "DiscoBall",
    "DiscordLogo",
    "Divide",
    "Dna",
    "Dog",
    "Door",
    "DoorOpen",
    "Dot",
    "DotOutline",
    "DotsNine",
    "DotsSix",
    "DotsSixVertical",
    "DotsThree",
    "DotsThreeCircle",
    "DotsThreeOutline",
    "DotsThreeVertical",
    "Download",
    "DownloadSimple",
    "Dress",
    "Dresser",
    "DribbbleLogo",
    "Drone",
    "Drop",
    "DropHalf",
    "DropHalfBottom",
    "DropSimple",
    "DropSlash",
    "DropboxLogo",
    "Ear",
    "EarSlash",
    "Egg",
    "EggCrack",
    "Eject",
    "EjectSimple",
    "Elevator",
    "Empty",
    "Engine",
    "Envelope",
    "EnvelopeOpen",
    "EnvelopeSimple",
    "EnvelopeSimpleOpen",
    "Equalizer",
    "Equals",
    "Eraser",
    "EscalatorDown",
    "EscalatorUp",
    "Exam",
    "ExclamationMark",
    "Exclude",
    "ExcludeSquare",
    "Export",
    "Eye",
    "EyeClosed",
    "EyeSlash",
    "Eyedropper",
    "EyedropperSample",
    "Eyeglasses",
    "Eyes",
    "FaceMask",
    "FacebookLogo",
    "Factory",
    "Faders",
    "FadersHorizontal",
    "FalloutShelter",
    "Fan",
    "Farm",
    "FastForward",
    "FastForwardCircle",
    "Feather",
    "FediverseLogo",
    "FigmaLogo",
    "File",
    "FileArchive",
    "FileArrowDown",
    "FileArrowUp",
    "FileAudio",
    "FileC",
    "FileCloud",
    "FileCode",
    "FileCpp",
    "FileCss",
    "FileCsv",
    "FileDashed",
    "FileDoc",
    "FileHtml",
    "FileImage",
    "FileIni",
    "FileJpg",
    "FileJs",
    "FileJsx",
    "FileLock",
    "FileMagnifyingGlass",
    "FileMd",
    "FileMinus",
    "FilePdf",
    "FilePlus",
    "FilePng",
    "FilePpt",
    "FilePy",
    "FileRs",
    "FileSql",
    "FileSvg",
    "FileText",
    "FileTs",
    "FileTsx",
    "FileTxt",
    "FileVideo",
    "FileVue",
    "FileX",
    "FileXls",
    "FileZip",
    "Files",
    "FilmReel",
    "FilmScript",
    "FilmSlate",
    "FilmStrip",
    "Fingerprint",
    "FingerprintSimple",
    "FinnTheHuman",
    "Fire",
    "FireExtinguisher",
    "FireSimple",
    "FireTruck",
    "FirstAid",
    "FirstAidKit",
    "Fish",
    "FishSimple",
    "Flag",
    "FlagBanner",
    "FlagBannerFold",
    "FlagCheckered",
    "FlagPennant",
    "Flame",
    "Flashlight",
    "Flask",
    "FlipHorizontal",
    "FlipVertical",
    "FloppyDisk",
    "FloppyDiskBack",
    "FlowArrow",
    "Flower",
    "FlowerLotus",
    "FlowerTulip",
    "FlyingSaucer",
    "Folder",
    "FolderDashed",
    "FolderLock",
    "FolderMinus",
    "FolderNotch",
    "FolderNotchMinus",
    "FolderNotchOpen",
    "FolderNotchPlus",
    "FolderOpen",
    "FolderPlus",
    "FolderSimple",
    "FolderSimpleDashed",
    "FolderSimpleLock",
    "FolderSimpleMinus",
    "FolderSimplePlus",
    "FolderSimpleStar",
    "FolderSimpleUser",
    "FolderStar",
    "FolderUser",
    "Folders",
    "Football",
    "FootballHelmet",
    "Footprints",
    "ForkKnife",
    "FourK",
    "FrameCorners",
    "FramerLogo",
    "Function",
    "Funnel",
    "FunnelSimple",
    "FunnelSimpleX",
    "FunnelX",
    "GameController",
    "Garage",
    "GasCan",
    "GasPump",
    "Gauge",
    "Gavel",
    "Gear",
    "GearFine",
    "GearSix",
    "GenderFemale",
    "GenderIntersex",
    "GenderMale",
    "GenderNeuter",
    "GenderNonbinary",
    "GenderTransgender",
    "Ghost",
    "Gif",
    "Gift",
    "GitBranch",
    "GitCommit",
    "GitDiff",
    "GitFork",
    "GitMerge",
    "GitPullRequest",
    "GithubLogo",
    "GitlabLogo",
    "GitlabLogoSimple",
    "Globe",
    "GlobeHemisphereEast",
    "GlobeHemisphereWest",
    "GlobeSimple",
    "GlobeSimpleX",
    "GlobeStand",
    "GlobeX",
    "Goggles",
    "Golf",
    "GoodreadsLogo",
    "GoogleCardboardLogo",
    "GoogleChromeLogo",
    "GoogleDriveLogo",
    "GoogleLogo",
    "GooglePhotosLogo",
    "GooglePlayLogo",
    "GooglePodcastsLogo",
    "Gps",
    "GpsFix",
    "GpsSlash",
    "Gradient",
    "GraduationCap",
    "Grains",
    "GrainsSlash",
    "Graph",
    "GraphicsCard",
    "GreaterThan",
    "GreaterThanOrEqual",
    "GridFour",
    "GridNine",
    "Guitar",
    "HairDryer",
    "Hamburger",
    "Hammer",
    "Hand",
    "HandArrowDown",
    "HandArrowUp",
    "HandCoins",
    "HandDeposit",
    "HandEye",
    "HandFist",
    "HandGrabbing",
    "HandHeart",
    "HandPalm",
    "HandPeace",
    "HandPointing",
    "HandSoap",
    "HandSwipeLeft",
    "HandSwipeRight",
    "HandTap",
    "HandWaving",
    "HandWithdraw",
    "Handbag",
    "HandbagSimple",
    "HandsClapping",
    "HandsPraying",
    "Handshake",
    "HardDrive",
    "HardDrives",
    "HardHat",
    "Hash",
    "HashStraight",
    "HeadCircuit",
    "Headlights",
    "Headphones",
    "Headset",
    "Heart",
    "HeartBreak",
    "HeartHalf",
    "HeartStraight",
    "HeartStraightBreak",
    "Heartbeat",
    "Hexagon",
    "HighDefinition",
    "HighHeel",
    "Highlighter",
    "HighlighterCircle",
    "Hockey",
    "Hoodie",
    "Horse",
    "Hospital",
    "Hourglass",
    "HourglassHigh",
    "HourglassLow",
    "HourglassMedium",
    "HourglassSimple",
    "HourglassSimpleHigh",
    "HourglassSimpleLow",
    "House",
    "HouseLine",
    "HouseSimple",
    "Hurricane",
    "IceCream",
    "IdentificationBadge",
    "IdentificationCard",
    "Image",
    "ImageBroken",
    "ImageSquare",
    "Images",
    "ImagesSquare",
    "Infinity",
    "Info",
    "InstagramLogo",
    "Intersect",
    "IntersectSquare",
    "IntersectThree",
    "Intersection",
    "Invoice",
    "Island",
    "Jar",
    "JarLabel",
    "Jeep",
    "Joystick",
    "Kanban",
    "Key",
    "KeyReturn",
    "Keyboard",
    "Keyhole",
    "Knife",
    "Ladder",
    "LadderSimple",
    "Lamp",
    "LampPendant",
    "Laptop",
    "Lasso",
    "LastfmLogo",
    "Layout",
    "Leaf",
    "Lectern",
    "Lego",
    "LegoSmiley",
    "LessThan",
    "LessThanOrEqual",
    "LetterCircleH",
    "LetterCircleP",
    "LetterCircleV",
    "Lifebuoy",
    "Lightbulb",
    "LightbulbFilament",
    "Lighthouse",
    "Lightning",
    "LightningA",
    "LightningSlash",
    "LineSegment",
    "LineSegments",
    "LineVertical",
    "Link",
    "LinkBreak",
    "LinkSimple",
    "LinkSimpleBreak",
    "LinkSimpleHorizontal",
    "LinkedinLogo",
    "LinktreeLogo",
    "LinuxLogo",
    "List",
    "ListBullets",
    "ListChecks",
    "ListDashes",
    "ListHeart",
    "ListMagnifyingGlass",
    "ListNumbers",
    "ListPlus",
    "ListStar",
    "Lock",
    "LockKey",
    "LockKeyOpen",
    "LockLaminated",
    "LockLaminatedOpen",
    "LockOpen",
    "LockSimple",
    "LockSimpleOpen",
    "Lockers",
    "Log",
    "MagicWand",
    "Magnet",
    "MagnetStraight",
    "MagnifyingGlass",
    "MagnifyingGlassMinus",
    "MagnifyingGlassPlus",
    "Mailbox",
    "MapPin",
    "MapPinArea",
    "MapPinLine",
    "MapPinPlus",
    "MapPinSimple",
    "MapPinSimpleArea",
    "MapPinSimpleLine",
    "MapTrifold",
    "MarkdownLogo",
    "MarkerCircle",
    "Martini",
    "MaskHappy",
    "MaskSad",
    "MastodonLogo",
    "MathOperations",
    "MatrixLogo",
    "Medal",
    "MedalMilitary",
    "MediumLogo",
    "Megaphone",
    "MegaphoneSimple",
    "MemberOf",
    "Memory",
    "MessengerLogo",
    "MetaLogo",
    "Meteor",
    "Metronome",
    "Microphone",
    "MicrophoneSlash",
    "MicrophoneStage",
    "Microscope",
    "MicrosoftExcelLogo",
    "MicrosoftOutlookLogo",
    "MicrosoftTeamsLogo",
    "MicrosoftWordLogo",
    "Minus",
    "MinusCircle",
    "MinusSquare",
    "Money",
    "MoneyWavy",
    "Monitor",
    "MonitorArrowUp",
    "MonitorPlay",
    "Moon",
    "MoonStars",
    "Moped",
    "MopedFront",
    "Mosque",
    "Motorcycle",
    "Mountains",
    "Mouse",
    "MouseLeftClick",
    "MouseMiddleClick",
    "MouseRightClick",
    "MouseScroll",
    "MouseSimple",
    "MusicNote",
    "MusicNoteSimple",
    "MusicNotes",
    "MusicNotesMinus",
    "MusicNotesPlus",
    "MusicNotesSimple",
    "NavigationArrow",
    "Needle",
    "Network",
    "NetworkSlash",
    "NetworkX",
    "Newspaper",
    "NewspaperClipping",
    "NotEquals",
    "NotMemberOf",
    "NotSubsetOf",
    "NotSupersetOf",
    "Notches",
    "Note",
    "NoteBlank",
    "NotePencil",
    "Notebook",
    "Notepad",
    "Notification",
    "NotionLogo",
    "NuclearPlant",
    "NumberCircleEight",
    "NumberCircleFive",
    "NumberCircleFour",
    "NumberCircleNine",
    "NumberCircleOne",
    "NumberCircleSeven",
    "NumberCircleSix",
    "NumberCircleThree",
    "NumberCircleTwo",
    "NumberCircleZero",
    "NumberEight",
    "NumberFive",
    "NumberFour",
    "NumberNine",
    "NumberOne",
    "NumberSeven",
    "NumberSix",
    "NumberSquareEight",
    "NumberSquareFive",
    "NumberSquareFour",
    "NumberSquareNine",
    "NumberSquareOne",
    "NumberSquareSeven",
    "NumberSquareSix",
    "NumberSquareThree",
    "NumberSquareTwo",
    "NumberSquareZero",
    "NumberThree",
    "NumberTwo",
    "NumberZero",
    "Numpad",
    "Nut",
    "NyTimesLogo",
    "Octagon",
    "OfficeChair",
    "Onigiri",
    "OpenAiLogo",
    "Option",
    "Orange",
    "OrangeSlice",
    "Oven",
    "Package",
    "PaintBrush",
    "PaintBrushBroad",
    "PaintBrushHousehold",
    "PaintBucket",
    "PaintRoller",
    "Palette",
    "Panorama",
    "Pants",
    "PaperPlane",
    "PaperPlaneRight",
    "PaperPlaneTilt",
    "Paperclip",
    "PaperclipHorizontal",
    "Parachute",
    "Paragraph",
    "Parallelogram",
    "Park",
    "Password",
    "Path",
    "PatreonLogo",
    "Pause",
    "PauseCircle",
    "PawPrint",
    "PaypalLogo",
    "Peace",
    "Pen",
    "PenNib",
    "PenNibStraight",
    "Pencil",
    "PencilCircle",
    "PencilLine",
    "PencilRuler",
    "PencilSimple",
    "PencilSimpleLine",
    "PencilSimpleSlash",
    "PencilSlash",
    "Pentagon",
    "Pentagram",
    "Pepper",
    "Percent",
    "Person",
    "PersonArmsSpread",
    "PersonSimple",
    "PersonSimpleBike",
    "PersonSimpleCircle",
    "PersonSimpleHike",
    "PersonSimpleRun",
    "PersonSimpleSki",
    "PersonSimpleSwim",
    "PersonSimpleTaiChi",
    "PersonSimpleThrow",
    "PersonSimpleWalk",
    "Perspective",
    "Phone",
    "PhoneCall",
    "PhoneDisconnect",
    "PhoneIncoming",
    "PhoneList",
    "PhoneOutgoing",
    "PhonePause",
    "PhonePlus",
    "PhoneSlash",
    "PhoneTransfer",
    "PhoneX",
    "PhosphorLogo",
    "Pi",
    "PianoKeys",
    "PicnicTable",
    "PictureInPicture",
    "PiggyBank",
    "Pill",
    "PingPong",
    "PintGlass",
    "PinterestLogo",
    "Pinwheel",
    "Pipe",
    "PipeWrench",
    "PixLogo",
    "Pizza",
    "Placeholder",
    "Planet",
    "Plant",
    "Play",
    "PlayCircle",
    "PlayPause",
    "Playlist",
    "Plug",
    "PlugCharging",
    "Plugs",
    "PlugsConnected",
    "Plus",
    "PlusCircle",
    "PlusMinus",
    "PlusSquare",
    "PokerChip",
    "PoliceCar",
    "Polygon",
    "Popcorn",
    "Popsicle",
    "PottedPlant",
    "Power",
    "Prescription",
    "Presentation",
    "PresentationChart",
    "Printer",
    "Prohibit",
    "ProhibitInset",
    "ProjectorScreen",
    "ProjectorScreenChart",
    "Pulse",
    "PushPin",
    "PushPinSimple",
    "PushPinSimpleSlash",
    "PushPinSlash",
    "PuzzlePiece",
    "QrCode",
    "Question",
    "QuestionMark",
    "Queue",
    "Quotes",
    "Rabbit",
    "Racquet",
    "Radical",
    "Radio",
    "RadioButton",
    "Radioactive",
    "Rainbow",
    "RainbowCloud",
    "Ranking",
    "ReadCvLogo",
    "Receipt",
    "ReceiptX",
    "Record",
    "Rectangle",
    "RectangleDashed",
    "Recycle",
    "RedditLogo",
    "Repeat",
    "RepeatOnce",
    "ReplitLogo",
    "Resize",
    "Rewind",
    "RewindCircle",
    "RoadHorizon",
    "Robot",
    "Rocket",
    "RocketLaunch",
    "Rows",
    "RowsPlusBottom",
    "RowsPlusTop",
    "Rss",
    "RssSimple",
    "Rug",
    "Ruler",
    "Sailboat",
    "Scales",
    "Scan",
    "ScanSmiley",
    "Scissors",
    "Scooter",
    "Screencast",
    "Screwdriver",
    "Scribble",
    "ScribbleLoop",
    "Scroll",
    "Seal",
    "SealCheck",
    "SealPercent",
    "SealQuestion",
    "SealWarning",
    "Seat",
    "Seatbelt",
    "SecurityCamera",
    "Selection",
    "SelectionAll",
    "SelectionBackground",
    "SelectionForeground",
    "SelectionInverse",
    "SelectionPlus",
    "SelectionSlash",
    "Shapes",
    "Share",
    "ShareFat",
    "ShareNetwork",
    "Shield",
    "ShieldCheck",
    "ShieldCheckered",
    "ShieldChevron",
    "ShieldPlus",
    "ShieldSlash",
    "ShieldStar",
    "ShieldWarning",
    "ShippingContainer",
    "ShirtFolded",
    "ShootingStar",
    "ShoppingBag",
    "ShoppingBagOpen",
    "ShoppingCart",
    "ShoppingCartSimple",
    "Shovel",
    "Shower",
    "Shrimp",
    "Shuffle",
    "ShuffleAngular",
    "ShuffleSimple",
    "Sidebar",
    "SidebarSimple",
    "Sigma",
    "SignIn",
    "SignOut",
    "Signature",
    "Signpost",
    "SimCard",
    "Siren",
    "SketchLogo",
    "SkipBack",
    "SkipBackCircle",
    "SkipForward",
    "SkipForwardCircle",
    "Skull",
    "SkypeLogo",
    "SlackLogo",
    "Sliders",
    "SlidersHorizontal",
    "Slideshow",
    "Smiley",
    "SmileyAngry",
    "SmileyBlank",
    "SmileyMeh",
    "SmileyMelting",
    "SmileyNervous",
    "SmileySad",
    "SmileySticker",
    "SmileyWink",
    "SmileyXEyes",
    "SnapchatLogo",
    "Sneaker",
    "SneakerMove",
    "Snowflake",
    "SoccerBall",
    "Sock",
    "SolarPanel",
    "SolarRoof",
    "SortAscending",
    "SortDescending",
    "SoundcloudLogo",
    "Spade",
    "Sparkle",
    "SpeakerHifi",
    "SpeakerHigh",
    "SpeakerLow",
    "SpeakerNone",
    "SpeakerSimpleHigh",
    "SpeakerSimpleLow",
    "SpeakerSimpleNone",
    "SpeakerSimpleSlash",
    "SpeakerSimpleX",
    "SpeakerSlash",
    "SpeakerX",
    "Speedometer",
    "Sphere",
    "Spinner",
    "SpinnerBall",
    "SpinnerGap",
    "Spiral",
    "SplitHorizontal",
    "SplitVertical",
    "SpotifyLogo",
    "SprayBottle",
    "Square",
    "SquareHalf",
    "SquareHalfBottom",
    "SquareLogo",
    "SquareSplitVertical",
    "SquaresFour",
    "Stack",
    "StackMinus",
    "StackOverflowLogo",
    "StackPlus",
    "StackSimple",
    "Stairs",
    "Stamp",
    "FantasticDefinition",
    "Star",
    "StarAndCrescent",
    "StarFour",
    "StarHalf",
    "StarOfDavid",
    "SteamLogo",
    "SteeringWheel",
    "Steps",
    "Stethoscope",
    "Sticker",
    "Stool",
    "Stop",
    "StopCircle",
    "Storefront",
    "Strategy",
    "StripeLogo",
    "Student",
    "SubsetOf",
    "SubsetProperOf",
    "Subtitles",
    "SubtitlesSlash",
    "Subtract",
    "SubtractSquare",
    "Subway",
    "Suitcase",
    "SuitcaseRolling",
    "SuitcaseSimple",
    "Sun",
    "SunDim",
    "SunHorizon",
    "Sunglasses",
    "SupersetOf",
    "SupersetProperOf",
    "Swap",
    "Swatches",
    "SwimmingPool",
    "Sword",
    "Synagogue",
    "Syringe",
    "TShirt",
    "Table",
    "Tabs",
    "Tag",
    "TagChevron",
    "TagSimple",
    "Target",
    "Taxi",
    "TeaBag",
    "TelegramLogo",
    "Television",
    "TelevisionSimple",
    "TennisBall",
    "Tent",
    "Terminal",
    "TerminalWindow",
    "TestTube",
    "TextAUnderline",
    "TextAa",
    "TextAlignCenter",
    "TextAlignJustify",
    "TextAlignLeft",
    "TextAlignRight",
    "TextB",
    "TextColumns",
    "TextH",
    "TextHFive",
    "TextHFour",
    "TextHOne",
    "TextHSix",
    "TextHThree",
    "TextHTwo",
    "TextIndent",
    "TextItalic",
    "TextOutdent",
    "TextStrikethrough",
    "TextSubscript",
    "TextSuperscript",
    "TextT",
    "TextTSlash",
    "TextUnderline",
    "Textbox",
    "Thermometer",
    "ThermometerCold",
    "ThermometerHot",
    "ThermometerSimple",
    "ThreadsLogo",
    "ThreeD",
    "ThumbsDown",
    "ThumbsUp",
    "Ticket",
    "TidalLogo",
    "TiktokLogo",
    "Tilde",
    "Timer",
    "TipJar",
    "Tipi",
    "Tire",
    "ToggleLeft",
    "ToggleRight",
    "Toilet",
    "ToiletPaper",
    "Toolbox",
    "Tooth",
    "Tornado",
    "Tote",
    "ToteSimple",
    "Towel",
    "Tractor",
    "Trademark",
    "TrademarkRegistered",
    "TrafficCone",
    "TrafficSign",
    "TrafficSignal",
    "Train",
    "TrainRegional",
    "TrainSimple",
    "Tram",
    "Translate",
    "Trash",
    "TrashSimple",
    "Tray",
    "TrayArrowDown",
    "TrayArrowUp",
    "TreasureChest",
    "Tree",
    "TreeEvergreen",
    "TreePalm",
    "TreeStructure",
    "TreeView",
    "TrendDown",
    "TrendUp",
    "Triangle",
    "TriangleDashed",
    "Trolley",
    "TrolleySuitcase",
    "Trophy",
    "Truck",
    "TruckTrailer",
    "TumblrLogo",
    "TwitchLogo",
    "TwitterLogo",
    "Umbrella",
    "UmbrellaSimple",
    "Union",
    "Unite",
    "UniteSquare",
    "Upload",
    "UploadSimple",
    "Usb",
    "User",
    "UserCheck",
    "UserCircle",
    "UserCircleCheck",
    "UserCircleDashed",
    "UserCircleGear",
    "UserCircleMinus",
    "UserCirclePlus",
    "UserFocus",
    "UserGear",
    "UserList",
    "UserMinus",
    "UserPlus",
    "UserRectangle",
    "UserSound",
    "UserSquare",
    "UserSwitch",
    "Users",
    "UsersFour",
    "UsersThree",
    "Van",
    "Vault",
    "VectorThree",
    "VectorTwo",
    "Vibrate",
    "Video",
    "VideoCamera",
    "VideoCameraSlash",
    "VideoConference",
    "Vignette",
    "VinylRecord",
    "VirtualReality",
    "Virus",
    "Visor",
    "Voicemail",
    "Volleyball",
    "Wall",
    "Wallet",
    "Warehouse",
    "Warning",
    "WarningCircle",
    "WarningDiamond",
    "WarningOctagon",
    "WashingMachine",
    "Watch",
    "WaveSawtooth",
    "WaveSine",
    "WaveSquare",
    "WaveTriangle",
    "Waveform",
    "WaveformSlash",
    "Waves",
    "Webcam",
    "WebcamSlash",
    "WebhooksLogo",
    "WechatLogo",
    "WhatsappLogo",
    "Wheelchair",
    "WheelchairMotion",
    "WifiHigh",
    "WifiLow",
    "WifiMedium",
    "WifiNone",
    "WifiSlash",
    "WifiX",
    "Wind",
    "Windmill",
    "WindowsLogo",
    "Wine",
    "Wrench",
    "X",
    "XCircle",
    "XLogo",
    "XSquare",
    "Yarn",
    "YinYang",
    "YoutubeLogo",
  ],
  ga = "https://framer.com/m/phosphor-icons/",
  wt = ["thin", "light", "regular", "bold", "fill", "duotone"],
  ua = Vr.reduce((r, t) => ((r[t.toLowerCase()] = t), r), {});
function Ie(r) {
  let {
      color: t,
      selectByList: o,
      iconSearch: i,
      iconSelection: f,
      onClick: g,
      onMouseDown: h,
      onMouseUp: s,
      onMouseEnter: u,
      onMouseLeave: y,
      weight: F,
      mirrored: T,
    } = r,
    S = R(!1),
    v = xr(Vr, o, i, f, ua),
    [m, O] = ne(v === "Home" ? vt(ge) : null);
  async function G() {
    try {
      let M = await import(`${ga}${v}.js@0.0.57`);
      S.current && O(M.default(ge));
    } catch {
      S.current && O(null);
    }
  }
  E(
    () => (
      (S.current = !0),
      G(),
      () => {
        S.current = !1;
      }
    ),
    [v]
  );
  let W = me.current() === me.canvas ? e(gr, {}) : null;
  return e(c.div, {
    style: { display: "contents" },
    onClick: g,
    onMouseEnter: u,
    onMouseLeave: y,
    onMouseDown: h,
    onMouseUp: s,
    children: m
      ? e("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 256 256",
          style: {
            userSelect: "none",
            width: "100%",
            height: "100%",
            display: "inline-block",
            fill: t,
            color: t,
            flexShrink: 0,
            transform: T ? "scale(-1, 1)" : void 0,
          },
          focusable: "false",
          color: t,
          children: e(m, { color: t, weight: F }),
        })
      : W,
  });
}
Ie.displayName = "Phosphor";
Ie.defaultProps = {
  width: 24,
  height: 24,
  iconSelection: "House",
  iconSearch: "House",
  color: "#66F",
  selectByList: !0,
  weight: "regular",
  mirrored: !1,
};
ae(Ie, {
  selectByList: {
    type: l.Boolean,
    title: "Select",
    enabledTitle: "List",
    disabledTitle: "Search",
    defaultValue: Ie.defaultProps.selectByList,
  },
  iconSelection: {
    type: l.Enum,
    options: Vr,
    defaultValue: Ie.defaultProps.iconSelection,
    title: "Name",
    hidden: ({ selectByList: r }) => !r,
    description:
      "Find every icon name on the [Phosphor site](https://phosphoricons.com/)",
  },
  iconSearch: {
    type: l.String,
    title: "Name",
    placeholder: "Menu, Wifi, Box\u2026",
    hidden: ({ selectByList: r }) => r,
  },
  color: { type: l.Color, title: "Color", defaultValue: Ie.defaultProps.color },
  weight: {
    type: l.Enum,
    title: "Weight",
    optionTitles: wt.map((r) => r.charAt(0).toUpperCase() + r.slice(1)),
    options: wt,
    defaultValue: Ie.defaultProps.weight,
  },
  mirrored: {
    type: l.Boolean,
    enabledTitle: "Yes",
    disabledTitle: "No",
    defaultValue: Ie.defaultProps.mirrored,
  },
  ...ur,
});
var xa = "framer-q8Ttd",
  ya = { XvqTw0Be9: "framer-v-jjcw9a" };
var va = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" },
  wa = ({ value: r, children: t }) => {
    let o = Ge(ke),
      i = r ?? o.transition,
      f = J(() => ({ ...o, transition: i }), [JSON.stringify(i)]);
    return e(ke.Provider, { value: f, children: t });
  },
  ba = c(a),
  Ra = ({ height: r, id: t, subtitle: o, title: i, width: f, ...g }) => {
    var h, s;
    return {
      ...g,
      WuF2iG84P:
        (h = o ?? g.WuF2iG84P) !== null && h !== void 0
          ? h
          : "Set up the component by adding background and bouncer elements to the component properties.",
      yeAnKbEUZ:
        (s = i ?? g.yeAnKbEUZ) !== null && s !== void 0 ? s : "Screen Saver",
    };
  },
  Ca = (r, t) =>
    r.layoutDependency ? t.join("-") + r.layoutDependency : t.join("-"),
  Sa = Ce(function (r, t) {
    let { activeLocale: o, setLocale: i } = Oe(),
      {
        style: f,
        className: g,
        layoutId: h,
        variant: s,
        yeAnKbEUZ: u,
        WuF2iG84P: y,
        ...F
      } = Ra(r),
      {
        baseVariant: T,
        classNames: S,
        clearLoadingGesture: v,
        gestureHandlers: m,
        gestureVariant: O,
        isLoading: G,
        setGestureState: w,
        setVariant: W,
        variants: C,
      } = _e({
        defaultVariant: "XvqTw0Be9",
        variant: s,
        variantClassNames: ya,
      }),
      _ = Ca(r, C),
      M = R(null),
      d = Se(),
      k = [],
      A = Be();
    return e(Ue, {
      id: h ?? d,
      children: e(ba, {
        animate: C,
        initial: !1,
        children: e(wa, {
          value: va,
          children: e(c.div, {
            ...F,
            ...m,
            className: ue(xa, ...k, "framer-jjcw9a", g, S),
            "data-framer-name": "Default",
            layoutDependency: _,
            layoutId: "XvqTw0Be9",
            ref: t ?? M,
            style: { backgroundColor: "rgba(136, 85, 255, 0.1)", ...f },
            children: n(c.div, {
              className: "framer-uh2i08",
              layoutDependency: _,
              layoutId: "aM7oiNoFL",
              children: [
                e(Ze, {
                  className: "framer-flw0dh",
                  "data-framer-name": "Logo",
                  layout: "position",
                  layoutDependency: _,
                  layoutId: "GthLmGmBt",
                  opacity: 1,
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 28 28"><g id="ss11036020200_1"><path d="M 0 0 L 28 0 L 28 28 L 0 28 Z" fill="transparent"></path><path d="M 21 7.113 C 21 7.041 21.029 6.971 21.079 6.921 L 27.534 0.465 C 27.613 0.388 27.73 0.365 27.831 0.407 C 27.933 0.449 28 0.548 28 0.658 L 28 13.888 C 28 13.96 27.971 14.028 27.921 14.079 L 21 21 Z M 7 21 L 7 7.658 C 7 7.548 6.933 7.449 6.831 7.407 C 6.73 7.365 6.613 7.388 6.534 7.465 L 0.079 13.921 C 0.028 13.972 0 14.041 0 14.113 L 0 27.728 C 0 27.877 0.122 28 0.273 28 L 13.888 28 C 13.96 28 14.028 27.971 14.079 27.921 L 21 21 Z" fill="rgb(153, 102, 255)"></path></g></svg>',
                  svgContentId: 11036020200,
                  withExternalLayout: !0,
                }),
                n(c.div, {
                  className: "framer-k3ullq",
                  layoutDependency: _,
                  layoutId: "E3DQBYSAf",
                  children: [
                    e(p, {
                      __fromCanvasComponent: !0,
                      children: e(a, {
                        children: e(c.p, {
                          style: {
                            "--font-selector": "SW50ZXItQm9sZA==",
                            "--framer-font-family":
                              '"Inter", "Inter Placeholder", sans-serif',
                            "--framer-font-size": "11px",
                            "--framer-font-weight": "700",
                            "--framer-letter-spacing": "-0.02em",
                            "--framer-line-height": "1em",
                            "--framer-text-alignment": "center",
                            "--framer-text-color":
                              "var(--extracted-r6o4lv, rgb(153, 102, 255))",
                          },
                          children: "Screen Saver",
                        }),
                      }),
                      className: "framer-q0gs4u",
                      "data-framer-name": "Title",
                      fonts: ["Inter-Bold"],
                      layoutDependency: _,
                      layoutId: "UqJwZqJjg",
                      style: {
                        "--extracted-r6o4lv": "rgb(153, 102, 255)",
                        "--framer-link-text-color": "rgb(0, 153, 255)",
                        "--framer-link-text-decoration": "underline",
                      },
                      text: u,
                      verticalAlignment: "top",
                      withExternalLayout: !0,
                    }),
                    e(p, {
                      __fromCanvasComponent: !0,
                      children: e(a, {
                        children: e(c.p, {
                          style: {
                            "--framer-font-size": "11px",
                            "--framer-letter-spacing": "-0.03em",
                            "--framer-line-height": "1.4em",
                            "--framer-text-alignment": "center",
                            "--framer-text-color":
                              "var(--extracted-r6o4lv, rgba(153, 102, 255, 0.7))",
                          },
                          children:
                            "Set up the component by adding background and bouncer elements to the component properties.",
                        }),
                      }),
                      className: "framer-g5dqhc",
                      "data-framer-name": "Subtitle",
                      fonts: ["Inter"],
                      layoutDependency: _,
                      layoutId: "RJ7UF99m8",
                      style: {
                        "--extracted-r6o4lv": "rgba(153, 102, 255, 0.7)",
                        "--framer-link-text-color": "rgb(0, 153, 255)",
                        "--framer-link-text-decoration": "underline",
                      },
                      text: y,
                      verticalAlignment: "top",
                      withExternalLayout: !0,
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
      }),
    });
  }),
  ka = [
    "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
    ".framer-q8Ttd.framer-qanqo2, .framer-q8Ttd .framer-qanqo2 { display: block; }",
    ".framer-q8Ttd.framer-jjcw9a { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 200px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 400px; }",
    ".framer-q8Ttd .framer-uh2i08 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 20px 0px 20px; position: relative; width: 1px; }",
    ".framer-q8Ttd .framer-flw0dh { flex: none; height: 28px; position: relative; width: 28px; }",
    ".framer-q8Ttd .framer-k3ullq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; max-width: 200px; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-q8Ttd .framer-q0gs4u, .framer-q8Ttd .framer-g5dqhc { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }",
    "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-q8Ttd.framer-jjcw9a, .framer-q8Ttd .framer-uh2i08, .framer-q8Ttd .framer-k3ullq { gap: 0px; } .framer-q8Ttd.framer-jjcw9a > * { margin: 0px; margin-left: calc(10px / 2); margin-right: calc(10px / 2); } .framer-q8Ttd.framer-jjcw9a > :first-child { margin-left: 0px; } .framer-q8Ttd.framer-jjcw9a > :last-child { margin-right: 0px; } .framer-q8Ttd .framer-uh2i08 > * { margin: 0px; margin-bottom: calc(16px / 2); margin-top: calc(16px / 2); } .framer-q8Ttd .framer-uh2i08 > :first-child, .framer-q8Ttd .framer-k3ullq > :first-child { margin-top: 0px; } .framer-q8Ttd .framer-uh2i08 > :last-child, .framer-q8Ttd .framer-k3ullq > :last-child { margin-bottom: 0px; } .framer-q8Ttd .framer-k3ullq > * { margin: 0px; margin-bottom: calc(12px / 2); margin-top: calc(12px / 2); } }",
  ],
  rr = Fe(Sa, ka, "framer-q8Ttd"),
  bt = rr;
rr.displayName = "Utils/Component Message";
rr.defaultProps = { height: 200, width: 400 };
ae(rr, {
  yeAnKbEUZ: {
    defaultValue: "Screen Saver",
    displayTextArea: !1,
    title: "Title",
    type: l.String,
  },
  WuF2iG84P: {
    defaultValue:
      "Set up the component by adding background and bouncer elements to the component properties.",
    displayTextArea: !1,
    title: "Subtitle",
    type: l.String,
  },
});
Ee(
  rr,
  [
    {
      explicitInter: !0,
      fonts: [
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/DXD0Q7LSl7HEvDzucnyLnGBHM.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2",
          weight: "700",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/vQyevYAyHtARFwPqUzQGpnDs.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2",
          weight: "400",
        },
      ],
    },
  ],
  { supportsExplicitInterCodegen: !0 }
);
var Rt = ({ title: r, subtitle: t, style: o }) =>
  e(bt, {
    yeAnKbEUZ: r,
    WuF2iG84P: t,
    style: { width: "100%", height: "100%", ...o },
  });
var Ct = mr(
  ({
    mode: r,
    media: t,
    currentTime: o,
    imageFit: i,
    videoRef: f,
    display: g,
    poster: h,
    posterEnabled: s,
  }) => {
    let u = {
      width: "100%",
      height: "100%",
      objectFit: i,
      position: "absolute",
      top: 0,
      left: 0,
      display: g,
    };
    return (
      E(() => {
        if (r === "video" && f?.current && o !== void 0) {
          let y = f.current;
          Math.abs(y.currentTime - o) > 0.1 && (y.currentTime = o);
        }
      }, [r, f, o]),
      r === "image"
        ? e("img", { src: t.src, style: u, alt: "" })
        : e("video", {
            ref: f,
            src: t,
            style: u,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            poster: s ? h : void 0,
          })
    );
  }
);
function We({
  mode: r,
  images: t,
  video: o,
  scrollAreaHeight: i,
  imageFit: f,
  frameRate: g = 30,
  sequenceStartOffset: h = 0,
  triggerPosition: s = "text-align-top",
  poster: u,
  posterEnabled: y,
}) {
  let [F, T] = ne({
      loadedMedia: [],
      currentTime: 0,
      videoDuration: 0,
      isVideoMetadataLoaded: !1,
    }),
    S = R(null),
    v = R(null),
    m = fr(0),
    O = R(0),
    G = J(() => 1e3 / g, [g]),
    w = R(null);
  E(() => {
    if (r === "image") {
      let d = t.map((k) => {
        let A = new Image();
        return (A.src = k), A;
      });
      T((k) => ({ ...k, loadedMedia: d }));
    } else T((d) => ({ ...d, loadedMedia: [], isVideoMetadataLoaded: !1 }));
  }, [t, r]),
    E(() => {
      if (r === "video" && S.current) {
        let d = () => {
          T((k) => ({
            ...k,
            videoDuration: S.current.duration,
            isVideoMetadataLoaded: !0,
          }));
        };
        return (
          S.current.addEventListener("loadedmetadata", d),
          S.current.load(),
          () => {
            var k;
            (k = S.current) === null ||
              k === void 0 ||
              k.removeEventListener("loadedmetadata", d);
          }
        );
      }
    }, [r, o]);
  let W = (d) => {
      let U =
          ((Q) => {
            let H = Q;
            for (; H && H !== document.body; ) {
              if (x.getComputedStyle(H).position === "sticky") return H;
              H = H.parentElement;
            }
            return null;
          })(d) || d,
        P = U.style.position;
      U.style.position = "static";
      let j = U.getBoundingClientRect(),
        ee = x.pageYOffset || document.documentElement.scrollTop,
        z = j.top + ee;
      return (U.style.position = P), z;
    },
    C = ze(
      (d) => {
        if (!v.current) return;
        let k = performance.now();
        if (r === "video" && k - O.current < G) return;
        let A = v.current.getBoundingClientRect(),
          U = x.innerHeight,
          P = document.documentElement.scrollHeight,
          j = 0;
        switch (s) {
          case "text-align-middle":
            j = U / 2;
            break;
          case "text-align-bottom":
            j = U;
            break;
          default:
            j = 0;
        }
        let ee = v.current;
        if (
          (w.current === null && A.top <= j && (w.current = W(v.current)),
          w.current !== null)
        ) {
          let z = d - w.current,
            Q = P - w.current,
            H = Math.min(i, Q),
            X = Math.max(0, Math.min(z / H, 1));
          if (r === "image") {
            let Z = Math.floor(X * (F.loadedMedia.length - 1));
            T((B) => ({
              ...B,
              currentTime: Math.min(Z, B.loadedMedia.length - 1),
            }));
          } else if (r === "video" && F.videoDuration > 0) {
            let Z = X * F.videoDuration;
            T((B) => ({ ...B, currentTime: Math.min(Z, B.videoDuration) }));
          }
        }
        O.current = k;
      },
      [r, s, i, F.loadedMedia.length, F.videoDuration, G]
    ),
    _ = ze(() => {
      requestAnimationFrame(() => {
        let d = x.scrollY;
        m.set(d), C(d);
      });
    }, [m, C]);
  return (
    E(
      () => (
        x.addEventListener("scroll", _, { passive: !0 }),
        () => {
          x.removeEventListener("scroll", _), (w.current = null);
        }
      ),
      [_, o]
    ),
    E(() => {
      let d = x.scrollY;
      if (r === "video" && F.isVideoMetadataLoaded) {
        let k = x.scrollY;
        m.set(k), C(k);
      }
      r === "image" && (m.set(d), C(d));
    }, [r, F.isVideoMetadataLoaded, C]),
    J(
      () => (r === "image" && t.length === 0) || (r === "video" && !o),
      [r, t, o]
    )
      ? e(Rt, {
          title: "Scroll Media Component",
          subtitle:
            r === "video"
              ? "Upload a video file on the right properties panel."
              : "Upload your images/video on the right properties panel.",
        })
      : e("div", {
          ref: v,
          style: { width: "100%", height: "100%", position: "relative" },
          children:
            r === "image"
              ? F.loadedMedia.map((d, k) =>
                  e(
                    Ct,
                    {
                      mode: "image",
                      media: d,
                      imageFit: f,
                      display:
                        k === Math.floor(F.currentTime) ? "block" : "none",
                    },
                    k
                  )
                )
              : e(Ct, {
                  mode: "video",
                  media: o,
                  currentTime: F.currentTime,
                  imageFit: f,
                  videoRef: S,
                  display: "block",
                  poster: u,
                  posterEnabled: y,
                }),
        })
  );
}
We.displayName = "Scroll Media";
We.defaultProps = {
  mode: "image",
  images: [],
  video: "",
  scrollAreaHeight: 5e3,
  imageFit: "cover",
  frameRate: 30,
  sequenceStartOffset: 0,
  triggerPosition: "text-align-top",
  posterEnabled: !1,
  poster: "",
};
ae(We, {
  mode: {
    type: l.Enum,
    title: "Mode",
    options: ["image", "video"],
    optionTitles: ["Image", "Video"],
    displaySegmentedControl: !0,
    segmentedControlDirection: "vertical",
  },
  images: {
    type: l.Array,
    title: "Images",
    propertyControl: { type: l.Image },
    hidden: ({ mode: r }) => r !== "image",
  },
  video: {
    type: l.File,
    title: "Video",
    allowedFileTypes: ["mp4"],
    hidden: ({ mode: r }) => r !== "video",
  },
  imageFit: {
    type: l.Enum,
    title: "Media Fit",
    options: ["cover", "contain"],
    optionTitles: ["Cover", "Contain"],
    displaySegmentedControl: !0,
    segmentedControlDirection: "horizontal",
  },
  posterEnabled: {
    type: l.Boolean,
    title: "Poster",
    enabledTitle: "Yes",
    disabledTitle: "No",
    description:
      "I recommend adding a poster. [Learn more](https://framer.com/help/articles/how-are-videos-optimized-in-framer/).",
    hidden: ({ mode: r }) => r !== "video",
  },
  poster: {
    type: l.Image,
    title: " ",
    hidden: ({ mode: r, posterEnabled: t }) => r !== "video" || !t,
  },
  triggerPosition: {
    type: l.Enum,
    title: "Start",
    options: ["text-align-top", "text-align-middle", "text-align-bottom"],
    optionTitles: ["Top", "Center", "Bottom"],
    optionIcons: ["text-align-top", "text-align-middle", "text-align-bottom"],
    displaySegmentedControl: !0,
    segmentedControlDirection: "horizontal",
  },
  scrollAreaHeight: {
    type: l.Number,
    title: "Length",
    description:
      "Rule of thumb: 500 for each second of the video. So for a 10s video, set length to 5000.",
    min: 1e3,
    max: 1e4,
    step: 100,
  },
  frameRate: {
    type: l.Number,
    title: "FPS",
    min: 1,
    max: 60,
    step: 1,
    hidden: ({ mode: r }) => r !== "video",
  },
  sequenceStartOffset: {
    type: l.Number,
    title: "Offset",
    min: 0,
    max: 1e4,
    step: 100,
    description:
      "More components at [Framer University](https://frameruni.link/cc).",
  },
});
function kt(r, t, o) {
  return Math.max(r, Math.min(t, o));
}
var zr = class {
    constructor() {
      (this.isRunning = !1),
        (this.value = 0),
        (this.from = 0),
        (this.to = 0),
        (this.duration = 0),
        (this.currentTime = 0);
    }
    advance(t) {
      var o;
      if (!this.isRunning) return;
      let i = !1;
      if (this.duration && this.easing) {
        this.currentTime += t;
        let f = kt(0, this.currentTime / this.duration, 1);
        i = f >= 1;
        let g = i ? 1 : this.easing(f);
        this.value = this.from + (this.to - this.from) * g;
      } else
        this.lerp
          ? ((this.value = (function (g, h, s, u) {
              return (function (F, T, S) {
                return (1 - S) * F + S * T;
              })(g, h, 1 - Math.exp(-s * u));
            })(this.value, this.to, 60 * this.lerp, t)),
            Math.round(this.value) === this.to &&
              ((this.value = this.to), (i = !0)))
          : ((this.value = this.to), (i = !0));
      i && this.stop(),
        (o = this.onUpdate) === null ||
          o === void 0 ||
          o.call(this, this.value, i);
    }
    stop() {
      this.isRunning = !1;
    }
    fromTo(t, o, { lerp: i, duration: f, easing: g, onStart: h, onUpdate: s }) {
      (this.from = this.value = t),
        (this.to = o),
        (this.lerp = i),
        (this.duration = f),
        (this.easing = g),
        (this.currentTime = 0),
        (this.isRunning = !0),
        h?.(),
        (this.onUpdate = s);
    }
  },
  Gr = class {
    constructor({
      wrapper: t,
      content: o,
      autoResize: i = !0,
      debounce: f = 250,
    } = {}) {
      (this.width = 0),
        (this.height = 0),
        (this.scrollWidth = 0),
        (this.scrollHeight = 0),
        (this.resize = () => {
          this.onWrapperResize(), this.onContentResize();
        }),
        (this.onWrapperResize = () => {
          this.wrapper === x
            ? ((this.width = x.innerWidth), (this.height = x.innerHeight))
            : this.wrapper instanceof HTMLElement &&
              ((this.width = this.wrapper.clientWidth),
              (this.height = this.wrapper.clientHeight));
        }),
        (this.onContentResize = () => {
          this.wrapper === x
            ? ((this.scrollHeight = this.content.scrollHeight),
              (this.scrollWidth = this.content.scrollWidth))
            : this.wrapper instanceof HTMLElement &&
              ((this.scrollHeight = this.wrapper.scrollHeight),
              (this.scrollWidth = this.wrapper.scrollWidth));
        }),
        (this.wrapper = t),
        (this.content = o),
        i &&
          ((this.debouncedResize = (function (h, s) {
            let u;
            return function () {
              let y = arguments,
                F = this;
              clearTimeout(u),
                (u = setTimeout(function () {
                  h.apply(F, y);
                }, s));
            };
          })(this.resize, f)),
          this.wrapper === x
            ? x.addEventListener("resize", this.debouncedResize, !1)
            : ((this.wrapperResizeObserver = new ResizeObserver(
                this.debouncedResize
              )),
              this.wrapperResizeObserver.observe(this.wrapper)),
          (this.contentResizeObserver = new ResizeObserver(
            this.debouncedResize
          )),
          this.contentResizeObserver.observe(this.content)),
        this.resize();
    }
    destroy() {
      var t, o;
      (t = this.wrapperResizeObserver) === null ||
        t === void 0 ||
        t.disconnect(),
        (o = this.contentResizeObserver) === null ||
          o === void 0 ||
          o.disconnect(),
        x.removeEventListener("resize", this.debouncedResize, !1);
    }
    get limit() {
      return {
        x: this.scrollWidth - this.width,
        y: this.scrollHeight - this.height,
      };
    }
  },
  yr = class {
    constructor() {
      this.events = {};
    }
    emit(t, ...o) {
      let i = this.events[t] || [];
      for (let f = 0, g = i.length; f < g; f++) i[f](...o);
    }
    on(t, o) {
      var i;
      return (
        (!((i = this.events[t]) === null || i === void 0) && i.push(o)) ||
          (this.events[t] = [o]),
        () => {
          var f;
          this.events[t] =
            (f = this.events[t]) === null || f === void 0
              ? void 0
              : f.filter((g) => o !== g);
        }
      );
    }
    off(t, o) {
      var i;
      this.events[t] =
        (i = this.events[t]) === null || i === void 0
          ? void 0
          : i.filter((f) => o !== f);
    }
    destroy() {
      this.events = {};
    }
  },
  St = 100 / 6,
  _r = class {
    constructor(t, { wheelMultiplier: o = 1, touchMultiplier: i = 1 }) {
      (this.lastDelta = { x: 0, y: 0 }),
        (this.windowWidth = 0),
        (this.windowHeight = 0),
        (this.onTouchStart = (f) => {
          let { clientX: g, clientY: h } = f.targetTouches
            ? f.targetTouches[0]
            : f;
          (this.touchStart.x = g),
            (this.touchStart.y = h),
            (this.lastDelta = { x: 0, y: 0 }),
            this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: f });
        }),
        (this.onTouchMove = (f) => {
          var g, h, s, u;
          let { clientX: y, clientY: F } = f.targetTouches
              ? f.targetTouches[0]
              : f,
            T =
              -(
                y -
                ((h =
                  (g = this.touchStart) === null || g === void 0
                    ? void 0
                    : g.x) !== null && h !== void 0
                  ? h
                  : 0)
              ) * this.touchMultiplier,
            S =
              -(
                F -
                ((u =
                  (s = this.touchStart) === null || s === void 0
                    ? void 0
                    : s.y) !== null && u !== void 0
                  ? u
                  : 0)
              ) * this.touchMultiplier;
          (this.touchStart.x = y),
            (this.touchStart.y = F),
            (this.lastDelta = { x: T, y: S }),
            this.emitter.emit("scroll", { deltaX: T, deltaY: S, event: f });
        }),
        (this.onTouchEnd = (f) => {
          this.emitter.emit("scroll", {
            deltaX: this.lastDelta.x,
            deltaY: this.lastDelta.y,
            event: f,
          });
        }),
        (this.onWheel = (f) => {
          let { deltaX: g, deltaY: h, deltaMode: s } = f;
          (g *= s === 1 ? St : s === 2 ? this.windowWidth : 1),
            (h *= s === 1 ? St : s === 2 ? this.windowHeight : 1),
            (g *= this.wheelMultiplier),
            (h *= this.wheelMultiplier),
            this.emitter.emit("scroll", { deltaX: g, deltaY: h, event: f });
        }),
        (this.onWindowResize = () => {
          (this.windowWidth = x.innerWidth),
            (this.windowHeight = x.innerHeight);
        }),
        (this.element = t),
        (this.wheelMultiplier = o),
        (this.touchMultiplier = i),
        (this.touchStart = { x: null, y: null }),
        (this.emitter = new yr()),
        x.addEventListener("resize", this.onWindowResize, !1),
        this.onWindowResize(),
        this.element.addEventListener("wheel", this.onWheel, { passive: !1 }),
        this.element.addEventListener("touchstart", this.onTouchStart, {
          passive: !1,
        }),
        this.element.addEventListener("touchmove", this.onTouchMove, {
          passive: !1,
        }),
        this.element.addEventListener("touchend", this.onTouchEnd, {
          passive: !1,
        });
    }
    on(t, o) {
      return this.emitter.on(t, o);
    }
    destroy() {
      this.emitter.destroy(),
        x.removeEventListener("resize", this.onWindowResize, !1),
        this.element.removeEventListener("wheel", this.onWheel),
        this.element.removeEventListener("touchstart", this.onTouchStart),
        this.element.removeEventListener("touchmove", this.onTouchMove),
        this.element.removeEventListener("touchend", this.onTouchEnd);
    }
  },
  tr = class {
    constructor({
      wrapper: t = x,
      content: o = document.documentElement,
      wheelEventsTarget: i = t,
      eventsTarget: f = i,
      smoothWheel: g = !0,
      syncTouch: h = !1,
      syncTouchLerp: s = 0.075,
      touchInertiaMultiplier: u = 35,
      duration: y,
      easing: F = (M) => Math.min(1, 1.001 - Math.pow(2, -10 * M)),
      lerp: T = 0.1,
      infinite: S = !1,
      orientation: v = "vertical",
      gestureOrientation: m = "vertical",
      touchMultiplier: O = 1,
      wheelMultiplier: G = 1,
      autoResize: w = !0,
      prevent: W,
      virtualScroll: C,
      __experimental__naiveDimensions: _ = !1,
    } = {}) {
      (this.__isScrolling = !1),
        (this.__isStopped = !1),
        (this.__isLocked = !1),
        (this.userData = {}),
        (this.lastVelocity = 0),
        (this.velocity = 0),
        (this.direction = 0),
        (this.onPointerDown = (M) => {
          M.button === 1 && this.reset();
        }),
        (this.onVirtualScroll = (M) => {
          if (
            typeof this.options.virtualScroll == "function" &&
            this.options.virtualScroll(M) === !1
          )
            return;
          let { deltaX: d, deltaY: k, event: A } = M;
          if (
            (this.emitter.emit("virtual-scroll", {
              deltaX: d,
              deltaY: k,
              event: A,
            }),
            A.ctrlKey)
          )
            return;
          let U = A.type.includes("touch"),
            P = A.type.includes("wheel");
          if (
            ((this.isTouching =
              A.type === "touchstart" || A.type === "touchmove"),
            this.options.syncTouch &&
              U &&
              A.type === "touchstart" &&
              !this.isStopped &&
              !this.isLocked)
          )
            return void this.reset();
          let j = d === 0 && k === 0,
            ee =
              (this.options.gestureOrientation === "vertical" && k === 0) ||
              (this.options.gestureOrientation === "horizontal" && d === 0);
          if (j || ee) return;
          let z = A.composedPath();
          z = z.slice(0, z.indexOf(this.rootElement));
          let Q = this.options.prevent;
          if (
            z.find((B) => {
              var N, ie, Y, fe, xe;
              return (
                B instanceof Element &&
                ((typeof Q == "function" && Q?.(B)) ||
                  ((N = B.hasAttribute) === null || N === void 0
                    ? void 0
                    : N.call(B, "data-lenis-prevent")) ||
                  (U &&
                    ((ie = B.hasAttribute) === null || ie === void 0
                      ? void 0
                      : ie.call(B, "data-lenis-prevent-touch"))) ||
                  (P &&
                    ((Y = B.hasAttribute) === null || Y === void 0
                      ? void 0
                      : Y.call(B, "data-lenis-prevent-wheel"))) ||
                  (((fe = B.classList) === null || fe === void 0
                    ? void 0
                    : fe.contains("lenis")) &&
                    !(
                      !((xe = B.classList) === null || xe === void 0) &&
                      xe.contains("lenis-stopped")
                    )))
              );
            })
          )
            return;
          if (this.isStopped || this.isLocked) return void A.preventDefault();
          if (
            !((this.options.syncTouch && U) || (this.options.smoothWheel && P))
          )
            return (this.isScrolling = "native"), void this.animate.stop();
          A.preventDefault();
          let H = k;
          this.options.gestureOrientation === "both"
            ? (H = Math.abs(k) > Math.abs(d) ? k : d)
            : this.options.gestureOrientation === "horizontal" && (H = d);
          let X = U && this.options.syncTouch,
            Z = U && A.type === "touchend" && Math.abs(H) > 5;
          Z && (H = this.velocity * this.options.touchInertiaMultiplier),
            this.scrollTo(
              this.targetScroll + H,
              Object.assign(
                { programmatic: !1 },
                X
                  ? { lerp: Z ? this.options.syncTouchLerp : 1 }
                  : {
                      lerp: this.options.lerp,
                      duration: this.options.duration,
                      easing: this.options.easing,
                    }
              )
            );
        }),
        (this.onNativeScroll = () => {
          if (
            (clearTimeout(this.__resetVelocityTimeout),
            delete this.__resetVelocityTimeout,
            this.__preventNextNativeScrollEvent)
          )
            delete this.__preventNextNativeScrollEvent;
          else if (this.isScrolling === !1 || this.isScrolling === "native") {
            let M = this.animatedScroll;
            (this.animatedScroll = this.targetScroll = this.actualScroll),
              (this.lastVelocity = this.velocity),
              (this.velocity = this.animatedScroll - M),
              (this.direction = Math.sign(this.animatedScroll - M)),
              (this.isScrolling = "native"),
              this.emit(),
              this.velocity !== 0 &&
                (this.__resetVelocityTimeout = setTimeout(() => {
                  (this.lastVelocity = this.velocity),
                    (this.velocity = 0),
                    (this.isScrolling = !1),
                    this.emit();
                }, 400));
          }
        }),
        (x.lenisVersion = "1.1.9"),
        (t && t !== document.documentElement && t !== document.body) || (t = x),
        (this.options = {
          wrapper: t,
          content: o,
          wheelEventsTarget: i,
          eventsTarget: f,
          smoothWheel: g,
          syncTouch: h,
          syncTouchLerp: s,
          touchInertiaMultiplier: u,
          duration: y,
          easing: F,
          lerp: T,
          infinite: S,
          gestureOrientation: m,
          orientation: v,
          touchMultiplier: O,
          wheelMultiplier: G,
          autoResize: w,
          prevent: W,
          virtualScroll: C,
          __experimental__naiveDimensions: _,
        }),
        (this.animate = new zr()),
        (this.emitter = new yr()),
        (this.dimensions = new Gr({ wrapper: t, content: o, autoResize: w })),
        this.updateClassName(),
        (this.userData = {}),
        (this.time = 0),
        (this.velocity = this.lastVelocity = 0),
        (this.isLocked = !1),
        (this.isStopped = !1),
        (this.isScrolling = !1),
        (this.targetScroll = this.animatedScroll = this.actualScroll),
        this.options.wrapper.addEventListener(
          "scroll",
          this.onNativeScroll,
          !1
        ),
        this.options.wrapper.addEventListener(
          "pointerdown",
          this.onPointerDown,
          !1
        ),
        (this.virtualScroll = new _r(f, {
          touchMultiplier: O,
          wheelMultiplier: G,
        })),
        this.virtualScroll.on("scroll", this.onVirtualScroll);
    }
    destroy() {
      this.emitter.destroy(),
        this.options.wrapper.removeEventListener(
          "scroll",
          this.onNativeScroll,
          !1
        ),
        this.options.wrapper.removeEventListener(
          "pointerdown",
          this.onPointerDown,
          !1
        ),
        this.virtualScroll.destroy(),
        this.dimensions.destroy(),
        this.cleanUpClassName();
    }
    on(t, o) {
      return this.emitter.on(t, o);
    }
    off(t, o) {
      return this.emitter.off(t, o);
    }
    setScroll(t) {
      this.isHorizontal
        ? (this.rootElement.scrollLeft = t)
        : (this.rootElement.scrollTop = t);
    }
    resize() {
      this.dimensions.resize();
    }
    emit() {
      this.emitter.emit("scroll", this);
    }
    reset() {
      (this.isLocked = !1),
        (this.isScrolling = !1),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        (this.lastVelocity = this.velocity = 0),
        this.animate.stop();
    }
    start() {
      this.isStopped && ((this.isStopped = !1), this.reset());
    }
    stop() {
      this.isStopped ||
        ((this.isStopped = !0), this.animate.stop(), this.reset());
    }
    raf(t) {
      let o = t - (this.time || t);
      (this.time = t), this.animate.advance(0.001 * o);
    }
    scrollTo(
      t,
      {
        offset: o = 0,
        immediate: i = !1,
        lock: f = !1,
        duration: g = this.options.duration,
        easing: h = this.options.easing,
        lerp: s = this.options.lerp,
        onStart: u,
        onComplete: y,
        force: F = !1,
        programmatic: T = !0,
        userData: S = {},
      } = {}
    ) {
      if ((!this.isStopped && !this.isLocked) || F) {
        if (typeof t == "string" && ["top", "left", "start"].includes(t)) t = 0;
        else if (typeof t == "string" && ["bottom", "right", "end"].includes(t))
          t = this.limit;
        else {
          let v;
          if (
            (typeof t == "string"
              ? (v = document.querySelector(t))
              : t instanceof HTMLElement && t?.nodeType && (v = t),
            v)
          ) {
            if (this.options.wrapper !== x) {
              let O = this.rootElement.getBoundingClientRect();
              o -= this.isHorizontal ? O.left : O.top;
            }
            let m = v.getBoundingClientRect();
            t = (this.isHorizontal ? m.left : m.top) + this.animatedScroll;
          }
        }
        if (
          typeof t == "number" &&
          ((t += o),
          (t = Math.round(t)),
          this.options.infinite
            ? T && (this.targetScroll = this.animatedScroll = this.scroll)
            : (t = kt(0, t, this.limit)),
          t !== this.targetScroll)
        ) {
          if (((this.userData = S), i))
            return (
              (this.animatedScroll = this.targetScroll = t),
              this.setScroll(this.scroll),
              this.reset(),
              this.preventNextNativeScrollEvent(),
              this.emit(),
              y?.(this),
              void (this.userData = {})
            );
          T || (this.targetScroll = t),
            this.animate.fromTo(this.animatedScroll, t, {
              duration: g,
              easing: h,
              lerp: s,
              onStart: () => {
                f && (this.isLocked = !0),
                  (this.isScrolling = "smooth"),
                  u?.(this);
              },
              onUpdate: (v, m) => {
                (this.isScrolling = "smooth"),
                  (this.lastVelocity = this.velocity),
                  (this.velocity = v - this.animatedScroll),
                  (this.direction = Math.sign(this.velocity)),
                  (this.animatedScroll = v),
                  this.setScroll(this.scroll),
                  T && (this.targetScroll = v),
                  m || this.emit(),
                  m &&
                    (this.reset(),
                    this.emit(),
                    y?.(this),
                    (this.userData = {}),
                    this.preventNextNativeScrollEvent());
              },
            });
        }
      }
    }
    preventNextNativeScrollEvent() {
      (this.__preventNextNativeScrollEvent = !0),
        requestAnimationFrame(() => {
          delete this.__preventNextNativeScrollEvent;
        });
    }
    get rootElement() {
      return this.options.wrapper === x
        ? document.documentElement
        : this.options.wrapper;
    }
    get limit() {
      return this.options.__experimental__naiveDimensions
        ? this.isHorizontal
          ? this.rootElement.scrollWidth - this.rootElement.clientWidth
          : this.rootElement.scrollHeight - this.rootElement.clientHeight
        : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
    }
    get isHorizontal() {
      return this.options.orientation === "horizontal";
    }
    get actualScroll() {
      return this.isHorizontal
        ? this.rootElement.scrollLeft
        : this.rootElement.scrollTop;
    }
    get scroll() {
      return this.options.infinite
        ? (function (o, i) {
            return ((o % i) + i) % i;
          })(this.animatedScroll, this.limit)
        : this.animatedScroll;
    }
    get progress() {
      return this.limit === 0 ? 1 : this.scroll / this.limit;
    }
    get isScrolling() {
      return this.__isScrolling;
    }
    set isScrolling(t) {
      this.__isScrolling !== t &&
        ((this.__isScrolling = t), this.updateClassName());
    }
    get isStopped() {
      return this.__isStopped;
    }
    set isStopped(t) {
      this.__isStopped !== t &&
        ((this.__isStopped = t), this.updateClassName());
    }
    get isLocked() {
      return this.__isLocked;
    }
    set isLocked(t) {
      this.__isLocked !== t && ((this.__isLocked = t), this.updateClassName());
    }
    get isSmooth() {
      return this.isScrolling === "smooth";
    }
    get className() {
      let t = "lenis";
      return (
        this.isStopped && (t += " lenis-stopped"),
        this.isLocked && (t += " lenis-locked"),
        this.isScrolling && (t += " lenis-scrolling"),
        this.isScrolling === "smooth" && (t += " lenis-smooth"),
        t
      );
    }
    updateClassName() {
      this.cleanUpClassName(),
        (this.rootElement.className =
          `${this.rootElement.className} ${this.className}`.trim());
    }
    cleanUpClassName() {
      this.rootElement.className = this.rootElement.className
        .replace(/lenis(-\w+)?/g, "")
        .trim();
    }
  };
function Fa(r) {
  let { intensity: t } = r,
    o = R(null);
  return (
    E(() => {
      if (o.current)
        try {
          o.current.scrollTo(0, { immediate: !0 });
        } catch (i) {
          console.error("Error scrolling to top:", i);
        }
    }, [o]),
    E(() => {
      let i = () => {
        try {
          let h = document.querySelector("[data-frameruni-stop-scroll]"),
            s = document.documentElement,
            u = s && s.style && s.style.overflow === "hidden";
          o.current && (h || u ? o.current.stop() : o.current.start());
        } catch (h) {
          console.error("Error in checkForStopScroll:", h);
        }
      };
      i();
      let f, g;
      try {
        (f = new MutationObserver(i)),
          (g = new MutationObserver(i)),
          document &&
            document.documentElement &&
            (f.observe(document.documentElement, {
              childList: !0,
              subtree: !0,
              attributes: !0,
              attributeFilter: ["data-frameruni-stop-scroll"],
            }),
            g.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"],
            }));
      } catch (h) {
        console.error("Error setting up observers:", h);
      }
      return () => {
        try {
          f && f.disconnect(), g && g.disconnect();
        } catch (h) {
          console.error("Error disconnecting observers:", h);
        }
      };
    }, []),
    E(() => {
      try {
        if (!document) return;
        let i = document.getElementsByTagName("*");
        for (let f = 0; f < i.length; f++) {
          let g = i[f];
          if (g)
            try {
              let h = x.getComputedStyle(g);
              h &&
                h.getPropertyValue("overflow") === "auto" &&
                g.setAttribute("data-lenis-prevent", "true");
            } catch (h) {
              console.error("Error getting computed style:", h);
            }
        }
      } catch (i) {
        console.error("Error in overflow detection:", i);
      }
    }, []),
    E(() => {
      try {
        if (typeof tr != "function") {
          console.error("Lenis is not available");
          return;
        }
        o.current = new tr({ duration: (t || 10) / 10 });
        let i = (g) => {
            if (o.current)
              try {
                o.current.raf(g), requestAnimationFrame(i);
              } catch (h) {
                console.error("Error in animation frame:", h);
              }
          },
          f = requestAnimationFrame(i);
        return () => {
          if ((cancelAnimationFrame(f), o.current))
            try {
              o.current.destroy(), (o.current = null);
            } catch (g) {
              console.error("Error destroying Lenis:", g);
            }
        };
      } catch (i) {
        return console.error("Error initializing Lenis:", i), () => {};
      }
    }, [t]),
    E(() => {
      try {
        if (!document || !o.current) return;
        let i = Array.from(document.querySelectorAll("a[href]") || [])
            .filter((h) => {
              if (!h) return !1;
              let s = h;
              if (!s.href) return !1;
              let u =
                  s.href.startsWith(x.location.origin) ||
                  s.href.startsWith("./") ||
                  s.href.startsWith("/"),
                y = s.href.includes("#");
              return u && y;
            })
            .map((h) => {
              try {
                let s = h,
                  u = s.href.includes("#") ? `#${s.href.split("#").pop()}` : "",
                  y = u ? decodeURIComponent(u) : "",
                  F = 0;
                try {
                  if (y) {
                    let T = document.querySelector(y);
                    if (T) {
                      let S = x.getComputedStyle(T).scrollMarginTop;
                      F = (S && parseInt(S)) || 0;
                    }
                  }
                } catch (T) {
                  console.error("Error finding target element:", T);
                }
                return { href: u, scrollMargin: F, anchorElement: s };
              } catch (s) {
                return console.error("Error processing anchor:", s), null;
              }
            })
            .filter(Boolean),
          f = (h, s, u) => {
            try {
              h && h.preventDefault && h.preventDefault(),
                o.current && s && o.current.scrollTo(s, { offset: -(u || 0) });
            } catch (y) {
              console.error("Error in anchor click handler:", y);
            }
          },
          g = i.map(
            ({ href: h, scrollMargin: s }) =>
              (u) =>
                f(u, h, s)
          );
        return (
          i.forEach(({ anchorElement: h }, s) => {
            h && g[s] && h.addEventListener("click", g[s]);
          }),
          () => {
            i.forEach(({ anchorElement: h }, s) => {
              h && g[s] && h.removeEventListener("click", g[s]);
            });
          }
        );
      } catch (i) {
        return console.error("Error setting up anchor links:", i), () => {};
      }
    }, [o]),
    e("div", { style: r.style })
  );
}
var Wr = Fe(
    Fa,
    [
      "html.lenis { height: auto; }",
      ".lenis.lenis-smooth { scroll-behavior: auto !important; }",
      ".lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }",
      ".lenis.lenis-stopped { overflow: hidden; }",
      ".lenis.lenis-scrolling iframe { pointer-events: none; }",
    ],
    ""
  ),
  jr = Wr;
Wr.displayName = "Smooth Scroll";
ae(Wr, {
  intensity: {
    title: "Intensity",
    type: l.Number,
    defaultValue: 10,
    min: 0,
    description:
      "More components at [Framer University](https://frameruni.link/cc).",
  },
});
var qr,
  Ft = (r) => {
    if (!qr) {
      let t = function (o, i) {
        return r.createElement(
          "svg",
          {
            width: "100%",
            height: "1.5em",
            strokeWidth: 1.5,
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            color: "currentColor",
            ref: i,
            ...o,
          },
          r.createElement("path", {
            d: "M3 9.5L12 4l9 5.5M19 13v6.4a.6.6 0 01-.6.6H5.6a.6.6 0 01-.6-.6V13",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          })
        );
      };
      qr = r.forwardRef(t);
    }
    return qr;
  };
var Hr = [
    "Accessibility",
    "AccessibilitySign",
    "AccessibilityTech",
    "Activity",
    "AddCircledOutline",
    "AddDatabaseScript",
    "AddFolder",
    "AddFrame",
    "AddHexagon",
    "AddKeyframe",
    "AddKeyframeAlt",
    "AddKeyframes",
    "AddLens",
    "AddPage",
    "AddPinAlt",
    "AddSelection",
    "AddSquare",
    "AddToCart",
    "AddUser",
    "Airplane",
    "AirplaneHelix",
    "AirplaneHelix45Deg",
    "AirplaneOff",
    "AirplaneRotation",
    "Airplay",
    "Alarm",
    "Album",
    "AlbumCarousel",
    "AlbumList",
    "AlbumOpen",
    "AlignBottomBox",
    "AlignCenter",
    "AlignJustify",
    "AlignLeft",
    "AlignLeftBox",
    "AlignRight",
    "AlignRightBox",
    "AlignTopBox",
    "Antenna",
    "AntennaOff",
    "AntennaSignal",
    "AppNotification",
    "Apple",
    "AppleHalf",
    "AppleHalfAlt",
    "AppleImac2021",
    "AppleImac2021Side",
    "AppleSwift",
    "ArSymbol",
    "Archery",
    "Archive",
    "AreaSearch",
    "ArrowArchery",
    "ArrowDown",
    "ArrowDownCircled",
    "ArrowLeft",
    "ArrowLeftCircled",
    "ArrowRight",
    "ArrowRightCircled",
    "ArrowSeparate",
    "ArrowUnion",
    "ArrowUnionVertical",
    "ArrowUp",
    "ArrowUpCircled",
    "Asana",
    "Attachment",
    "AutoFlash",
    "Bag",
    "BasketBall",
    "BasketBallAlt",
    "BasketballField",
    "Battery25",
    "Battery50",
    "Battery75",
    "BatteryCharging",
    "BatteryEmpty",
    "BatteryFull",
    "BatteryIndicator",
    "BatteryWarning",
    "BeachBag",
    "BeachBagBig",
    "Bell",
    "BellNotification",
    "BellOff",
    "Bicycle",
    "Bin",
    "BinAdd",
    "BinFull",
    "BinHalf",
    "BinMinus",
    "Bluetooth",
    "Bold",
    "BoldSquareOutline",
    "BookmarkCircled",
    "BookmarkEmpty",
    "BorderBl",
    "BorderBottom",
    "BorderBr",
    "BorderInner",
    "BorderLeft",
    "BorderOut",
    "BorderRight",
    "BorderTl",
    "BorderTop",
    "BorderTr",
    "BounceLeft",
    "BounceRight",
    "BowlingBall",
    "Box",
    "BoxIso",
    "BoxingGlove",
    "BubbleDownload",
    "BubbleError",
    "BubbleIncome",
    "BubbleOutcome",
    "BubbleSearch",
    "BubbleStar",
    "BubbleUpload",
    "BubbleWarning",
    "Building",
    "BusOutline",
    "BusStop",
    "Calculator",
    "Calendar",
    "Camera",
    "Cancel",
    "CarOutline",
    "Cart",
    "CartAlt",
    "Cash",
    "Cell4X4",
    "CenterAlign",
    "ChatAdd",
    "ChatBubble",
    "ChatBubbleCheck",
    "ChatBubbleCheck1",
    "ChatBubbleEmpty",
    "ChatBubbleError",
    "ChatBubbleQuestion",
    "ChatBubbleTranslate",
    "ChatBubbleWarning",
    "ChatLines",
    "ChatRemove",
    "Check",
    "CheckCircledOutline",
    "Chocolate",
    "Chromecast",
    "ChromecastActive",
    "Church",
    "ChurchAlt",
    "CinemaOld",
    "Circle",
    "City",
    "ClockOutline",
    "Closet",
    "Cloud",
    "CloudBookAlt",
    "CloudCheck",
    "CloudDesync",
    "CloudDownload",
    "CloudError",
    "CloudSunny",
    "CloudSync",
    "CloudUpload",
    "Code",
    "Codepen",
    "Coin",
    "CollageFrame",
    "Collapse",
    "ColorFilter",
    "ColorPicker",
    "ColorPickerEmpty",
    "Combine",
    "CompactDisc",
    "Compress",
    "CompressLines",
    "Computer",
    "ControlSlider",
    "Copy",
    "Copyright",
    "CornerBottomLeft",
    "CornerBottomRight",
    "CornerTopLeft",
    "CornerTopRight",
    "Cpu",
    "CpuWarning",
    "CrackedEgg",
    "CreativeCommons",
    "CreditCard",
    "CreditCard2",
    "Crop",
    "CropRotateBl",
    "CropRotateBr",
    "CropRotateTl",
    "CropRotateTr",
    "Css3",
    "CursorPointer",
    "Cut",
    "CutAlt",
    "Cycling",
    "DashFlag",
    "Dashboard",
    "DashboardDots",
    "DashboardSpeed",
    "DataTransferBoth",
    "DataTransferCheck",
    "DataTransferDown",
    "DataTransferUp",
    "DataTransferWarning",
    "DatabaseBackup",
    "DatabaseExport",
    "DatabaseMonitor",
    "DatabaseRestore",
    "DatabaseScript",
    "DatabaseSettings",
    "DatabaseStar",
    "DatabaseStats",
    "Db",
    "DbCheck",
    "DbError",
    "DbSearch",
    "DbStar",
    "DbWarning",
    "DeCompress",
    "DeleteCircledOutline",
    "DesignPencil",
    "Dialpad",
    "Display4K",
    "DivideSelection1",
    "DivideSelection2",
    "DocSearch",
    "DocSearchAlt",
    "DocStar",
    "DocStarAlt",
    "Dollar",
    "DomoticIssue",
    "Donate",
    "DoubleCheck",
    "DownRoundArrow",
    "Download",
    "DragHandGesture",
    "Drawer",
    "Dribbble",
    "Droplet",
    "DropletHalf",
    "EaseIn",
    "EaseInControlPoint",
    "EaseInOut",
    "EaseOut",
    "EaseOutControlPoint",
    "Edit",
    "EditPencil",
    "Egg",
    "Eject",
    "ElectronicsChip",
    "Emoji",
    "EmojiBall",
    "EmojiBlinkLeft",
    "EmojiBlinkRight",
    "EmojiLookBottom",
    "EmojiLookLeft",
    "EmojiLookRight",
    "EmojiLookTop",
    "EmojiQuite",
    "EmojiReally",
    "EmojiSad",
    "EmojiSatisfied",
    "EmojiSingLeft",
    "EmojiSingLeftNote",
    "EmojiSingRight",
    "EmojiSingRightNote",
    "EmojiSurprise",
    "EmojiSurpriseAlt",
    "EmojiTalkingAngry",
    "EmojiTalkingHappy",
    "EmojiThinkLeft",
    "EmojiThinkRight",
    "EmptyPage",
    "Enlarge",
    "EnlargeRoundArrow",
    "Euro",
    "EuroSquare",
    "EvCharge",
    "EvChargeAlt",
    "EvPlug",
    "EvPlugCharging",
    "EvPlugError",
    "EvStation",
    "Exclude",
    "Expand",
    "ExpandLines",
    "EyeAlt",
    "EyeClose",
    "EyeEmpty",
    "EyeOff",
    "FaceId",
    "Facebook",
    "FacebookSquared",
    "Farm",
    "FastArrowDown",
    "FastArrowDownBox",
    "FastArrowLeft",
    "FastArrowLeftBox",
    "FastArrowRight",
    "FastArrowRightBox",
    "FastArrowTop",
    "FastArrowUpBox",
    "FastBottomCircle",
    "FastLeftCircle",
    "FastRightCircle",
    "FastTopCircle",
    "Female",
    "Figma",
    "FileNotFound",
    "Filter",
    "FilterAlt",
    "Finder",
    "Fingerprint",
    "FingerprintCircled",
    "FingerprintCircledOk",
    "FingerprintPhone",
    "FingerprintScan",
    "FingerprintSquared",
    "Fishing",
    "Flare",
    "Flash",
    "FlashOff",
    "Flip",
    "FlipReverse",
    "Flower",
    "Fog",
    "Folder",
    "FolderAlert",
    "FontSize",
    "Football",
    "FootballBall",
    "ForwardOutline",
    "Frame",
    "FrameAlt",
    "FrameAltEmpty",
    "FrameSelect",
    "FrameSimple",
    "FrameTool",
    "Fridge",
    "Fx",
    "Garage",
    "Gas",
    "GasTank",
    "GasTankDrop",
    "Gift",
    "GitBranch",
    "GitCommit",
    "GitHub",
    "GitHubOutline",
    "GitLabFull",
    "GitMerge",
    "GlassEmpty",
    "GlassHalf",
    "GlassHalfAlt",
    "Glasses",
    "Golf",
    "Google",
    "GoogleCircled",
    "GoogleDocs",
    "GoogleDrive",
    "GoogleDriveCheck",
    "GoogleDriveSync",
    "GoogleDriveWarning",
    "GoogleHome",
    "GoogleOne",
    "Gps",
    "GraphDown",
    "GraphUp",
    "GridAdd",
    "GridMinus",
    "GridRemove",
    "Group",
    "Gym",
    "HalfMoon",
    "HandBrake",
    "Handbag",
    "HardDrive",
    "Hat",
    "Hd",
    "Hdr",
    "Headset",
    "HeadsetCharge",
    "HeadsetHelp",
    "HeadsetIssue",
    "HealthShield",
    "Healthcare",
    "Heart",
    "HeavyRain",
    "Heptagon",
    "HerSlips",
    "HesaWarningOutline",
    "Hexagon",
    "HexagonAlt",
    "HighPriority",
    "HistoricShield",
    "HistoricShieldAlt",
    "Home",
    "HomeAlt",
    "HomeAltSlim",
    "HomeAltSlimHoriz",
    "HomeHospital",
    "HomeSimple",
    "HomeSimpleDoor",
    "HomeUser",
    "Hospital",
    "HospitalSign",
    "Hourglass",
    "Html5",
    "Iconoir",
    "Import",
    "Industry",
    "InfoEmpty",
    "InputField",
    "InputSearch",
    "Instagram",
    "Intersect",
    "IntersectAlt",
    "IosSettings",
    "IrisScan",
    "Italic",
    "ItalicSquareOutline",
    "Journal",
    "JournalPage",
    "KeyAlt",
    "KeyAltBack",
    "KeyAltMinus",
    "KeyAltPlus",
    "KeyAltRemove",
    "Keyframe",
    "KeyframeAlignCenter",
    "KeyframePosition",
    "Keyframes",
    "KeyframesCouple",
    "LabelOutline",
    "Lamp",
    "Language",
    "Laptop",
    "LaptopCharging",
    "LaptopFix",
    "LaptopIssue",
    "LargeSuitcase",
    "LayoutLeft",
    "LayoutRight",
    "Leaderboard",
    "LeaderboardStar",
    "LeftRoundArrow",
    "Lens",
    "Lifebelt",
    "LightBulb",
    "LightBulbOff",
    "LightBulbOn",
    "LineSpace",
    "Linear",
    "Link",
    "LinkedIn",
    "List",
    "LoadActionFloppy",
    "Lock",
    "LockKey",
    "LogDenied",
    "LogIn",
    "LogOut",
    "LongArrowDownLeft",
    "LongArrowDownRight",
    "LongArrowLeftDown",
    "LongArrowLeftUp",
    "LongArrowRightDown",
    "LongArrowRightUp",
    "LongArrowRightUp1",
    "LongArrowUpLeft",
    "LongArrowUpRight",
    "LotOfCash",
    "MacControlKey",
    "MacDock",
    "MacOptionKey",
    "MacOsWindow",
    "Mail",
    "MailOpened",
    "Male",
    "Map",
    "MapIssue",
    "MapsArrow",
    "MapsArrowDiagonal",
    "MapsArrowIssue",
    "MapsGoStraight",
    "MapsTurnBack",
    "MapsTurnLeft",
    "MapsTurnRight",
    "MaskSquare",
    "Maximize",
    "Medal",
    "Medal1St",
    "Medium",
    "Megaphone",
    "Menu",
    "MenuScale",
    "Message",
    "MessageAlert",
    "MessageText",
    "Metro",
    "Mic",
    "MicAdd",
    "MicCheck",
    "MicMute",
    "MicRemove",
    "MicSpeaking",
    "MicWarning",
    "Minus",
    "Minus1",
    "MinusHexagon",
    "MinusPinAlt",
    "MinusSquare",
    "MissingFont",
    "ModernTv",
    "ModernTv4K",
    "MoneySquare",
    "MoonSat",
    "MoreHoriz",
    "MoreVert",
    "MouseButtonLeft",
    "MouseButtonRight",
    "MouseScrollWheel",
    "MoveDown",
    "MoveLeft",
    "MoveRight",
    "MoveRuler",
    "MoveUp",
    "Movie",
    "MultiBubble",
    "MultiMacOsWindow",
    "MultiWindow",
    "MultiplePages",
    "MultiplePagesAdd",
    "MultiplePagesDelete",
    "MultiplePagesEmpty",
    "MultiplePagesRemove",
    "Music1",
    "Music1Add",
    "Music2",
    "Music2Add",
    "NavArrowDown",
    "NavArrowLeft",
    "NavArrowRight",
    "NavArrowUp",
    "Navigator",
    "NavigatorAlt",
    "Network",
    "NetworkAlt",
    "NetworkLeft",
    "NetworkRight",
    "NoBattery",
    "NoCoin",
    "NoCreditCard",
    "NoLock",
    "NoSmoking",
    "Notes",
    "Octagon",
    "OilIndustry",
    "OpenInBrowser",
    "OpenInWindow",
    "OpenVpn",
    "OrangeHalf",
    "OrangeSlice",
    "OrangeSliceAlt",
    "Page",
    "PageFlip",
    "PageSearch",
    "PageStar",
    "Palette",
    "PanoramaEnlarge",
    "PanoramaReduce",
    "Pants",
    "PantsAlt",
    "PasswordCursor",
    "PasswordError",
    "PasswordPass",
    "PauseOutline",
    "PcMouse",
    "PenConnectBluetooth",
    "PenConnectWifi",
    "PenTablet",
    "PenTabletConnectUsb",
    "PenTabletConnectWifi",
    "Pentagon",
    "Percentage",
    "PercentageRound",
    "PercentageSquare",
    "PharmacyCircledCross",
    "PharmacySquaredCross",
    "Phone",
    "PhoneAdd",
    "PhoneDelete",
    "PhoneDisabled",
    "PhoneIncome",
    "PhoneOutcome",
    "PhonePaused",
    "PhoneRemove",
    "Pin",
    "PinAlt",
    "PizzaSlice",
    "Planet",
    "PlanetAlt",
    "PlanetSat",
    "PlayOutline",
    "Playlist",
    "PlaylistAdd",
    "PlaylistPlay",
    "PlugTypeA",
    "PlugTypeC",
    "PlugTypeG",
    "PlugTypeL",
    "Plus",
    "Pocket",
    "Position",
    "PositionAlign",
    "Pound",
    "PrecisionTool",
    "Printer",
    "PrinterAlt",
    "PrintingPage",
    "PriorityDown",
    "PriorityUp",
    "ProfileCircled",
    "Prohibition",
    "QuestionMark",
    "QuestionMarkCircle",
    "Rain",
    "ReceiveDollars",
    "ReceiveEuros",
    "ReceivePounds",
    "ReceiveYens",
    "Redo",
    "RedoAction",
    "RedoCircle",
    "Reduce",
    "ReduceRoundArrow",
    "Refresh",
    "RefreshCircular",
    "RefreshDouble",
    "ReminderHandGesture",
    "RemoveDatabaseScript",
    "RemoveEmpty",
    "RemoveFolder",
    "RemoveFrame",
    "RemoveFromCart",
    "RemoveKeyframe",
    "RemoveKeyframeAlt",
    "RemoveKeyframes",
    "RemovePage",
    "RemovePinAlt",
    "RemoveSelection",
    "RemoveSquare",
    "RemoveUser",
    "Repeat",
    "RepeatOnce",
    "ReportColumns",
    "Reports",
    "RewindOutline",
    "Rhombus",
    "RightRoundArrow",
    "Rings",
    "RotateCameraLeft",
    "RotateCameraRight",
    "RssFeed",
    "RssFeedSquared",
    "Ruler",
    "RulerAdd",
    "RulerCombine",
    "RulerRemove",
    "Running",
    "Sandals",
    "SaveActionFloppy",
    "SaveFloppyDisk",
    "ScaleFrameEnlarge",
    "ScaleFrameReduce",
    "Scanning",
    "Scarf",
    "Scissor",
    "ScissorAlt",
    "SeaAndSun",
    "SeaWaves",
    "Search",
    "SearchFont",
    "SecurityPass",
    "Selection",
    "SelectiveTool",
    "SendDollars",
    "SendEuros",
    "SendPounds",
    "SendYens",
    "Server",
    "ServerConnection",
    "Settings",
    "SettingsCloud",
    "SettingsProfiles",
    "ShareAndroid",
    "ShareIos",
    "Shield",
    "ShieldAdd",
    "ShieldAlert",
    "ShieldAlt",
    "ShieldBroken",
    "ShieldCheck",
    "ShieldCross",
    "ShieldDownload",
    "ShieldEye",
    "ShieldLoading",
    "ShieldMinus",
    "ShieldQuestion",
    "ShieldSearch",
    "ShieldUpload",
    "Shop",
    "ShopAlt",
    "ShoppingBag",
    "ShoppingBagAdd",
    "ShoppingBagAlt",
    "ShoppingBagArrowDown",
    "ShoppingBagArrowUp",
    "ShoppingBagCheck",
    "ShoppingBagIssue",
    "ShoppingBagRemove",
    "ShoppingCode",
    "ShoppingCodeCheck",
    "ShoppingCodeError",
    "ShortPants",
    "ShortPantsAlt",
    "Shuffle",
    "SimpleCart",
    "SingleTapGesture",
    "Skateboard",
    "Skateboarding",
    "SkipNextOutline",
    "SkipPrevOutline",
    "SmallShop",
    "SmallShopAlt",
    "SmartphoneDevice",
    "Smoking",
    "Snow",
    "SnowFlake",
    "Soap",
    "SoccerBall",
    "SortDown",
    "SortUp",
    "SoundHigh",
    "SoundLow",
    "SoundMin",
    "SoundOff",
    "SpockHandGesture",
    "Square",
    "StarDashed",
    "StarHalfDashed",
    "StarOutline",
    "StatDown",
    "StatUp",
    "StatsReport",
    "StatsSquareDown",
    "StatsSquareUp",
    "Stretching",
    "StyleBorder",
    "Substract",
    "Suggestion",
    "SunLight",
    "Swimming",
    "SwipeDownGesture",
    "SwipeLeftGesture",
    "SwipeRightGesture",
    "SwipeUpGesture",
    "SwitchOffOutline",
    "SwitchOnOutline",
    "SystemRestart",
    "SystemShut",
    "Table",
    "Table2Columns",
    "TableRows",
    "Telegram",
    "TelegramCircled",
    "TennisBall",
    "TennisBallAlt",
    "TerminalOutline",
    "TerminalSimple",
    "Text",
    "TextAlt",
    "TextSize",
    "ThreeStars",
    "Thunderstorm",
    "TikTok",
    "Timer",
    "TimerOff",
    "Tower",
    "TowerCheck",
    "TowerNoAccess",
    "TowerWarning",
    "Trademark",
    "TrainOutline",
    "Tram",
    "TransitionBottom",
    "TransitionLeft",
    "TransitionRight",
    "TransitionTop",
    "Translate",
    "Trash",
    "Treadmill",
    "Trekking",
    "Trello",
    "Triangle",
    "TriangleFlag",
    "TriangleFlagCircle",
    "TriangleFlagFull",
    "Trophy",
    "Tunnel",
    "Tv",
    "TvFix",
    "TvIssue",
    "Twitter",
    "TwitterVerifiedBadge",
    "Type",
    "UmbrellaFull",
    "Underline",
    "Undo",
    "UndoAction",
    "UndoCircle",
    "Union",
    "UnionAlt",
    "UnionHorizAlt",
    "Unity",
    "Unity5",
    "UpRoundArrow",
    "Upload",
    "UploadSquareOutline",
    "Usb",
    "User",
    "UserBag",
    "UserCart",
    "UserCircleAlt",
    "UserScan",
    "UserSquareAlt",
    "VerifiedBadge",
    "VerifiedUser",
    "VideoCamera",
    "VideoCameraOff",
    "ViewColumns2",
    "ViewColumns3",
    "ViewGrid",
    "ViewStructureDown",
    "ViewStructureUp",
    "Voice",
    "VoiceCircled",
    "VoiceCircledLock",
    "VoiceError",
    "VoiceOk",
    "VoicePhone",
    "VoiceScan",
    "VoiceSquared",
    "VrSymbol",
    "Waist",
    "Walking",
    "WarningSquareOutline",
    "WebWindow",
    "WebWindowClose",
    "Weight",
    "WeightAlt",
    "WhiteFlag",
    "Wifi",
    "WifiIssue",
    "WifiOff",
    "WifiSignalNone",
    "Wind",
    "WrapText",
    "Wristwatch",
    "Yen",
    "YenSquare",
    "Yoga",
    "YouTube",
    "ZoomIn",
    "ZoomOut",
  ],
  Ia = "https://framer.com/m/iconoir-icons/",
  Ta = Hr.reduce((r, t) => ((r[t.toLowerCase()] = t), r), {});
function q(r) {
  let {
      color: t,
      selectByList: o,
      iconSearch: i,
      iconSelection: f,
      onClick: g,
      onMouseDown: h,
      onMouseUp: s,
      onMouseEnter: u,
      onMouseLeave: y,
      mirrored: F,
    } = r,
    T = R(!1),
    S = xr(Hr, o, i, f, Ta),
    [v, m] = ne(S === "Home" ? Ft(ge) : null);
  async function O() {
    try {
      let C = await import(`${Ia}${S}.js@0.0.11`);
      T.current && m(C.default(ge));
    } catch {
      T.current && m(null);
    }
  }
  E(
    () => (
      (T.current = !0),
      O(),
      () => {
        T.current = !1;
      }
    ),
    [S]
  );
  let w = me.current() === me.canvas ? e(gr, {}) : null;
  return e("div", {
    style: { display: "contents" },
    onClick: g,
    onMouseEnter: u,
    onMouseLeave: y,
    onMouseDown: h,
    onMouseUp: s,
    children: v
      ? e(v, {
          size: "100$%",
          style: {
            width: "100%",
            height: "100%",
            transform: F ? "scale(-1, 1)" : void 0,
          },
          color: t,
        })
      : w,
  });
}
q.displayName = "Iconoir";
q.defaultProps = {
  width: 24,
  height: 24,
  iconSelection: "Home",
  iconSearch: "Home",
  color: "#66F",
  selectByList: !0,
  mirrored: !1,
};
ae(q, {
  selectByList: {
    type: l.Boolean,
    title: "Select",
    enabledTitle: "List",
    disabledTitle: "Search",
    defaultValue: q.defaultProps.selectByList,
  },
  iconSelection: {
    type: l.Enum,
    options: Hr,
    defaultValue: q.defaultProps.iconSelection,
    title: "Name",
    hidden: ({ selectByList: r }) => !r,
    description:
      "Find every icon name on the [Iconoir site](https://iconoir.com/)",
  },
  iconSearch: {
    type: l.String,
    title: "Name",
    placeholder: "Menu, Wifi, Box\u2026",
    hidden: ({ selectByList: r }) => r,
  },
  mirrored: {
    type: l.Boolean,
    enabledTitle: "Yes",
    disabledTitle: "No",
    defaultValue: q.defaultProps.mirrored,
  },
  color: { type: l.Color, title: "Color", defaultValue: q.defaultProps.color },
  ...ur,
});
var Aa = ["V8su2RqUR", "M2bJjRGCI", "NayBxlxLK"],
  Pa = "framer-zdk7e",
  La = {
    M2bJjRGCI: "framer-v-12s2gew",
    NayBxlxLK: "framer-v-paqr0l",
    V8su2RqUR: "framer-v-1sfgbnj",
  };
function De(r, ...t) {
  let o = {};
  return t?.forEach((i) => i && Object.assign(o, r[i])), o;
}
var Ua = {
    delay: 0,
    duration: 2,
    ease: [0.59, 0.25, 0.12, 1.17],
    type: "tween",
  },
  Xr = { delay: 0, duration: 1, ease: [0.59, 0.25, 0.12, 1.17], type: "tween" },
  Oa = {
    delay: 0.3,
    duration: 1,
    ease: [0.59, 0.25, 0.12, 1.17],
    type: "tween",
  },
  ar = ({ value: r, children: t }) => {
    let o = Ge(ke),
      i = r ?? o.transition,
      f = J(() => ({ ...o, transition: i }), [JSON.stringify(i)]);
    return e(ke.Provider, { value: f, children: t });
  },
  Zr = {
    delay: 0,
    duration: 0.8,
    ease: [0.59, 0.25, 0.12, 1.17],
    type: "tween",
  },
  It = {
    delay: 0.2,
    duration: 0.8,
    ease: [0.59, 0.25, 0.12, 1.17],
    type: "tween",
  },
  Yr = (r, t) => `translateX(-50%) ${t}`,
  Jr = (r, t) => `translate(-50%, -50%) ${t}`,
  Tt = {
    delay: 0.1,
    duration: 0.8,
    ease: [0.59, 0.25, 0.12, 1.17],
    type: "tween",
  },
  Ba = c.create(a),
  Ea = { Arrive: "M2bJjRGCI", Leave: "NayBxlxLK", Start: "V8su2RqUR" },
  Ma = ({
    bGColor: r,
    height: t,
    id: o,
    width: i,
    word1: f,
    word2: g,
    word3: h,
    ...s
  }) => ({
    ...s,
    h2U6SEpV8: h ?? s.h2U6SEpV8 ?? "Fantastic",
    iIUQPw3lX:
      r ??
      s.iIUQPw3lX ??
      "var(--token-bf966309-2582-4df8-98f4-f091ce81e703, rgb(19, 20, 21))",
    o5E44Uq1b: f ?? s.o5E44Uq1b ?? "Welcome",
    variant: Ea[s.variant] ?? s.variant ?? "V8su2RqUR",
    xAkQge1qF: g ?? s.xAkQge1qF ?? "to",
  }),
  Da = (r, t) =>
    r.layoutDependency ? t.join("-") + r.layoutDependency : t.join("-"),
  Na = Ce(function (r, t) {
    let o = R(null),
      i = t ?? o,
      f = Se(),
      { activeLocale: g, setLocale: h } = Oe(),
      s = Be(),
      {
        style: u,
        className: y,
        layoutId: F,
        variant: T,
        o5E44Uq1b: S,
        xAkQge1qF: v,
        h2U6SEpV8: m,
        iIUQPw3lX: O,
        ...G
      } = Ma(r),
      {
        baseVariant: w,
        classNames: W,
        clearLoadingGesture: C,
        gestureHandlers: _,
        gestureVariant: M,
        isLoading: d,
        setGestureState: k,
        setVariant: A,
        variants: U,
      } = _e({
        cycleOrder: Aa,
        defaultVariant: "V8su2RqUR",
        ref: i,
        variant: T,
        variantClassNames: La,
      }),
      P = Da(r, U),
      { activeVariantCallback: j, delay: ee } = hr(w),
      z = j(async (...Z) => {
        await ee(() => A("M2bJjRGCI"), 1e3);
      }),
      Q = j(async (...Z) => {
        await ee(() => A("NayBxlxLK"), 3e3);
      });
    st(w, { default: z, M2bJjRGCI: Q, NayBxlxLK: void 0 });
    let X = ue(Pa, ...[]);
    return e(Ue, {
      id: F ?? f,
      children: e(Ba, {
        animate: U,
        initial: !1,
        children: e(ar, {
          value: Ua,
          ...De({ M2bJjRGCI: { value: Xr }, NayBxlxLK: { value: Xr } }, w, M),
          children: n(c.div, {
            ...G,
            ..._,
            className: ue(X, "framer-1sfgbnj", y, W),
            "data-framer-name": "Start",
            "data-highlight": !0,
            layoutDependency: P,
            layoutId: "V8su2RqUR",
            ref: i,
            style: { ...u },
            ...De(
              {
                M2bJjRGCI: { "data-framer-name": "Arrive" },
                NayBxlxLK: {
                  "data-framer-name": "Leave",
                  "data-highlight": void 0,
                },
              },
              w,
              M
            ),
            children: [
              e(ar, {
                value: Xr,
                ...De({ NayBxlxLK: { value: Oa } }, w, M),
                children: e(c.div, {
                  className: "framer-13qjehx",
                  "data-framer-name": "BG",
                  layoutDependency: P,
                  layoutId: "yz6oQDc4n",
                  style: { backgroundColor: O },
                }),
              }),
              e(c.div, {
                className: "framer-1rno9u2",
                "data-framer-name": "Text",
                layoutDependency: P,
                layoutId: "JBUF9Mk0G",
                children: n(c.div, {
                  className: "framer-lgb8sh",
                  layoutDependency: P,
                  layoutId: "Uq3yo79wS",
                  children: [
                    n(c.div, {
                      className: "framer-r1si7d",
                      "data-framer-name": "Texts",
                      layoutDependency: P,
                      layoutId: "vZidYIgp5",
                      children: [
                        e(ar, {
                          value: Zr,
                          ...De({ NayBxlxLK: { value: It } }, w, M),
                          children: n(c.div, {
                            className: "framer-1uk4jj1",
                            "data-framer-name": "Block",
                            layoutDependency: P,
                            layoutId: "VaxMuwQYh",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--font-selector":
                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                      "--framer-font-family":
                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                      "--framer-font-size": "71px",
                                      "--framer-letter-spacing": "-0.02em",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255)))",
                                    },
                                    children: "Welcome",
                                  }),
                                }),
                                className: "framer-xaq95y",
                                "data-framer-name": "Helper",
                                fonts: ["FS;Poppins-regular"],
                                layoutDependency: P,
                                layoutId: "yqGrxX_j1",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                  "--framer-paragraph-spacing": "0px",
                                  opacity: 0,
                                },
                                text: S,
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--font-selector": "RlM7U2F0b3NoaS1ib2xk",
                                      "--framer-font-family":
                                        '"Satoshi", "Satoshi Placeholder", sans-serif',
                                      "--framer-font-size": "71px",
                                      "--framer-font-weight": "700",
                                      "--framer-letter-spacing": "-0.02em",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255)))",
                                    },
                                    children: "Welcome",
                                  }),
                                }),
                                className: "framer-8z4wnm",
                                "data-framer-name": "Text",
                                fonts: ["FS;Satoshi-bold"],
                                layoutDependency: P,
                                layoutId: "WtWrBbgTn",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                  "--framer-paragraph-spacing": "0px",
                                },
                                text: S,
                                transformTemplate: Yr,
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...De(
                                  {
                                    M2bJjRGCI: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "71px",
                                            "--framer-letter-spacing":
                                              "-0.02em",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255)))",
                                          },
                                          children: "Welcome",
                                        }),
                                      }),
                                      fonts: ["FS;Poppins-regular"],
                                      transformTemplate: Jr,
                                    },
                                    NayBxlxLK: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "71px",
                                            "--framer-letter-spacing":
                                              "-0.02em",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255)))",
                                          },
                                          children: "Welcome",
                                        }),
                                      }),
                                      fonts: ["FS;Poppins-regular"],
                                    },
                                  },
                                  w,
                                  M
                                ),
                              }),
                            ],
                          }),
                        }),
                        e(ar, {
                          value: Zr,
                          ...De(
                            {
                              M2bJjRGCI: { value: Tt },
                              NayBxlxLK: { value: Tt },
                            },
                            w,
                            M
                          ),
                          children: n(c.div, {
                            className: "framer-jrsfjx",
                            "data-framer-name": "Block",
                            layoutDependency: P,
                            layoutId: "vwiM9zGGL",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--font-selector":
                                        "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                      "--framer-font-family":
                                        '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                      "--framer-font-size": "71px",
                                      "--framer-letter-spacing": "-0.02em",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                    },
                                    children: "to",
                                  }),
                                }),
                                className: "framer-18rr6b0",
                                "data-framer-name": "Helper",
                                fonts: ["CUSTOM;Teodor TRIAL Light Italic"],
                                layoutDependency: P,
                                layoutId: "zb5dNl1Ci",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                  "--framer-paragraph-spacing": "0px",
                                  opacity: 0,
                                },
                                text: v,
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--font-selector":
                                        "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                      "--framer-font-family":
                                        '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                      "--framer-font-size": "71px",
                                      "--framer-letter-spacing": "-0.02em",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                    },
                                    children: "to",
                                  }),
                                }),
                                className: "framer-1jmjwp3",
                                "data-framer-name": "Text",
                                fonts: ["CUSTOM;Teodor TRIAL Light Italic"],
                                layoutDependency: P,
                                layoutId: "Y6xfE4TwV",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                  "--framer-paragraph-spacing": "0px",
                                },
                                text: v,
                                transformTemplate: Yr,
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...De(
                                  { M2bJjRGCI: { transformTemplate: Jr } },
                                  w,
                                  M
                                ),
                              }),
                            ],
                          }),
                        }),
                        e(ar, {
                          value: Zr,
                          ...De({ M2bJjRGCI: { value: It } }, w, M),
                          children: n(c.div, {
                            className: "framer-1i8aoi4",
                            "data-framer-name": "Block",
                            layoutDependency: P,
                            layoutId: "no6vtiB0F",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--font-selector":
                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                      "--framer-font-family":
                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                      "--framer-font-size": "71px",
                                      "--framer-letter-spacing": "-0.02em",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "Fantastic",
                                  }),
                                }),
                                className: "framer-1dgbp7c",
                                "data-framer-name": "Helper",
                                fonts: ["FS;Poppins-regular"],
                                layoutDependency: P,
                                layoutId: "lYAryykfK",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                  "--framer-paragraph-spacing": "0px",
                                  opacity: 0,
                                },
                                text: m,
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--font-selector":
                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                      "--framer-font-family":
                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                      "--framer-font-size": "71px",
                                      "--framer-letter-spacing": "-0.02em",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "Fantastic",
                                  }),
                                }),
                                className: "framer-1w4fhhu",
                                "data-framer-name": "Text",
                                fonts: ["FS;Poppins-regular"],
                                layoutDependency: P,
                                layoutId: "ZmPsVz9Od",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                  "--framer-paragraph-spacing": "0px",
                                },
                                text: m,
                                transformTemplate: Yr,
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...De(
                                  { M2bJjRGCI: { transformTemplate: Jr } },
                                  w,
                                  M
                                ),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    e(c.div, {
                      className: "framer-6xpg2b",
                      "data-framer-name": "Line",
                      layoutDependency: P,
                      layoutId: "nWBuaHODe",
                      style: {
                        backgroundColor: "rgba(255, 255, 255, 0.24)",
                        opacity: 1,
                      },
                      variants: { NayBxlxLK: { opacity: 0 } },
                      children: e(c.div, {
                        className: "framer-qchb5z",
                        "data-framer-name": "Loader",
                        layoutDependency: P,
                        layoutId: "McKKQkFDi",
                        style: {
                          backgroundColor:
                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                        },
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
        }),
      }),
    });
  }),
  Va = [
    "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
    ".framer-zdk7e.framer-1h1b731, .framer-zdk7e .framer-1h1b731 { display: block; }",
    ".framer-zdk7e.framer-1sfgbnj { height: 800px; overflow: hidden; position: relative; width: 1200px; }",
    ".framer-zdk7e .framer-13qjehx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: calc(var(--framer-viewport-height, 100vh) * 1); justify-content: center; left: 0px; overflow: hidden; padding: 0px; position: absolute; right: 0px; top: 0px; }",
    ".framer-zdk7e .framer-1rno9u2 { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; justify-content: center; left: 0px; overflow: hidden; padding: 0px; position: absolute; right: 0px; top: 0px; }",
    ".framer-zdk7e .framer-lgb8sh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }",
    ".framer-zdk7e .framer-r1si7d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }",
    ".framer-zdk7e .framer-1uk4jj1, .framer-zdk7e .framer-jrsfjx, .framer-zdk7e .framer-1i8aoi4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 0px 8px 0px; position: relative; width: min-content; }",
    ".framer-zdk7e .framer-xaq95y, .framer-zdk7e .framer-18rr6b0, .framer-zdk7e .framer-1dgbp7c { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }",
    ".framer-zdk7e .framer-8z4wnm, .framer-zdk7e .framer-1jmjwp3, .framer-zdk7e .framer-1w4fhhu { -webkit-user-select: none; bottom: -100px; flex: none; height: auto; left: 50%; position: absolute; user-select: none; white-space: pre; width: auto; z-index: 1; }",
    ".framer-zdk7e .framer-6xpg2b { align-self: stretch; flex: none; height: 4px; overflow: hidden; position: relative; width: auto; }",
    ".framer-zdk7e .framer-qchb5z { flex: none; height: 2px; left: 0px; overflow: visible; position: absolute; top: calc(50.00000000000002% - 2px / 2); width: 0%; }",
    "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-zdk7e .framer-13qjehx, .framer-zdk7e .framer-1rno9u2, .framer-zdk7e .framer-lgb8sh, .framer-zdk7e .framer-r1si7d, .framer-zdk7e .framer-1uk4jj1, .framer-zdk7e .framer-jrsfjx, .framer-zdk7e .framer-1i8aoi4 { gap: 0px; } .framer-zdk7e .framer-13qjehx > *, .framer-zdk7e .framer-1uk4jj1 > *, .framer-zdk7e .framer-jrsfjx > *, .framer-zdk7e .framer-1i8aoi4 > * { margin: 0px; margin-bottom: calc(10px / 2); margin-top: calc(10px / 2); } .framer-zdk7e .framer-13qjehx > :first-child, .framer-zdk7e .framer-1rno9u2 > :first-child, .framer-zdk7e .framer-lgb8sh > :first-child, .framer-zdk7e .framer-1uk4jj1 > :first-child, .framer-zdk7e .framer-jrsfjx > :first-child, .framer-zdk7e .framer-1i8aoi4 > :first-child { margin-top: 0px; } .framer-zdk7e .framer-13qjehx > :last-child, .framer-zdk7e .framer-1rno9u2 > :last-child, .framer-zdk7e .framer-lgb8sh > :last-child, .framer-zdk7e .framer-1uk4jj1 > :last-child, .framer-zdk7e .framer-jrsfjx > :last-child, .framer-zdk7e .framer-1i8aoi4 > :last-child { margin-bottom: 0px; } .framer-zdk7e .framer-1rno9u2 > *, .framer-zdk7e .framer-lgb8sh > * { margin: 0px; margin-bottom: calc(20px / 2); margin-top: calc(20px / 2); } .framer-zdk7e .framer-r1si7d > * { margin: 0px; margin-left: calc(16px / 2); margin-right: calc(16px / 2); } .framer-zdk7e .framer-r1si7d > :first-child { margin-left: 0px; } .framer-zdk7e .framer-r1si7d > :last-child { margin-right: 0px; } }",
    ".framer-zdk7e.framer-v-12s2gew .framer-8z4wnm, .framer-zdk7e.framer-v-12s2gew .framer-1jmjwp3, .framer-zdk7e.framer-v-12s2gew .framer-1w4fhhu { bottom: unset; top: 49%; }",
    ".framer-zdk7e.framer-v-12s2gew .framer-qchb5z, .framer-zdk7e.framer-v-paqr0l .framer-qchb5z { width: 100%; }",
    ".framer-zdk7e.framer-v-paqr0l .framer-13qjehx { height: calc(var(--framer-viewport-height, 100vh) * 0.01); top: -120px; }",
    ".framer-zdk7e.framer-v-paqr0l .framer-8z4wnm, .framer-zdk7e.framer-v-paqr0l .framer-1jmjwp3, .framer-zdk7e.framer-v-paqr0l .framer-1w4fhhu { bottom: unset; top: -100px; }",
  ],
  nr = Fe(Na, Va, "framer-zdk7e"),
  Qr = nr;
nr.displayName = "Loader Comp";
nr.defaultProps = { height: 800, width: 1200 };
ae(nr, {
  variant: {
    options: ["V8su2RqUR", "M2bJjRGCI", "NayBxlxLK"],
    optionTitles: ["Start", "Arrive", "Leave"],
    title: "Variant",
    type: l.Enum,
  },
  o5E44Uq1b: {
    defaultValue: "Welcome",
    displayTextArea: !1,
    title: "Word 1",
    type: l.String,
  },
  xAkQge1qF: {
    defaultValue: "to",
    displayTextArea: !1,
    title: "Word 2",
    type: l.String,
  },
  h2U6SEpV8: {
    defaultValue: "Fantastic",
    displayTextArea: !1,
    title: "Word 3",
    type: l.String,
  },
  iIUQPw3lX: {
    defaultValue:
      'var(--token-bf966309-2582-4df8-98f4-f091ce81e703, rgb(19, 20, 21)) /* {"name":"2"} */',
    title: "BG Color",
    type: l.Color,
  },
});
Ee(
  nr,
  [
    {
      explicitInter: !0,
      fonts: [
        {
          family: "Poppins",
          source: "fontshare",
          style: "normal",
          url: "https://framerusercontent.com/third-party-assets/fontshare/wf/NC2MP33RO4WQTSTEEAWBJLAEXNCNEQVF/7F4U3COKLHQH4WUH3AXPC7N4UELEWJQN/JMWNCAGBH3TLANIVQPVABVAVNV5QERTH.woff2",
          weight: "400",
        },
        {
          family: "Satoshi",
          source: "fontshare",
          style: "normal",
          url: "https://framerusercontent.com/third-party-assets/fontshare/wf/LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2",
          weight: "700",
        },
        {
          family: "Teodor TRIAL Light Italic",
          source: "custom",
          url: "https://framerusercontent.com/assets/CBggf3e10aoW0ovrsOahp6DlNnE.woff2",
        },
      ],
    },
  ],
  { supportsExplicitInterCodegen: !0 }
);
var za = ve(pe),
  Ga = ["t8uSyLFgz", "XtT2pF9m3", "CsIKMeimc"],
  _a = "framer-hosd0",
  Wa = {
    CsIKMeimc: "framer-v-aufioh",
    t8uSyLFgz: "framer-v-15ilnbc",
    XtT2pF9m3: "framer-v-13miuuy",
  };
function we(r, ...t) {
  let o = {};
  return t?.forEach((i) => i && Object.assign(o, r[i])), o;
}
var ja = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" },
  qa = ({ value: r, children: t }) => {
    let o = Ge(ke),
      i = r ?? o.transition,
      f = J(() => ({ ...o, transition: i }), [JSON.stringify(i)]);
    return e(ke.Provider, { value: f, children: t });
  },
  Ha = c.create(a),
  Xa = {
    "10$": "CsIKMeimc",
    "100 dollars": "XtT2pF9m3",
    "Variant 1": "t8uSyLFgz",
  },
  Za = ({ height: r, id: t, width: o, ...i }) => ({
    ...i,
    variant: Xa[i.variant] ?? i.variant ?? "t8uSyLFgz",
  }),
  Ya = (r, t) =>
    r.layoutDependency ? t.join("-") + r.layoutDependency : t.join("-"),
  Ja = Ce(function (r, t) {
    let o = R(null),
      i = t ?? o,
      f = Se(),
      { activeLocale: g, setLocale: h } = Oe(),
      s = Be(),
      { style: u, className: y, layoutId: F, variant: T, ...S } = Za(r),
      {
        baseVariant: v,
        classNames: m,
        clearLoadingGesture: O,
        gestureHandlers: G,
        gestureVariant: w,
        isLoading: W,
        setGestureState: C,
        setVariant: _,
        variants: M,
      } = _e({
        cycleOrder: Ga,
        defaultVariant: "t8uSyLFgz",
        ref: i,
        variant: T,
        variantClassNames: Wa,
      }),
      d = Ya(r, M),
      { activeVariantCallback: k, delay: A } = hr(v),
      U = k(async (...Q) => {
        _("CsIKMeimc");
      }),
      P = k(async (...Q) => {
        _("XtT2pF9m3");
      }),
      j = k(async (...Q) => {
        _("t8uSyLFgz");
      }),
      z = ue(_a, ...[]);
    return e(Ue, {
      id: F ?? f,
      children: e(Ha, {
        animate: M,
        initial: !1,
        children: e(qa, {
          value: ja,
          children: n(c.div, {
            ...S,
            ...G,
            className: ue(z, "framer-15ilnbc", y, m),
            "data-framer-name": "Variant 1",
            layoutDependency: d,
            layoutId: "t8uSyLFgz",
            ref: i,
            style: { ...u },
            ...we(
              {
                CsIKMeimc: { "data-framer-name": "10$" },
                XtT2pF9m3: { "data-framer-name": "100 dollars" },
              },
              v,
              w
            ),
            children: [
              n(c.div, {
                className: "framer-1ipo8uf",
                "data-border": !0,
                "data-framer-name": "Selector",
                layoutDependency: d,
                layoutId: "JQxW5dmBd",
                style: {
                  "--border-bottom-width": "1px",
                  "--border-color": "rgb(46, 46, 46)",
                  "--border-left-width": "1px",
                  "--border-right-width": "1px",
                  "--border-style": "solid",
                  "--border-top-width": "1px",
                  backgroundColor: "rgb(29, 32, 32)",
                  borderBottomLeftRadius: 175,
                  borderBottomRightRadius: 175,
                  borderTopLeftRadius: 175,
                  borderTopRightRadius: 175,
                },
                children: [
                  e(I, {
                    height: 50,
                    width: `max((${s?.width || "100vw"} - 52px) / 3, 1px)`,
                    y:
                      (s?.y || 0) +
                      0 +
                      (((s?.height || 595) - 0 - 1479) / 2 + 0 + 0) +
                      16,
                    ...we(
                      {
                        CsIKMeimc: {
                          y:
                            (s?.y || 0) +
                            0 +
                            (((s?.height || 643) - 0 - 1551) / 2 + 0 + 0) +
                            16,
                        },
                        XtT2pF9m3: {
                          y:
                            (s?.y || 0) +
                            0 +
                            (((s?.height || 610) - 0 - 1551) / 2 + 0 + 0) +
                            16,
                        },
                      },
                      v,
                      w
                    ),
                    children: e(pr, {
                      className: "framer-eli67r-container",
                      layoutDependency: d,
                      layoutId: "mKDi8ZDdM-container",
                      nodeId: "mKDi8ZDdM",
                      rendersWithMotion: !0,
                      scopeId: "ZP6PBXefX",
                      children: e(pe, {
                        height: "100%",
                        id: "mKDi8ZDdM",
                        layoutId: "mKDi8ZDdM",
                        style: { width: "100%" },
                        variant: "a5T9vblTP",
                        W75yJwqQ1: U,
                        width: "100%",
                        yeUaVaHcq: "$10 USD",
                        ...we({ CsIKMeimc: { variant: "xs4skEaAn" } }, v, w),
                      }),
                    }),
                  }),
                  e(I, {
                    height: 50,
                    width: `max((${s?.width || "100vw"} - 52px) / 3, 1px)`,
                    y:
                      (s?.y || 0) +
                      0 +
                      (((s?.height || 595) - 0 - 1479) / 2 + 0 + 0) +
                      16,
                    ...we(
                      {
                        CsIKMeimc: {
                          y:
                            (s?.y || 0) +
                            0 +
                            (((s?.height || 643) - 0 - 1551) / 2 + 0 + 0) +
                            16,
                        },
                        XtT2pF9m3: {
                          y:
                            (s?.y || 0) +
                            0 +
                            (((s?.height || 610) - 0 - 1551) / 2 + 0 + 0) +
                            16,
                        },
                      },
                      v,
                      w
                    ),
                    children: e(pr, {
                      className: "framer-1ii2m0b-container",
                      layoutDependency: d,
                      layoutId: "LvEsYHtI6-container",
                      nodeId: "LvEsYHtI6",
                      rendersWithMotion: !0,
                      scopeId: "ZP6PBXefX",
                      children: e(pe, {
                        height: "100%",
                        id: "LvEsYHtI6",
                        layoutId: "LvEsYHtI6",
                        style: { width: "100%" },
                        variant: "a5T9vblTP",
                        W75yJwqQ1: P,
                        width: "100%",
                        yeUaVaHcq: "$100 USD",
                        ...we({ XtT2pF9m3: { variant: "xs4skEaAn" } }, v, w),
                      }),
                    }),
                  }),
                  e(I, {
                    height: 50,
                    width: `max((${s?.width || "100vw"} - 52px) / 3, 1px)`,
                    y:
                      (s?.y || 0) +
                      0 +
                      (((s?.height || 595) - 0 - 1479) / 2 + 0 + 0) +
                      16,
                    ...we(
                      {
                        CsIKMeimc: {
                          y:
                            (s?.y || 0) +
                            0 +
                            (((s?.height || 643) - 0 - 1551) / 2 + 0 + 0) +
                            16,
                        },
                        XtT2pF9m3: {
                          y:
                            (s?.y || 0) +
                            0 +
                            (((s?.height || 610) - 0 - 1551) / 2 + 0 + 0) +
                            16,
                        },
                      },
                      v,
                      w
                    ),
                    children: e(pr, {
                      className: "framer-1j3880x-container",
                      layoutDependency: d,
                      layoutId: "EHa5W49c1-container",
                      nodeId: "EHa5W49c1",
                      rendersWithMotion: !0,
                      scopeId: "ZP6PBXefX",
                      children: e(pe, {
                        height: "100%",
                        id: "EHa5W49c1",
                        layoutId: "EHa5W49c1",
                        style: { width: "100%" },
                        variant: "xs4skEaAn",
                        W75yJwqQ1: j,
                        width: "100%",
                        yeUaVaHcq: "$1000 USD",
                        ...we(
                          {
                            CsIKMeimc: { variant: "a5T9vblTP" },
                            XtT2pF9m3: { variant: "a5T9vblTP" },
                          },
                          v,
                          w
                        ),
                      }),
                    }),
                  }),
                ],
              }),
              n(c.div, {
                className: "framer-sci1jb",
                "data-border": !0,
                "data-framer-name": "Selector",
                layoutDependency: d,
                layoutId: "uykS4Dp62",
                style: {
                  "--border-bottom-width": "1px",
                  "--border-color": "rgb(46, 46, 46)",
                  "--border-left-width": "1px",
                  "--border-right-width": "1px",
                  "--border-style": "solid",
                  "--border-top-width": "1px",
                  backgroundColor: "rgb(29, 32, 32)",
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                },
                children: [
                  n(c.div, {
                    className: "framer-9mu8pt",
                    layoutDependency: d,
                    layoutId: "MvXly8sp5",
                    children: [
                      e(p, {
                        __fromCanvasComponent: !0,
                        children: e(a, {
                          children: e(c.p, {
                            style: {
                              "--framer-font-size": "14px",
                              "--framer-text-alignment": "left",
                              "--framer-text-color":
                                "var(--extracted-r6o4lv, rgb(255, 255, 255))",
                            },
                            children: "Crypto Platform",
                          }),
                        }),
                        className: "framer-1vuw1u6",
                        fonts: ["Inter"],
                        layoutDependency: d,
                        layoutId: "YB_AeoXXY",
                        style: {
                          "--extracted-r6o4lv": "rgb(255, 255, 255)",
                          "--framer-link-text-color": "rgb(0, 153, 255)",
                          "--framer-link-text-decoration": "underline",
                        },
                        verticalAlignment: "top",
                        withExternalLayout: !0,
                      }),
                      e(p, {
                        __fromCanvasComponent: !0,
                        children: e(a, {
                          children: e(c.p, {
                            style: {
                              "--framer-font-size": "14px",
                              "--framer-text-alignment": "center",
                              "--framer-text-color":
                                "var(--extracted-r6o4lv, rgb(255, 255, 255))",
                            },
                            children: "Fees [%]",
                          }),
                        }),
                        className: "framer-1rlt9m5",
                        fonts: ["Inter"],
                        layoutDependency: d,
                        layoutId: "eMAy2kVMj",
                        style: {
                          "--extracted-r6o4lv": "rgb(255, 255, 255)",
                          "--framer-link-text-color": "rgb(0, 153, 255)",
                          "--framer-link-text-decoration": "underline",
                        },
                        verticalAlignment: "top",
                        withExternalLayout: !0,
                      }),
                      e(p, {
                        __fromCanvasComponent: !0,
                        children: e(a, {
                          children: e(c.p, {
                            style: {
                              "--framer-font-size": "14px",
                              "--framer-text-alignment": "right",
                              "--framer-text-color":
                                "var(--extracted-r6o4lv, rgb(255, 255, 255))",
                            },
                            children: "You Recieve",
                          }),
                        }),
                        className: "framer-1t64hdy",
                        fonts: ["Inter"],
                        layoutDependency: d,
                        layoutId: "sy61Y3UhQ",
                        style: {
                          "--extracted-r6o4lv": "rgb(255, 255, 255)",
                          "--framer-link-text-color": "rgb(0, 153, 255)",
                          "--framer-link-text-decoration": "underline",
                        },
                        verticalAlignment: "top",
                        withExternalLayout: !0,
                      }),
                    ],
                  }),
                  n(c.div, {
                    className: "framer-10fv255",
                    layoutDependency: d,
                    layoutId: "a06bTcvl8",
                    children: [
                      n(c.div, {
                        className: "framer-1ai5nr4",
                        layoutDependency: d,
                        layoutId: "OMKWx52kd",
                        children: [
                          n(c.div, {
                            className: "framer-9ohlo9",
                            layoutDependency: d,
                            layoutId: "bl4StO3oE",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "left",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                    },
                                    children: "Fantastic L3",
                                  }),
                                }),
                                className: "framer-1afqd08",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "JIHYDCFnE",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "center",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                    },
                                    children: "0.02%",
                                  }),
                                }),
                                className: "framer-nycwhe",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "OEYVB_GoH",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "right",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                    },
                                    children: "999.8 USD",
                                  }),
                                }),
                                className: "framer-wv65sw",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "V18KqKdqA",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...we(
                                  {
                                    CsIKMeimc: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                          },
                                          children: "9.998 USD",
                                        }),
                                      }),
                                    },
                                    XtT2pF9m3: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                          },
                                          children: "99.98 USD",
                                        }),
                                      }),
                                    },
                                  },
                                  v,
                                  w
                                ),
                              }),
                            ],
                          }),
                          e(c.div, {
                            className: "framer-ks51",
                            layoutDependency: d,
                            layoutId: "TdVFEIzX6",
                            children: e(p, {
                              __fromCanvasComponent: !0,
                              children: e(a, {
                                children: e(c.p, {
                                  style: {
                                    "--framer-font-size": "14px",
                                    "--framer-text-alignment": "right",
                                    "--framer-text-color":
                                      "var(--extracted-r6o4lv, var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60)))",
                                  },
                                  children: "-",
                                }),
                              }),
                              className: "framer-c89k3z",
                              fonts: ["Inter"],
                              layoutDependency: d,
                              layoutId: "Y8UJ9ohjy",
                              style: {
                                "--extracted-r6o4lv":
                                  "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline",
                              },
                              verticalAlignment: "top",
                              withExternalLayout: !0,
                            }),
                          }),
                        ],
                      }),
                      n(c.div, {
                        className: "framer-1dtbls9",
                        layoutDependency: d,
                        layoutId: "WJrKhs9xJ",
                        children: [
                          n(c.div, {
                            className: "framer-1hxjfmt",
                            layoutDependency: d,
                            layoutId: "eqwkzWW5D",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "left",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "Uniswap",
                                  }),
                                }),
                                className: "framer-dw2man",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "kvgua0sJp",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "center",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "0.1% ~ 1.0%",
                                  }),
                                }),
                                className: "framer-1idcbh5",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "TXSc4CYJc",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "right",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "990 ~ 999 USD",
                                  }),
                                }),
                                className: "framer-1j5mfaz",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "nomBmNbxT",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...we(
                                  {
                                    CsIKMeimc: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "9.90~ 9.99 USD",
                                        }),
                                      }),
                                    },
                                    XtT2pF9m3: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "990~ 99.9 USD",
                                        }),
                                      }),
                                    },
                                  },
                                  v,
                                  w
                                ),
                              }),
                            ],
                          }),
                          e(c.div, {
                            className: "framer-qutawg",
                            layoutDependency: d,
                            layoutId: "NzD9yI2jx",
                            children: e(p, {
                              __fromCanvasComponent: !0,
                              children: e(a, {
                                children: e(c.p, {
                                  style: {
                                    "--framer-font-size": "14px",
                                    "--framer-text-alignment": "right",
                                    "--framer-text-color":
                                      "var(--extracted-r6o4lv, rgb(245, 59, 59))",
                                  },
                                  children: "-0.98 ~ -0.08%",
                                }),
                              }),
                              className: "framer-1jaa4as",
                              fonts: ["Inter"],
                              layoutDependency: d,
                              layoutId: "G82S8CuLR",
                              style: {
                                "--extracted-r6o4lv": "rgb(245, 59, 59)",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline",
                              },
                              verticalAlignment: "top",
                              withExternalLayout: !0,
                            }),
                          }),
                        ],
                      }),
                      n(c.div, {
                        className: "framer-1vhbg4h",
                        layoutDependency: d,
                        layoutId: "T2zNC7sGN",
                        children: [
                          n(c.div, {
                            className: "framer-1ofu7gr",
                            layoutDependency: d,
                            layoutId: "Fs_gfSFAI",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "left",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "Metamask",
                                  }),
                                }),
                                className: "framer-17owbth",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "FUZF7pyW6",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "center",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "0.875%",
                                  }),
                                }),
                                className: "framer-zxtp16",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "Qzi87LGcR",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "right",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "991.25 USD",
                                  }),
                                }),
                                className: "framer-ns58jt",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "eo57nc3uL",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...we(
                                  {
                                    CsIKMeimc: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "9.91 USD",
                                        }),
                                      }),
                                    },
                                    XtT2pF9m3: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "99.13 USD",
                                        }),
                                      }),
                                    },
                                  },
                                  v,
                                  w
                                ),
                              }),
                            ],
                          }),
                          e(c.div, {
                            className: "framer-1gbig6y",
                            layoutDependency: d,
                            layoutId: "Ay8023gp4",
                            children: e(p, {
                              __fromCanvasComponent: !0,
                              children: e(a, {
                                children: e(c.p, {
                                  style: {
                                    "--framer-font-size": "14px",
                                    "--framer-text-alignment": "right",
                                    "--framer-text-color":
                                      "var(--extracted-r6o4lv, rgb(245, 59, 59))",
                                  },
                                  children: "-0.855%",
                                }),
                              }),
                              className: "framer-bv0y9v",
                              fonts: ["Inter"],
                              layoutDependency: d,
                              layoutId: "Rl0aSfiaq",
                              style: {
                                "--extracted-r6o4lv": "rgb(245, 59, 59)",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline",
                              },
                              verticalAlignment: "top",
                              withExternalLayout: !0,
                            }),
                          }),
                        ],
                      }),
                      n(c.div, {
                        className: "framer-1fzhkbs",
                        layoutDependency: d,
                        layoutId: "P8olrC9Bd",
                        children: [
                          n(c.div, {
                            className: "framer-72i3h2",
                            layoutDependency: d,
                            layoutId: "nvPeY8dt5",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "left",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "Robinhood",
                                  }),
                                }),
                                className: "framer-1e6memy",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "Rq_l9UnPj",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "center",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "0.1% + \u237A",
                                  }),
                                }),
                                className: "framer-1ab7xvb",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "p4MQiR5d9",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "right",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "999 USD - undisclosed fees",
                                  }),
                                }),
                                className: "framer-i3qdti",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "Uu0Wn9V53",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...we(
                                  {
                                    CsIKMeimc: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children:
                                            "9.9 USD - undisclosed fees",
                                        }),
                                      }),
                                    },
                                    XtT2pF9m3: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "99 USD - undisclosed fees",
                                        }),
                                      }),
                                    },
                                  },
                                  v,
                                  w
                                ),
                              }),
                            ],
                          }),
                          e(c.div, {
                            className: "framer-1q3qkqx",
                            layoutDependency: d,
                            layoutId: "Vxmg2bOBX",
                            children: e(p, {
                              __fromCanvasComponent: !0,
                              children: e(a, {
                                children: e(c.p, {
                                  style: {
                                    "--framer-text-alignment": "right",
                                    "--framer-text-color":
                                      "var(--extracted-r6o4lv, rgb(245, 59, 59))",
                                  },
                                  children: "-0.08% +  \u237A",
                                }),
                              }),
                              className: "framer-91xf10",
                              fonts: ["Inter"],
                              layoutDependency: d,
                              layoutId: "wTYb4Rdwh",
                              style: {
                                "--extracted-r6o4lv": "rgb(245, 59, 59)",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline",
                              },
                              verticalAlignment: "top",
                              withExternalLayout: !0,
                            }),
                          }),
                        ],
                      }),
                      n(c.div, {
                        className: "framer-18qo476",
                        layoutDependency: d,
                        layoutId: "o6eqosd2i",
                        children: [
                          n(c.div, {
                            className: "framer-wep1e4",
                            layoutDependency: d,
                            layoutId: "B_iS1nuN4",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "left",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "Fantastic",
                                  }),
                                }),
                                className: "framer-hzsfsj",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "mNO81MkYO",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "center",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "0.1%",
                                  }),
                                }),
                                className: "framer-fwoymt",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "FlPeAfqAv",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "right",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "999 USD",
                                  }),
                                }),
                                className: "framer-1ulpyw1",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "d7bIX5mNk",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...we(
                                  {
                                    CsIKMeimc: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "9.9 USD",
                                        }),
                                      }),
                                    },
                                    XtT2pF9m3: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "99 USD",
                                        }),
                                      }),
                                    },
                                  },
                                  v,
                                  w
                                ),
                              }),
                            ],
                          }),
                          e(c.div, {
                            className: "framer-1c16u5p",
                            layoutDependency: d,
                            layoutId: "S01lKRhzS",
                            children: e(p, {
                              __fromCanvasComponent: !0,
                              children: e(a, {
                                children: e(c.p, {
                                  style: {
                                    "--framer-font-size": "14px",
                                    "--framer-text-alignment": "right",
                                    "--framer-text-color":
                                      "var(--extracted-r6o4lv, rgb(245, 59, 59))",
                                  },
                                  children: "-0.08%",
                                }),
                              }),
                              className: "framer-znclbk",
                              fonts: ["Inter"],
                              layoutDependency: d,
                              layoutId: "SfWFLcF3J",
                              style: {
                                "--extracted-r6o4lv": "rgb(245, 59, 59)",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline",
                              },
                              verticalAlignment: "top",
                              withExternalLayout: !0,
                            }),
                          }),
                        ],
                      }),
                      n(c.div, {
                        className: "framer-fr3bk6",
                        layoutDependency: d,
                        layoutId: "JB3zHpLn_",
                        children: [
                          n(c.div, {
                            className: "framer-1ivrebj",
                            layoutDependency: d,
                            layoutId: "Jet9VMaoj",
                            children: [
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "left",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "Hyperliquid",
                                  }),
                                }),
                                className: "framer-19eeg3g",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "i6lSAwmge",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "center",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "0.035%",
                                  }),
                                }),
                                className: "framer-mt1xue",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "HEUHG_2ZG",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                              }),
                              e(p, {
                                __fromCanvasComponent: !0,
                                children: e(a, {
                                  children: e(c.p, {
                                    style: {
                                      "--framer-font-size": "14px",
                                      "--framer-text-alignment": "right",
                                      "--framer-text-color":
                                        "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                    },
                                    children: "999.65 USD",
                                  }),
                                }),
                                className: "framer-d4rqij",
                                fonts: ["Inter"],
                                layoutDependency: d,
                                layoutId: "o15OCt_oM",
                                style: {
                                  "--extracted-r6o4lv":
                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                  "--framer-link-text-color":
                                    "rgb(0, 153, 255)",
                                  "--framer-link-text-decoration": "underline",
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...we(
                                  {
                                    CsIKMeimc: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "99.96 USD",
                                        }),
                                      }),
                                    },
                                    XtT2pF9m3: {
                                      children: e(a, {
                                        children: e(c.p, {
                                          style: {
                                            "--framer-text-alignment": "right",
                                            "--framer-text-color":
                                              "var(--extracted-r6o4lv, var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255)))",
                                          },
                                          children: "99.96 USD",
                                        }),
                                      }),
                                    },
                                  },
                                  v,
                                  w
                                ),
                              }),
                            ],
                          }),
                          e(c.div, {
                            className: "framer-j5t8y9",
                            layoutDependency: d,
                            layoutId: "j3tEZXm7g",
                            children: e(p, {
                              __fromCanvasComponent: !0,
                              children: e(a, {
                                children: e(c.p, {
                                  style: {
                                    "--framer-font-size": "14px",
                                    "--framer-text-alignment": "right",
                                    "--framer-text-color":
                                      "var(--extracted-r6o4lv, rgb(245, 59, 59))",
                                  },
                                  children: "-0.035%",
                                }),
                              }),
                              className: "framer-168qvaq",
                              fonts: ["Inter"],
                              layoutDependency: d,
                              layoutId: "OR6_uSsm8",
                              style: {
                                "--extracted-r6o4lv": "rgb(245, 59, 59)",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline",
                              },
                              verticalAlignment: "top",
                              withExternalLayout: !0,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
    });
  }),
  Qa = [
    "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
    ".framer-hosd0.framer-1ly1wf0, .framer-hosd0 .framer-1ly1wf0 { display: block; }",
    ".framer-hosd0.framer-15ilnbc { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 666px; }",
    ".framer-hosd0 .framer-1ipo8uf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 16px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-hosd0 .framer-eli67r-container, .framer-hosd0 .framer-1ii2m0b-container, .framer-hosd0 .framer-1j3880x-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }",
    ".framer-hosd0 .framer-sci1jb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 49px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 16px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-hosd0 .framer-9mu8pt, .framer-hosd0 .framer-9ohlo9, .framer-hosd0 .framer-ks51, .framer-hosd0 .framer-1hxjfmt, .framer-hosd0 .framer-qutawg, .framer-hosd0 .framer-1ofu7gr, .framer-hosd0 .framer-1gbig6y, .framer-hosd0 .framer-72i3h2, .framer-hosd0 .framer-1q3qkqx, .framer-hosd0 .framer-wep1e4, .framer-hosd0 .framer-1c16u5p, .framer-hosd0 .framer-1ivrebj, .framer-hosd0 .framer-j5t8y9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-hosd0 .framer-1vuw1u6, .framer-hosd0 .framer-1rlt9m5, .framer-hosd0 .framer-1t64hdy, .framer-hosd0 .framer-1afqd08, .framer-hosd0 .framer-nycwhe, .framer-hosd0 .framer-wv65sw, .framer-hosd0 .framer-c89k3z, .framer-hosd0 .framer-dw2man, .framer-hosd0 .framer-1idcbh5, .framer-hosd0 .framer-1j5mfaz, .framer-hosd0 .framer-1jaa4as, .framer-hosd0 .framer-17owbth, .framer-hosd0 .framer-zxtp16, .framer-hosd0 .framer-ns58jt, .framer-hosd0 .framer-bv0y9v, .framer-hosd0 .framer-1e6memy, .framer-hosd0 .framer-1ab7xvb, .framer-hosd0 .framer-i3qdti, .framer-hosd0 .framer-91xf10, .framer-hosd0 .framer-hzsfsj, .framer-hosd0 .framer-fwoymt, .framer-hosd0 .framer-1ulpyw1, .framer-hosd0 .framer-znclbk, .framer-hosd0 .framer-19eeg3g, .framer-hosd0 .framer-mt1xue, .framer-hosd0 .framer-d4rqij, .framer-hosd0 .framer-168qvaq { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }",
    ".framer-hosd0 .framer-10fv255 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-hosd0 .framer-1ai5nr4, .framer-hosd0 .framer-1dtbls9, .framer-hosd0 .framer-1vhbg4h, .framer-hosd0 .framer-1fzhkbs, .framer-hosd0 .framer-18qo476, .framer-hosd0 .framer-fr3bk6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-hosd0.framer-15ilnbc, .framer-hosd0 .framer-1ipo8uf, .framer-hosd0 .framer-sci1jb, .framer-hosd0 .framer-9mu8pt, .framer-hosd0 .framer-10fv255, .framer-hosd0 .framer-1ai5nr4, .framer-hosd0 .framer-9ohlo9, .framer-hosd0 .framer-ks51, .framer-hosd0 .framer-1dtbls9, .framer-hosd0 .framer-1hxjfmt, .framer-hosd0 .framer-qutawg, .framer-hosd0 .framer-1vhbg4h, .framer-hosd0 .framer-1ofu7gr, .framer-hosd0 .framer-1gbig6y, .framer-hosd0 .framer-1fzhkbs, .framer-hosd0 .framer-72i3h2, .framer-hosd0 .framer-1q3qkqx, .framer-hosd0 .framer-18qo476, .framer-hosd0 .framer-wep1e4, .framer-hosd0 .framer-1c16u5p, .framer-hosd0 .framer-fr3bk6, .framer-hosd0 .framer-1ivrebj, .framer-hosd0 .framer-j5t8y9 { gap: 0px; } .framer-hosd0.framer-15ilnbc > * { margin: 0px; margin-bottom: calc(32px / 2); margin-top: calc(32px / 2); } .framer-hosd0.framer-15ilnbc > :first-child, .framer-hosd0 .framer-sci1jb > :first-child, .framer-hosd0 .framer-10fv255 > :first-child, .framer-hosd0 .framer-1ai5nr4 > :first-child, .framer-hosd0 .framer-1dtbls9 > :first-child, .framer-hosd0 .framer-1vhbg4h > :first-child, .framer-hosd0 .framer-1fzhkbs > :first-child, .framer-hosd0 .framer-18qo476 > :first-child, .framer-hosd0 .framer-fr3bk6 > :first-child { margin-top: 0px; } .framer-hosd0.framer-15ilnbc > :last-child, .framer-hosd0 .framer-sci1jb > :last-child, .framer-hosd0 .framer-10fv255 > :last-child, .framer-hosd0 .framer-1ai5nr4 > :last-child, .framer-hosd0 .framer-1dtbls9 > :last-child, .framer-hosd0 .framer-1vhbg4h > :last-child, .framer-hosd0 .framer-1fzhkbs > :last-child, .framer-hosd0 .framer-18qo476 > :last-child, .framer-hosd0 .framer-fr3bk6 > :last-child { margin-bottom: 0px; } .framer-hosd0 .framer-1ipo8uf > *, .framer-hosd0 .framer-9mu8pt > *, .framer-hosd0 .framer-9ohlo9 > *, .framer-hosd0 .framer-ks51 > *, .framer-hosd0 .framer-1hxjfmt > *, .framer-hosd0 .framer-qutawg > *, .framer-hosd0 .framer-1ofu7gr > *, .framer-hosd0 .framer-1gbig6y > *, .framer-hosd0 .framer-72i3h2 > *, .framer-hosd0 .framer-1q3qkqx > *, .framer-hosd0 .framer-wep1e4 > *, .framer-hosd0 .framer-1c16u5p > *, .framer-hosd0 .framer-1ivrebj > *, .framer-hosd0 .framer-j5t8y9 > * { margin: 0px; margin-left: calc(10px / 2); margin-right: calc(10px / 2); } .framer-hosd0 .framer-1ipo8uf > :first-child, .framer-hosd0 .framer-9mu8pt > :first-child, .framer-hosd0 .framer-9ohlo9 > :first-child, .framer-hosd0 .framer-ks51 > :first-child, .framer-hosd0 .framer-1hxjfmt > :first-child, .framer-hosd0 .framer-qutawg > :first-child, .framer-hosd0 .framer-1ofu7gr > :first-child, .framer-hosd0 .framer-1gbig6y > :first-child, .framer-hosd0 .framer-72i3h2 > :first-child, .framer-hosd0 .framer-1q3qkqx > :first-child, .framer-hosd0 .framer-wep1e4 > :first-child, .framer-hosd0 .framer-1c16u5p > :first-child, .framer-hosd0 .framer-1ivrebj > :first-child, .framer-hosd0 .framer-j5t8y9 > :first-child { margin-left: 0px; } .framer-hosd0 .framer-1ipo8uf > :last-child, .framer-hosd0 .framer-9mu8pt > :last-child, .framer-hosd0 .framer-9ohlo9 > :last-child, .framer-hosd0 .framer-ks51 > :last-child, .framer-hosd0 .framer-1hxjfmt > :last-child, .framer-hosd0 .framer-qutawg > :last-child, .framer-hosd0 .framer-1ofu7gr > :last-child, .framer-hosd0 .framer-1gbig6y > :last-child, .framer-hosd0 .framer-72i3h2 > :last-child, .framer-hosd0 .framer-1q3qkqx > :last-child, .framer-hosd0 .framer-wep1e4 > :last-child, .framer-hosd0 .framer-1c16u5p > :last-child, .framer-hosd0 .framer-1ivrebj > :last-child, .framer-hosd0 .framer-j5t8y9 > :last-child { margin-right: 0px; } .framer-hosd0 .framer-sci1jb > * { margin: 0px; margin-bottom: calc(49px / 2); margin-top: calc(49px / 2); } .framer-hosd0 .framer-10fv255 > * { margin: 0px; margin-bottom: calc(24px / 2); margin-top: calc(24px / 2); } .framer-hosd0 .framer-1ai5nr4 > *, .framer-hosd0 .framer-1dtbls9 > *, .framer-hosd0 .framer-1vhbg4h > *, .framer-hosd0 .framer-1fzhkbs > *, .framer-hosd0 .framer-18qo476 > *, .framer-hosd0 .framer-fr3bk6 > * { margin: 0px; margin-bottom: calc(10px / 2); margin-top: calc(10px / 2); } }",
    '.framer-hosd0[data-border="true"]::after, .framer-hosd0 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }',
  ],
  or = Fe(Ja, Qa, "framer-hosd0"),
  Kr = or;
or.displayName = "fees calculator";
or.defaultProps = { height: 595, width: 666 };
ae(or, {
  variant: {
    options: ["t8uSyLFgz", "XtT2pF9m3", "CsIKMeimc"],
    optionTitles: ["Variant 1", "100 dollars", "10$"],
    title: "Variant",
    type: l.Enum,
  },
});
Ee(
  or,
  [
    {
      explicitInter: !0,
      fonts: [
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/vQyevYAyHtARFwPqUzQGpnDs.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2",
          weight: "400",
        },
      ],
    },
    ...za,
  ],
  { supportsExplicitInterCodegen: !0 }
);
Ke.loadFonts([]);
var At = [{ explicitInter: !0, fonts: [] }],
  Pt = [
    ".framer-r6IyT .framer-styles-preset-1975phm:not(.rich-text-wrapper), .framer-r6IyT .framer-styles-preset-1975phm.rich-text-wrapper a { --framer-link-current-text-color: #111111; --framer-link-current-text-decoration: underline; --framer-link-hover-text-color: var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, #c3f53c); --framer-link-hover-text-decoration: underline; --framer-link-text-color: var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, #ffffff); --framer-link-text-decoration: none; }",
  ],
  Lt = "framer-r6IyT";
Ke.loadFonts([]);
var Ut = [{ explicitInter: !0, fonts: [] }],
  Ot = [
    ".framer-OtuIB .framer-styles-preset-yjddrk:not(.rich-text-wrapper), .framer-OtuIB .framer-styles-preset-yjddrk.rich-text-wrapper a { --framer-link-current-text-color: #111111; --framer-link-current-text-decoration: underline; --framer-link-hover-text-color: var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, #c3f53c); --framer-link-hover-text-decoration: underline; --framer-link-text-color: var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, #ffffff); --framer-link-text-decoration: none; }",
  ],
  Bt = "framer-OtuIB";
var en = ve(Qr),
  rn = ve(jr),
  tn = ve(Je),
  Et = at(c.div),
  an = ve(pe),
  nn = ve(q),
  be = Fr(c.div),
  on = ve(We),
  sn = ve(Me),
  $r = Fr(p),
  ln = ve(Kr),
  cn = ve(Ye),
  mn = ve(Ie),
  fn = {
    AC1AeZZFw: "(min-width: 1080px) and (max-width: 1199px)",
    GNZ1ceztv: "(min-width: 1200px) and (max-width: 1919px)",
    H3LOnuSm8: "(max-width: 809px)",
    qG46nI6kt: "(min-width: 1920px) and (max-width: 2159px)",
    UXL4wcJ4m: "(min-width: 2160px)",
    vfXmh6fM_: "(min-width: 810px) and (max-width: 1079px)",
  },
  ir = () => typeof document < "u",
  dn = "framer-v5RO4",
  pn = {
    AC1AeZZFw: "framer-v-nsyx9h",
    GNZ1ceztv: "framer-v-tiyged",
    H3LOnuSm8: "framer-v-1l0s0jc",
    qG46nI6kt: "framer-v-uamweo",
    UXL4wcJ4m: "framer-v-el3fak",
    vfXmh6fM_: "framer-v-1qy9b29",
  },
  hn = { delay: 5.4, duration: 0.5, ease: [0.12, 0.23, 0.5, 1], type: "tween" },
  Mt = {
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    transition: hn,
    x: 0,
    y: 0,
  },
  Dt = {
    opacity: 0.001,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    x: 0,
    y: 72,
  },
  gn = { delay: 0, duration: 0.3, ease: [0.12, 0.23, 0.5, 1], type: "tween" },
  Nt = {
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    transition: gn,
  },
  un = ({ value: r }) =>
    ot()
      ? null
      : e("style", {
          dangerouslySetInnerHTML: { __html: r },
          "data-framer-html-style": "",
        }),
  xn = {
    "Large Desktops": "UXL4wcJ4m",
    Laptop: "GNZ1ceztv",
    Notebook: "AC1AeZZFw",
    Pc: "qG46nI6kt",
    Phone: "H3LOnuSm8",
    Tablet: "vfXmh6fM_",
  },
  yn = ({ height: r, id: t, width: o, ...i }) => ({
    ...i,
    variant: xn[i.variant] ?? i.variant ?? "UXL4wcJ4m",
  }),
  vn = Ce(function (r, t) {
    let o = R(null),
      i = t ?? o,
      f = Se(),
      { activeLocale: g, setLocale: h } = Oe(),
      s = Be(),
      { style: u, className: y, layoutId: F, variant: T, ...S } = yn(r),
      v = J(() => lt(void 0, g), [void 0, g]);
    rt(v);
    let [m, O] = it(T, fn, !1),
      G = void 0,
      W = ue(dn, ...[Lt, Bt]),
      C = () => (ir() ? m !== "H3LOnuSm8" : !0),
      _ = ce("We_nhaeS5"),
      M = R(null),
      d = ce("jl28dRtSV"),
      k = R(null),
      A = R(null),
      U = () => (ir() ? !["vfXmh6fM_", "H3LOnuSm8"].includes(m) : !0),
      P = R(null),
      j = R(null),
      ee = R(null),
      z = R(null),
      Q = ce("YXuO6pSqf"),
      H = ce("kI65K1H_T"),
      X = ce("ttH8VTrcN"),
      Z = ce("I2U6Z8cgg"),
      B = () => !!(!ir() || ["vfXmh6fM_", "H3LOnuSm8"].includes(m)),
      N = ce("AuLRDAYZc"),
      ie = ce("PZEAe0UZw"),
      Y = R(null),
      fe = ce("tridU3Nvt"),
      xe = R(null),
      oe = () => (ir() ? m !== "vfXmh6fM_" : !0),
      ye = R(null),
      Te = R(null),
      Ae = R(null),
      Pe = R(null),
      Ne = R(null),
      je = R(null),
      Ve = R(null),
      K = R(null),
      sr = ce("KmDMKExpb"),
      lr = ce("e0S6OV6cB"),
      re = ce("cKsgwc8JZ"),
      $ = ce("RCBqaFQ_8"),
      se = ce("aePH_PGZ6"),
      te = ce("rTWLi7xEg"),
      de = ce("kAKFIZgVg"),
      le = ce("o9CsaJOBu"),
      he = ce("JW6mpRuXc"),
      Re = R(null),
      cr = () => !ir() || m === "H3LOnuSm8";
    return (
      nt({}),
      e(tt.Provider, {
        value: { primaryVariantId: "UXL4wcJ4m", variantClassNames: pn },
        children: n(Ue, {
          id: F ?? f,
          children: [
            e(un, {
              value:
                "html body { background: var(--token-be85bbc4-4af2-4c87-a7bb-dbec1a8e6bf6, rgb(0, 0, 0)); }",
            }),
            n(c.div, {
              ...S,
              className: ue(W, "framer-el3fak", y),
              ref: i,
              style: { ...u },
              children: [
                C() &&
                  e(I, {
                    height: 1e3,
                    width: s?.width || "100vw",
                    y: 0,
                    children: e(L, {
                      className: "framer-18wy4mo-container hidden-1l0s0jc",
                      layoutScroll: !0,
                      nodeId: "pk0ExDEB4",
                      scopeId: "CxI6P2w7V",
                      children: e(Qr, {
                        h2U6SEpV8: "Fantastic",
                        height: "100%",
                        id: "pk0ExDEB4",
                        iIUQPw3lX:
                          "var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, rgb(17, 19, 19))",
                        layoutId: "pk0ExDEB4",
                        o5E44Uq1b: "Welcome",
                        style: { height: "100%", width: "100%" },
                        variant: "V8su2RqUR",
                        width: "100%",
                        xAkQge1qF: "to",
                      }),
                    }),
                  }),
                n("main", {
                  className: "framer-1g6tsnm",
                  "data-framer-name": "Main",
                  children: [
                    e(I, {
                      children: e(L, {
                        className: "framer-idnx9l-container",
                        "data-framer-name": "Smooth Scroll",
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        name: "Smooth Scroll",
                        nodeId: "RSrx8Jj48",
                        scopeId: "CxI6P2w7V",
                        children: e(jr, {
                          height: "100%",
                          id: "RSrx8Jj48",
                          intensity: 10,
                          layoutId: "RSrx8Jj48",
                          name: "Smooth Scroll",
                          width: "100%",
                        }),
                      }),
                    }),
                    n("section", {
                      className: "framer-ovtqb",
                      "data-framer-name": "Section 1,2,3",
                      children: [
                        n("section", {
                          className: "framer-45o9ed",
                          "data-framer-name": "Hero Section",
                          children: [
                            e(I, {
                              children: e(L, {
                                className: "framer-113jrgr-container",
                                isAuthoredByUser: !0,
                                isModuleExternal: !0,
                                nodeId: "pmirvkc0d",
                                scopeId: "CxI6P2w7V",
                                children: e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    GNZ1ceztv: {
                                      srcFile:
                                        "https://framerusercontent.com/assets/Wf7L0Dct6AeVjXql4tpxpXYYphY.mp4",
                                    },
                                    H3LOnuSm8: {
                                      srcFile:
                                        "https://framerusercontent.com/assets/5kNDjHszcYqYcMfefqZKrJZ4Q.mp4",
                                    },
                                  },
                                  children: e(Je, {
                                    backgroundColor: "rgba(0, 0, 0, 0)",
                                    borderRadius: 0,
                                    bottomLeftRadius: 0,
                                    bottomRightRadius: 0,
                                    controls: !1,
                                    height: "100%",
                                    id: "pmirvkc0d",
                                    isMixedBorderRadius: !1,
                                    layoutId: "pmirvkc0d",
                                    loop: !0,
                                    muted: !0,
                                    objectFit: "cover",
                                    playing: !0,
                                    posterEnabled: !0,
                                    srcFile:
                                      "https://framerusercontent.com/assets/KXmk7ynMeYluU23jlNnLUsvN61Y.mp4",
                                    srcType: "Upload",
                                    srcUrl:
                                      "https://res.cloudinary.com/dizi0huut/video/upload/f_auto:video,q_auto/bfa5mzyv2u36jbzndncc",
                                    startTime: 0,
                                    style: { height: "100%", width: "100%" },
                                    topLeftRadius: 0,
                                    topRightRadius: 0,
                                    volume: 25,
                                    width: "100%",
                                  }),
                                }),
                              }),
                            }),
                            n("div", {
                              className: "framer-8gs3bt",
                              "data-framer-name": "Content",
                              children: [
                                e("div", {
                                  className: "framer-1pjzlou",
                                  "data-framer-name": "Left",
                                  children: e(b, {
                                    breakpoint: m,
                                    overrides: {
                                      H3LOnuSm8: {
                                        animate: void 0,
                                        initial: void 0,
                                        optimized: void 0,
                                      },
                                    },
                                    children: e(Et, {
                                      animate: Mt,
                                      className: "framer-4qrja6",
                                      "data-framer-appear-id": "4qrja6",
                                      "data-framer-name": "Heading",
                                      initial: Dt,
                                      optimized: !0,
                                      children: e(b, {
                                        breakpoint: m,
                                        overrides: {
                                          H3LOnuSm8: {
                                            children: n(a, {
                                              children: [
                                                e("h1", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "36px",
                                                    "--framer-letter-spacing":
                                                      "-0.04em",
                                                    "--framer-line-height":
                                                      "1.1em",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "The Crypto App In",
                                                }),
                                                n("h1", {
                                                  style: {
                                                    "--font-selector":
                                                      "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                    "--framer-font-family":
                                                      '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "36px",
                                                    "--framer-letter-spacing":
                                                      "-0.04em",
                                                    "--framer-line-height":
                                                      "1.1em",
                                                    "--framer-text-color":
                                                      "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                  },
                                                  children: [
                                                    e("span", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "Next",
                                                    }),
                                                    e("span", {
                                                      style: {
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: " ",
                                                    }),
                                                    "Fantastic.",
                                                  ],
                                                }),
                                              ],
                                            }),
                                            viewBox: "0 0 297.44 79",
                                          },
                                          vfXmh6fM_: {
                                            children: e(a, {
                                              children: n("h1", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1yZWd1bGFy",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size":
                                                    "22.762629672531602px",
                                                  "--framer-letter-spacing":
                                                    "-0.04em",
                                                  "--framer-line-height":
                                                    "1.1em",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: [
                                                  n("span", {
                                                    style: {
                                                      "--framer-font-size":
                                                        "43.9013063584947px",
                                                    },
                                                    children: [
                                                      "The Crypto App",
                                                      e("br", {}),
                                                      "In Next",
                                                    ],
                                                  }),
                                                  e("span", {
                                                    style: {
                                                      "--font-selector":
                                                        "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                      "--framer-font-family":
                                                        '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "43.9013063584947px",
                                                    },
                                                    children: " ",
                                                  }),
                                                  e("span", {
                                                    style: {
                                                      "--font-selector":
                                                        "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                      "--framer-font-family":
                                                        '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "43.9013063584947px",
                                                      "--framer-text-color":
                                                        "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                    },
                                                    children: "Fantastic.",
                                                  }),
                                                ],
                                              }),
                                            }),
                                            viewBox: "0 0 317 97",
                                          },
                                        },
                                        children: e(p, {
                                          __fromCanvasComponent: !0,
                                          children: n(a, {
                                            children: [
                                              e("h1", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1yZWd1bGFy",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size":
                                                    "46.475172933621174px",
                                                  "--framer-letter-spacing":
                                                    "-0.04em",
                                                  "--framer-line-height":
                                                    "1.1em",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: "The Crypto App In",
                                              }),
                                              n("h1", {
                                                style: {
                                                  "--font-selector":
                                                    "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                  "--framer-font-family":
                                                    '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                  "--framer-font-size":
                                                    "46.475172933621174px",
                                                  "--framer-letter-spacing":
                                                    "-0.04em",
                                                  "--framer-line-height":
                                                    "1.1em",
                                                  "--framer-text-color":
                                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                },
                                                children: [
                                                  e("span", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "Next",
                                                  }),
                                                  e("span", {
                                                    style: {
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: " ",
                                                  }),
                                                  "Fantastic.",
                                                ],
                                              }),
                                            ],
                                          }),
                                          className: "framer-4dacvd",
                                          fonts: [
                                            "FS;Poppins-regular",
                                            "CUSTOM;Teodor TRIAL Light Italic",
                                          ],
                                          style: { transformPerspective: 1200 },
                                          verticalAlignment: "top",
                                          viewBox: "0 0 384 102",
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                                C() &&
                                  e("div", {
                                    className: "framer-3snuva hidden-1l0s0jc",
                                    "data-framer-name": "Centre",
                                  }),
                                e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    H3LOnuSm8: {
                                      animate: void 0,
                                      initial: void 0,
                                      optimized: void 0,
                                    },
                                  },
                                  children: n(Et, {
                                    animate: Mt,
                                    className: "framer-10mgzjc",
                                    "data-framer-appear-id": "10mgzjc",
                                    "data-framer-name": "Right",
                                    initial: Dt,
                                    optimized: !0,
                                    children: [
                                      e(b, {
                                        breakpoint: m,
                                        overrides: {
                                          AC1AeZZFw: {
                                            viewBox: "0 0 539.3609929590891 51",
                                          },
                                          GNZ1ceztv: {
                                            viewBox: "0 0 539.3609929590891 51",
                                          },
                                          H3LOnuSm8: {
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlI7SW50ZXJEaXNwbGF5",
                                                  "--framer-font-family":
                                                    '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                  "--framer-letter-spacing":
                                                    "0.02em",
                                                  "--framer-line-height":
                                                    "1.6em",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children:
                                                  "Trade on Fantastic, Build on Fantastic",
                                              }),
                                            }),
                                            viewBox: "0 0 270.68 26",
                                          },
                                          qG46nI6kt: {
                                            viewBox: "0 0 539.3609929590891 51",
                                          },
                                          vfXmh6fM_: {
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlI7SW50ZXJEaXNwbGF5",
                                                  "--framer-font-family":
                                                    '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                  "--framer-letter-spacing":
                                                    "0.02em",
                                                  "--framer-line-height":
                                                    "1.6em",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children:
                                                  "Trade on Fantastic, Build on Fantastic",
                                              }),
                                            }),
                                            viewBox: "0 0 270.68 26",
                                          },
                                        },
                                        children: e(p, {
                                          __fromCanvasComponent: !0,
                                          children: e(a, {
                                            children: e("p", {
                                              style: {
                                                "--font-selector":
                                                  "RlI7SW50ZXJEaXNwbGF5",
                                                "--framer-font-family":
                                                  '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                "--framer-font-size":
                                                  "31.95035204554568px",
                                                "--framer-letter-spacing":
                                                  "0.02em",
                                                "--framer-line-height": "1.6em",
                                                "--framer-text-color":
                                                  "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                              },
                                              children:
                                                "Trade on Fantastic, Build on Fantastic",
                                            }),
                                          }),
                                          className: "framer-1vcjymv",
                                          fonts: ["FR;InterDisplay"],
                                          verticalAlignment: "top",
                                          viewBox: "0 0 540 51",
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      n("div", {
                                        className: "framer-1c1obk8",
                                        "data-framer-name": "Button Group",
                                        children: [
                                          e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              AC1AeZZFw: {
                                                width: `max((min(max((${
                                                  s?.width || "100vw"
                                                } - 90px) / 3, 1px), 540px) - 16px) / 2, 1px)`,
                                              },
                                              GNZ1ceztv: {
                                                width: `max((min(max((${
                                                  s?.width || "100vw"
                                                } - 90px) / 3, 1px), 540px) - 16px) / 2, 1px)`,
                                              },
                                              H3LOnuSm8: {
                                                width: `max((min(${
                                                  s?.width || "100vw"
                                                } - 48px, 390px) - 16px) / 2, 1px)`,
                                              },
                                              vfXmh6fM_: {
                                                width: `max((min((${
                                                  s?.width || "100vw"
                                                } - 90px) * 0.4, 540px) - 16px) / 2, 1px)`,
                                              },
                                            },
                                            children: e(I, {
                                              height: 46,
                                              children: e(L, {
                                                className:
                                                  "framer-hslbgn-container",
                                                "data-framer-name":
                                                  "Start Trading",
                                                name: "Start Trading",
                                                nodeId: "Ao8VTP8B6",
                                                scopeId: "CxI6P2w7V",
                                                children: e(b, {
                                                  breakpoint: m,
                                                  overrides: {
                                                    AC1AeZZFw: {
                                                      style: { width: "100%" },
                                                    },
                                                    GNZ1ceztv: {
                                                      style: { width: "100%" },
                                                    },
                                                    H3LOnuSm8: {
                                                      style: { width: "100%" },
                                                    },
                                                    vfXmh6fM_: {
                                                      style: { width: "100%" },
                                                    },
                                                  },
                                                  children: e(pe, {
                                                    height: "100%",
                                                    id: "Ao8VTP8B6",
                                                    layoutId: "Ao8VTP8B6",
                                                    name: "Start Trading",
                                                    variant: "xs4skEaAn",
                                                    width: "100%",
                                                    y_FE1ngpF:
                                                      "https://app.Fantasticweb3.com",
                                                    yeUaVaHcq: "Get Started",
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              AC1AeZZFw: {
                                                width: `max((min(max((${
                                                  s?.width || "100vw"
                                                } - 90px) / 3, 1px), 540px) - 16px) / 2, 1px)`,
                                              },
                                              GNZ1ceztv: {
                                                width: `max((min(max((${
                                                  s?.width || "100vw"
                                                } - 90px) / 3, 1px), 540px) - 16px) / 2, 1px)`,
                                              },
                                              H3LOnuSm8: {
                                                width: `max((min(${
                                                  s?.width || "100vw"
                                                } - 48px, 390px) - 16px) / 2, 1px)`,
                                              },
                                              vfXmh6fM_: {
                                                width: `max((min((${
                                                  s?.width || "100vw"
                                                } - 90px) * 0.4, 540px) - 16px) / 2, 1px)`,
                                              },
                                            },
                                            children: e(I, {
                                              height: 46,
                                              children: e(L, {
                                                className:
                                                  "framer-1k5jg60-container",
                                                "data-framer-name":
                                                  "Start Building",
                                                name: "Start Building",
                                                nodeId: "AcSPOajsv",
                                                scopeId: "CxI6P2w7V",
                                                children: e(b, {
                                                  breakpoint: m,
                                                  overrides: {
                                                    AC1AeZZFw: {
                                                      style: { width: "100%" },
                                                    },
                                                    GNZ1ceztv: {
                                                      style: { width: "100%" },
                                                    },
                                                    H3LOnuSm8: {
                                                      style: { width: "100%" },
                                                    },
                                                    vfXmh6fM_: {
                                                      style: { width: "100%" },
                                                    },
                                                  },
                                                  children: e(pe, {
                                                    height: "100%",
                                                    id: "AcSPOajsv",
                                                    layoutId: "AcSPOajsv",
                                                    name: "Start Building",
                                                    variant: "a5T9vblTP",
                                                    width: "100%",
                                                    y_FE1ngpF:
                                                      "https://dumpops.gitbook.io/fantastic",
                                                    yeUaVaHcq: "Start Building",
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        e("section", {
                          className: "framer-1r3a5jl",
                          "data-framer-name": "Statistics Section",
                          children: e("div", {
                            className: "framer-qpqpjn",
                            "data-framer-name": "Content",
                            children: e("div", {
                              className: "framer-195lt8z",
                              "data-framer-name": "Statistic Bar",
                              children: n("div", {
                                className: "framer-1ve2ozx",
                                "data-border": !0,
                                "data-framer-name": "Stats",
                                children: [
                                  e("div", {
                                    className: "framer-1a70i4s",
                                    "data-framer-name": "Stat 1",
                                    children: n("div", {
                                      className: "framer-1dygpl1",
                                      "data-framer-name": "content",
                                      children: [
                                        e(I, {
                                          children: e(L, {
                                            className:
                                              "framer-47k835-container",
                                            isAuthoredByUser: !0,
                                            isModuleExternal: !0,
                                            nodeId: "VyhsM19wB",
                                            scopeId: "CxI6P2w7V",
                                            children: e(q, {
                                              color:
                                                "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                              height: "100%",
                                              iconSearch: "Home",
                                              iconSelection: "ClockOutline",
                                              id: "VyhsM19wB",
                                              layoutId: "VyhsM19wB",
                                              mirrored: !1,
                                              selectByList: !0,
                                              style: {
                                                height: "100%",
                                                width: "100%",
                                              },
                                              width: "100%",
                                            }),
                                          }),
                                        }),
                                        n("div", {
                                          className: "framer-1n31jok",
                                          "data-framer-name": "text",
                                          children: [
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                H3LOnuSm8: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "00.01s",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                                vfXmh6fM_: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "00.01s",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1tZWRpdW0=",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "20.19362101313321px",
                                                      "--framer-font-weight":
                                                        "500",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "00.01s",
                                                  }),
                                                }),
                                                className: "framer-a4at1d",
                                                "data-framer-name": "title",
                                                fonts: ["FS;Poppins-medium"],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 62 24",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                H3LOnuSm8: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "12px",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "Block time",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                                vfXmh6fM_: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "12px",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "Block time",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "15px",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "Block time",
                                                  }),
                                                }),
                                                className: "framer-1obt4c1",
                                                "data-framer-name": "subtitle",
                                                fonts: ["FS;Poppins-regular"],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 77 18",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  }),
                                  e("div", {
                                    className: "framer-9qiyqo",
                                    "data-framer-name": "divider",
                                  }),
                                  e("div", {
                                    className: "framer-17ajh7s",
                                    "data-framer-name": "Stat 2",
                                    children: n("div", {
                                      className: "framer-1rkmx1f",
                                      "data-framer-name": "content",
                                      children: [
                                        e(I, {
                                          children: e(L, {
                                            className:
                                              "framer-13wmexr-container",
                                            isAuthoredByUser: !0,
                                            isModuleExternal: !0,
                                            nodeId: "zMjaExPt3",
                                            scopeId: "CxI6P2w7V",
                                            children: e(q, {
                                              color:
                                                "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                              height: "100%",
                                              iconSearch: "Home",
                                              iconSelection: "User",
                                              id: "zMjaExPt3",
                                              layoutId: "zMjaExPt3",
                                              mirrored: !1,
                                              selectByList: !0,
                                              style: {
                                                height: "100%",
                                                width: "100%",
                                              },
                                              width: "100%",
                                            }),
                                          }),
                                        }),
                                        n("div", {
                                          className: "framer-zioi0a",
                                          "data-framer-name": "Text",
                                          children: [
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                H3LOnuSm8: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "1,096,806",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                                vfXmh6fM_: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "1,096,806",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1tZWRpdW0=",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "22.724803902288212px",
                                                      "--framer-font-weight":
                                                        "500",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "1,096,806",
                                                  }),
                                                }),
                                                className: "framer-vz0gd",
                                                "data-framer-name": "Title",
                                                fonts: ["FS;Poppins-medium"],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 105 27",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                H3LOnuSm8: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "12px",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "Users",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                                vfXmh6fM_: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "12px",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "Users",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "15px",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "Users",
                                                  }),
                                                }),
                                                className: "framer-e6ogns",
                                                "data-framer-name": "Subtitle",
                                                fonts: ["FS;Poppins-regular"],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 41 18",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  }),
                                  e("div", {
                                    className: "framer-1a2l6hl",
                                    "data-framer-name": "divider",
                                  }),
                                  e("div", {
                                    className: "framer-1475va1",
                                    "data-framer-name": "Stat 3",
                                    children: n("div", {
                                      className: "framer-12i3pzh",
                                      "data-framer-name": "Content",
                                      children: [
                                        e(I, {
                                          children: e(L, {
                                            className:
                                              "framer-xmx843-container",
                                            isAuthoredByUser: !0,
                                            isModuleExternal: !0,
                                            nodeId: "tfOS_YuQK",
                                            scopeId: "CxI6P2w7V",
                                            children: e(q, {
                                              color:
                                                "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                              height: "100%",
                                              iconSearch: "Home",
                                              iconSelection:
                                                "ArrowUnionVertical",
                                              id: "tfOS_YuQK",
                                              layoutId: "tfOS_YuQK",
                                              mirrored: !1,
                                              selectByList: !0,
                                              style: {
                                                height: "100%",
                                                width: "100%",
                                              },
                                              width: "100%",
                                            }),
                                          }),
                                        }),
                                        n("div", {
                                          className: "framer-1unl4ng",
                                          "data-framer-name": "Text",
                                          children: [
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                H3LOnuSm8: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "1,000,000",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                                vfXmh6fM_: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "1,000,000",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1tZWRpdW0=",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "28.6926196269262px",
                                                      "--framer-font-weight":
                                                        "500",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "1,000,000",
                                                  }),
                                                }),
                                                className: "framer-1s4ylug",
                                                "data-framer-name": "Title",
                                                fonts: ["FS;Poppins-medium"],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 133 34",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                H3LOnuSm8: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "12px",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children:
                                                        "Transactions/s",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                                vfXmh6fM_: {
                                                  children: e(a, {
                                                    children: e("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "12px",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children:
                                                        "Transactions/s",
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "20.134228187919465px",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "Transactions/s",
                                                  }),
                                                }),
                                                className: "framer-5czgbq",
                                                "data-framer-name": "Subtitle",
                                                fonts: ["FS;Poppins-regular"],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 150 24",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                            }),
                          }),
                        }),
                        e("section", {
                          className: "framer-1o0fhkm",
                          "data-framer-name": "Fantastic App Section",
                          children: n("div", {
                            className: "framer-1aqeblf",
                            "data-framer-name": "Content",
                            id: _,
                            ref: M,
                            children: [
                              n("div", {
                                className: "framer-impv2d",
                                "data-framer-name": "Sticky",
                                id: d,
                                ref: k,
                                children: [
                                  e(b, {
                                    breakpoint: m,
                                    overrides: {
                                      H3LOnuSm8: {
                                        __framer__styleTransformEffectEnabled:
                                          void 0,
                                      },
                                      vfXmh6fM_: {
                                        __framer__styleTransformEffectEnabled:
                                          void 0,
                                      },
                                    },
                                    children: n(be, {
                                      __framer__spring: {
                                        bounce: 0.2,
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.4,
                                        durationBasedSpring: !0,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stiffness: 500,
                                        type: "spring",
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 0,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 0.9,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 72,
                                          },
                                        },
                                        {
                                          ref: M,
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                        {
                                          ref: A,
                                          target: {
                                            opacity: 0,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 0.7,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger:
                                        "onScrollTarget",
                                      __framer__transformViewportThreshold: 1,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: "framer-1dtd5oj",
                                      "data-framer-name": "Title_Container",
                                      children: [
                                        e("div", {
                                          className: "framer-11cjsud",
                                          "data-border": !0,
                                          "data-framer-name": "Title_Tag",
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "Q1VTVE9NO1Byb3hpbWEgTm92YSBTZW1pYm9sZA==",
                                                  "--framer-font-family":
                                                    '"Proxima Nova Semibold", "Proxima Nova Semibold Placeholder", sans-serif',
                                                  "--framer-letter-spacing":
                                                    "-0.02em",
                                                  "--framer-line-height":
                                                    "1.6em",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: "Fantastic App",
                                              }),
                                            }),
                                            className: "framer-rjwqr1",
                                            "data-framer-name":
                                              "Section_Type_Notation",
                                            fonts: [
                                              "CUSTOM;Proxima Nova Semibold",
                                            ],
                                            verticalAlignment: "top",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        e("div", {
                                          className: "framer-kj70qe",
                                          "data-framer-name": "Title",
                                          children: e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              AC1AeZZFw: {
                                                viewBox:
                                                  "0 0 1035.0148198758636 392",
                                              },
                                              GNZ1ceztv: {
                                                viewBox:
                                                  "0 0 1035.0148198758636 392",
                                              },
                                              H3LOnuSm8: {
                                                children: n(a, {
                                                  children: [
                                                    e("h2", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "32px",
                                                        "--framer-letter-spacing":
                                                          "-0.04em",
                                                        "--framer-line-height":
                                                          "1.3em",
                                                        "--framer-text-alignment":
                                                          "center",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children:
                                                        "The First Decentralized",
                                                    }),
                                                    n("h2", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "32px",
                                                        "--framer-letter-spacing":
                                                          "-0.04em",
                                                        "--framer-line-height":
                                                          "1.3em",
                                                        "--framer-text-alignment":
                                                          "center",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: [
                                                        "Fully ",
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children: "Onchain",
                                                        }),
                                                        " Crypto",
                                                      ],
                                                    }),
                                                    e("h2", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "32px",
                                                        "--framer-letter-spacing":
                                                          "-0.04em",
                                                        "--framer-line-height":
                                                          "1.3em",
                                                        "--framer-text-alignment":
                                                          "center",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: "Exchange",
                                                    }),
                                                  ],
                                                }),
                                                viewBox: void 0,
                                              },
                                              qG46nI6kt: {
                                                viewBox:
                                                  "0 0 1035.0148198758636 392",
                                              },
                                              vfXmh6fM_: {
                                                viewBox:
                                                  "0 0 1035.0148198758636 392",
                                              },
                                            },
                                            children: e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  e("h2", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "100.37049689658932px",
                                                      "--framer-letter-spacing":
                                                        "-0.04em",
                                                      "--framer-line-height":
                                                        "1.3em",
                                                      "--framer-text-alignment":
                                                        "center",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children:
                                                      "The First Decentralized",
                                                  }),
                                                  n("h2", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "100.37049689658932px",
                                                      "--framer-letter-spacing":
                                                        "-0.04em",
                                                      "--framer-line-height":
                                                        "1.3em",
                                                      "--framer-text-alignment":
                                                        "center",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: [
                                                      "Fully ",
                                                      e("span", {
                                                        style: {
                                                          "--font-selector":
                                                            "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                          "--framer-font-family":
                                                            '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                          "--framer-text-color":
                                                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                        },
                                                        children: "Onchain",
                                                      }),
                                                      " Crypto",
                                                    ],
                                                  }),
                                                  e("h2", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlM7UG9wcGlucy1yZWd1bGFy",
                                                      "--framer-font-family":
                                                        '"Poppins", "Poppins Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "100.37049689658932px",
                                                      "--framer-letter-spacing":
                                                        "-0.04em",
                                                      "--framer-line-height":
                                                        "1.3em",
                                                      "--framer-text-alignment":
                                                        "center",
                                                      "--framer-text-color":
                                                        "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                    },
                                                    children: "Exchange",
                                                  }),
                                                ],
                                              }),
                                              className: "framer-v0kleo",
                                              "data-framer-name":
                                                "Fantastic is The First Decentralized  Fully Onchain Crypto  Exchange",
                                              fonts: [
                                                "FS;Poppins-regular",
                                                "CUSTOM;Teodor TRIAL Light Italic",
                                              ],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 1035 392",
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  U() &&
                                    e(be, {
                                      __framer__spring: {
                                        bounce: 0.2,
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.4,
                                        durationBasedSpring: !0,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stiffness: 500,
                                        type: "spring",
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 0.7,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                        {
                                          ref: k,
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                        {
                                          ref: P,
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 0.8,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger:
                                        "onScrollTarget",
                                      __framer__transformViewportThreshold: 1,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className:
                                        "framer-1mddier hidden-1qy9b29 hidden-1l0s0jc",
                                      "data-framer-name": "Laptop Seq",
                                      children: e(I, {
                                        children: e(L, {
                                          className: "framer-qlzaql-container",
                                          isAuthoredByUser: !0,
                                          isModuleExternal: !0,
                                          nodeId: "L0ZYfvmOp",
                                          scopeId: "CxI6P2w7V",
                                          children: e(We, {
                                            frameRate: 30,
                                            height: "100%",
                                            id: "L0ZYfvmOp",
                                            imageFit: "contain",
                                            images: [
                                              "https://framerusercontent.com/images/Yr3hjKpUVbp4hawe9MmOcAOxA.png",
                                              "https://framerusercontent.com/images/VJSC5vq0Vgvjx75DR1mDLEyh9o.png",
                                              "https://framerusercontent.com/images/asFa5wCBGKRTJRPWq1rXf77Ds.png",
                                              "https://framerusercontent.com/images/QCI3QxsHwCQwlCHE6E7iy0ozjo.png",
                                              "https://framerusercontent.com/images/MkZPGuhNsvdDT6yjADbAUXkZw.png",
                                              "https://framerusercontent.com/images/QWlm7UzaexcTS7JpYBuGpMiUUWs.png",
                                              "https://framerusercontent.com/images/mtx0rfUkcljyCDHlq54XYfluhCw.png",
                                              "https://framerusercontent.com/images/Xs1QMS4g42AA7clh7CldSM8vh3M.png",
                                              "https://framerusercontent.com/images/m8mVWngr16uvkfW9r66fZPN8po.png",
                                              "https://framerusercontent.com/images/Rry9xKWqqUgkNohXHpWi6vjYk.png",
                                              "https://framerusercontent.com/images/hYaMgq4G1hF9mHgIvMQThzYoZ6w.png",
                                              "https://framerusercontent.com/images/8RtBIKelBYCOZFZHEw7cFT8sQ0Q.png",
                                              "https://framerusercontent.com/images/ldzQFFFoMnEyeVMkUgJ9rUasL0.png",
                                              "https://framerusercontent.com/images/FYLgYQ4rwPVukCl1LL4H70GyN8.png",
                                              "https://framerusercontent.com/images/wsVPDZPAYIBHbTIy8KSF9gRir0.png",
                                              "https://framerusercontent.com/images/2VwVJYpWRTv6SkTTE1YBmWIp0E.png",
                                              "https://framerusercontent.com/images/wifnAJWZNbhgB3KliMmnDXTw.png",
                                              "https://framerusercontent.com/images/yhZsAvJQWhD3BfvrFMqsRbvLrw.png",
                                              "https://framerusercontent.com/images/TpSzweGXpKclVyp1jleQZyllw.png",
                                              "https://framerusercontent.com/images/rdc3Ek9PvAuwE8uC1HYwKnUzKo.png",
                                              "https://framerusercontent.com/images/hnIEORNg7kkVwKDw9fSnc4MFSs.png",
                                              "https://framerusercontent.com/images/iK3leMEolNvr7lKHDeY0gd2qo.png",
                                              "https://framerusercontent.com/images/1r2qocK5MgznMSZqvG71hJdETx4.png",
                                              "https://framerusercontent.com/images/zSAa88VxsvrSlFJTVKQYD5IeMBo.png",
                                              "https://framerusercontent.com/images/NBLvO2ZUQc6NAEocTN4sr2Rj6U.png",
                                              "https://framerusercontent.com/images/dkLMeLG25fxavpCYqqhGUQyqlM4.png",
                                              "https://framerusercontent.com/images/Ink2OQM4wLTWgZTklirjBxWqbzc.png",
                                              "https://framerusercontent.com/images/5q10Oiq7asIHcIk8vgikozKt7w.png",
                                              "https://framerusercontent.com/images/fAbwmpjNlMmltsmfeHmWOinteM.png",
                                              "https://framerusercontent.com/images/sPGvYC9Rk1H52e0rryypVgIfeTM.png",
                                              "https://framerusercontent.com/images/ZGzs6Tc6KYINMP8s1riDXZ0Rk.png",
                                              "https://framerusercontent.com/images/vNjZXhBFt9vIOcGELkygd20zM8.png",
                                              "https://framerusercontent.com/images/6i8ZfHTSQnyoRL25B66j9gEk6qI.png",
                                              "https://framerusercontent.com/images/czua6M7z5MzsBUPjbgkoLXUU.png",
                                              "https://framerusercontent.com/images/3GZ29rLDKibzx3hwCQBdEbqkVyI.png",
                                              "https://framerusercontent.com/images/JcvmlKT2DQNSPnaCVUo6a24aOCE.png",
                                              "https://framerusercontent.com/images/ryghusrYvG0bEAw68NGRmpT6MRY.png",
                                              "https://framerusercontent.com/images/lpoTZziXZwmgo4hAyAFqzB3Tio.png",
                                              "https://framerusercontent.com/images/1hy5LSoCyH1ZCQTnN9jgpPsRLP8.png",
                                              "https://framerusercontent.com/images/Gs6WyCzWiZsCypycBKiLPBiPMs.png",
                                              "https://framerusercontent.com/images/9FmyyNtV85Pnea5GbkUY5pofyvw.png",
                                              "https://framerusercontent.com/images/zQwEwK8mZiDYYgIqqteATAqHoHM.png",
                                              "https://framerusercontent.com/images/9MwAWwD1bkxDgzx8gBFASCHDD4.png",
                                            ],
                                            layoutId: "L0ZYfvmOp",
                                            mode: "image",
                                            posterEnabled: !1,
                                            scrollAreaHeight: 1e3,
                                            sequenceStartOffset: 0,
                                            style: {
                                              height: "100%",
                                              width: "100%",
                                            },
                                            triggerPosition:
                                              "text-align-middle",
                                            width: "100%",
                                          }),
                                        }),
                                      }),
                                    }),
                                  U() &&
                                    n(be, {
                                      __framer__spring: {
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.3,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stiffness: 500,
                                        type: "spring",
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 0,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 0.95,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                        {
                                          ref: j,
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                        {
                                          ref: ee,
                                          target: {
                                            opacity: 0,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: -75,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger:
                                        "onScrollTarget",
                                      __framer__transformViewportThreshold: 1,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className:
                                        "framer-9rectm hidden-1qy9b29 hidden-1l0s0jc",
                                      "data-framer-name": "specification 1",
                                      children: [
                                        e("div", {
                                          className: "framer-1iqzsp3",
                                          "data-framer-name": "Left",
                                          children: n("div", {
                                            className: "framer-1w9fb3d",
                                            children: [
                                              e("div", {
                                                className: "framer-6wek8u",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-764yb8-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "iJpDRASf2",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection: "Dollar",
                                                      id: "iJpDRASf2",
                                                      layoutId: "iJpDRASf2",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                              n("div", {
                                                className: "framer-dq6yvh",
                                                children: [
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(a, {
                                                      children: n("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "27px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children: [
                                                          "Low ",
                                                          e("span", {
                                                            style: {
                                                              "--font-selector":
                                                                "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                              "--framer-font-family":
                                                                '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                              "--framer-text-color":
                                                                "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                            },
                                                            children: "Fees",
                                                          }),
                                                        ],
                                                      }),
                                                    }),
                                                    className: "framer-gw9nqt",
                                                    "data-framer-name": "Title",
                                                    fonts: [
                                                      "FS;Poppins-regular",
                                                      "CUSTOM;Teodor TRIAL Light Italic",
                                                    ],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 112.46 27",
                                                    withExternalLayout: !0,
                                                  }),
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Zero gas and Low Fees on all",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "Orders",
                                                        }),
                                                      ],
                                                    }),
                                                    className: "framer-4r78ma",
                                                    fonts: ["FR;InterDisplay"],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 202 38",
                                                    withExternalLayout: !0,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                        e("div", {
                                          className: "framer-ezx5h3",
                                          "data-framer-name": "Spacer",
                                        }),
                                        e("div", {
                                          className: "framer-1q10vvj",
                                          "data-framer-name": "Left",
                                          children: n("div", {
                                            className: "framer-9tpsjx",
                                            children: [
                                              e("div", {
                                                className: "framer-1s4zlq5",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-l9qgxi-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "TiuLle63k",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection: "EyeAlt",
                                                      id: "TiuLle63k",
                                                      layoutId: "TiuLle63k",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                              n("div", {
                                                className: "framer-weiqjq",
                                                children: [
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "19.102844638949673px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "Fully ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "19.102844638949673px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children:
                                                            "Transparent",
                                                        }),
                                                      ],
                                                    }),
                                                    className: "framer-hzok2b",
                                                    "data-framer-name": "Title",
                                                    fonts: [
                                                      "FS;Poppins-regular",
                                                      "CUSTOM;Teodor TRIAL Light Italic",
                                                    ],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 97 39",
                                                    withExternalLayout: !0,
                                                  }),
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17.395348837209305px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Fully onchain orderbook. ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17.395348837209305px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Spot, Option, Future, and ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17.395348837209305px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "liquidations all happen on ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17.395348837209305px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Fantastic L3 and other ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17.395348837209305px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "chains, all shown realtime, ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17.395348837209305px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "powered by Tradingview.",
                                                        }),
                                                      ],
                                                    }),
                                                    className: "framer-154iwi2",
                                                    fonts: ["FR;InterDisplay"],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 200 125",
                                                    withExternalLayout: !0,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                      ],
                                    }),
                                  U() &&
                                    n(be, {
                                      __framer__spring: {
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.3,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stiffness: 500,
                                        type: "spring",
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 0,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 75,
                                          },
                                        },
                                        {
                                          ref: z,
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                        {
                                          ref: P,
                                          target: {
                                            opacity: 0,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 0.95,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 0,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger:
                                        "onScrollTarget",
                                      __framer__transformViewportThreshold: 1,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className:
                                        "framer-1ld5tnh hidden-1qy9b29 hidden-1l0s0jc",
                                      "data-framer-name": "specification 2",
                                      children: [
                                        e("div", {
                                          className: "framer-1kt08xh",
                                          "data-framer-name": "Left",
                                          children: n("div", {
                                            className: "framer-1m66wu5",
                                            children: [
                                              e("div", {
                                                className: "framer-1qwwe47",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-gvuq2p-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "kw1DSiet9",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection:
                                                        "WebWindow",
                                                      id: "kw1DSiet9",
                                                      layoutId: "kw1DSiet9",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                              n("div", {
                                                className: "framer-11xuj0z",
                                                children: [
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: n(a, {
                                                      children: [
                                                        n("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "19.02773824900935px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children: [
                                                            e("span", {
                                                              style: {
                                                                "--font-selector":
                                                                  "RlM7UG9wcGlucy1yZWd1bGFy",
                                                                "--framer-font-family":
                                                                  '"Poppins", "Poppins Placeholder", sans-serif',
                                                                "--framer-text-color":
                                                                  "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                              },
                                                              children: "Upto ",
                                                            }),
                                                            "1000X ",
                                                          ],
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "19.02773824900935px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "Leverage",
                                                        }),
                                                      ],
                                                    }),
                                                    className: "framer-1spkde2",
                                                    "data-framer-name": "Title",
                                                    fonts: [
                                                      "CUSTOM;Teodor TRIAL Light Italic",
                                                      "FS;Poppins-regular",
                                                    ],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 111 39",
                                                    withExternalLayout: !0,
                                                  }),
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "18px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Trade with life changing ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "18px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "plans on maximum capital ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "18px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "efficiency.",
                                                        }),
                                                      ],
                                                    }),
                                                    className: "framer-1ewc5rm",
                                                    fonts: ["FR;InterDisplay"],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 208 65",
                                                    withExternalLayout: !0,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                        e("div", {
                                          className: "framer-198duy8",
                                          "data-framer-name": "Spacer",
                                        }),
                                        e("div", {
                                          className: "framer-p6ym2",
                                          "data-framer-name": "Left",
                                          children: n("div", {
                                            className: "framer-19colkm",
                                            children: [
                                              e("div", {
                                                className: "framer-tijxw7",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-qbmsaw-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "Cm9GPkSNc",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection:
                                                        "ForwardOutline",
                                                      id: "Cm9GPkSNc",
                                                      layoutId: "Cm9GPkSNc",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                              n("div", {
                                                className: "framer-c4hcb0",
                                                children: [
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "30px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "100% ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "30px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children: "Seamless",
                                                        }),
                                                      ],
                                                    }),
                                                    className: "framer-2fac6a",
                                                    "data-framer-name": "Title",
                                                    fonts: [
                                                      "FS;Poppins-regular",
                                                      "CUSTOM;Teodor TRIAL Light Italic",
                                                    ],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 118.4 60",
                                                    withExternalLayout: !0,
                                                  }),
                                                  e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "one-click trading, email login, ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "cross-chain support, ultra",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "-fast 1M TPS transactions on ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlI7SW50ZXJEaXNwbGF5",
                                                            "--framer-font-family":
                                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "17px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "L3.",
                                                        }),
                                                      ],
                                                    }),
                                                    className: "framer-dliv30",
                                                    fonts: ["FR;InterDisplay"],
                                                    verticalAlignment: "top",
                                                    viewBox: "0 0 219 82",
                                                    withExternalLayout: !0,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                              U() &&
                                e("div", {
                                  className:
                                    "framer-1o9x53x hidden-1qy9b29 hidden-1l0s0jc",
                                  "data-framer-name": "Trigger-3",
                                  id: Q,
                                  ref: A,
                                  children: e("div", {
                                    className: "framer-zt4xr",
                                    "data-framer-name": "Trigger-4",
                                    id: H,
                                    ref: j,
                                  }),
                                }),
                              U() &&
                                e("div", {
                                  className:
                                    "framer-12kos9 hidden-1qy9b29 hidden-1l0s0jc",
                                  "data-framer-name": "Animation_Break",
                                }),
                              U() &&
                                e("div", {
                                  className:
                                    "framer-1nhcang hidden-1qy9b29 hidden-1l0s0jc",
                                  "data-framer-name": "Trigger-5",
                                  id: X,
                                  ref: ee,
                                }),
                              U() &&
                                e("div", {
                                  className:
                                    "framer-pr0fkc hidden-1qy9b29 hidden-1l0s0jc",
                                  "data-framer-name": "Trigger-6",
                                  id: Z,
                                  ref: z,
                                }),
                              U() &&
                                e("div", {
                                  className:
                                    "framer-ultlbq hidden-1qy9b29 hidden-1l0s0jc",
                                  "data-framer-name": "Animation_Break",
                                }),
                              B() &&
                                e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    H3LOnuSm8: {
                                      background: {
                                        alt: "",
                                        fit: "fit",
                                        pixelHeight: 3036,
                                        pixelWidth: 1530,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "280px",
                                        src: "/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif",
                                        srcSet:
                                          "/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif 516w,/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif?scale-down-to=2048 1032w,/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif 1530w",
                                      },
                                    },
                                    vfXmh6fM_: {
                                      background: {
                                        alt: "",
                                        fit: "fit",
                                        pixelHeight: 3036,
                                        pixelWidth: 1530,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "280px",
                                        src: "/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif",
                                        srcSet:
                                          "/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif 516w,/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif?scale-down-to=2048 1032w,/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif 1530w",
                                      },
                                    },
                                  },
                                  children: e(Xe, {
                                    background: {
                                      alt: "",
                                      fit: "fit",
                                      pixelHeight: 3036,
                                      pixelWidth: 1530,
                                      positionX: "center",
                                      positionY: "center",
                                      src: "/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif",
                                      srcSet:
                                        "/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif 516w,/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif?scale-down-to=2048 1032w,/framerusercontent.com/images/R8D3xVpygdGIfgpx3BFBmLc4DIc.avif 1530w",
                                    },
                                    className:
                                      "framer-1wx93qx hidden-el3fak hidden-uamweo hidden-tiyged hidden-nsyx9h",
                                    "data-framer-name": "Trade App Image",
                                  }),
                                }),
                              B() &&
                                e("div", {
                                  className:
                                    "framer-1yc5b5q hidden-el3fak hidden-uamweo hidden-tiyged hidden-nsyx9h",
                                  "data-framer-name":
                                    "Specifiations - Tablet/Mobile",
                                  children: n("div", {
                                    className: "framer-1aghfii",
                                    "data-border": !0,
                                    "data-framer-name": "Stats",
                                    children: [
                                      e("div", {
                                        className: "framer-u5cxb1",
                                        "data-framer-name": "Stat 1",
                                        children: n("div", {
                                          className: "framer-12q3e22",
                                          "data-framer-name": "content",
                                          children: [
                                            e(I, {
                                              children: e(L, {
                                                className:
                                                  "framer-1tffcb2-container",
                                                isAuthoredByUser: !0,
                                                isModuleExternal: !0,
                                                nodeId: "iNGsbPmYn",
                                                scopeId: "CxI6P2w7V",
                                                children: e(q, {
                                                  color:
                                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                  height: "100%",
                                                  iconSearch: "Home",
                                                  iconSelection: "Dollar",
                                                  id: "iNGsbPmYn",
                                                  layoutId: "iNGsbPmYn",
                                                  mirrored: !1,
                                                  selectByList: !0,
                                                  style: {
                                                    height: "100%",
                                                    width: "100%",
                                                  },
                                                  width: "100%",
                                                }),
                                              }),
                                            }),
                                            n("div", {
                                              className: "framer-x59nyi",
                                              "data-framer-name": "text",
                                              children: [
                                                e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: e(a, {
                                                    children: n("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "right",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: [
                                                        "Low ",
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-weight":
                                                              "400",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children: "Fees",
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                                  className: "framer-3ry91q",
                                                  "data-framer-name": "title",
                                                  fonts: [
                                                    "FS;Poppins-medium",
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                  ],
                                                  verticalAlignment: "top",
                                                  withExternalLayout: !0,
                                                }),
                                                e(b, {
                                                  breakpoint: m,
                                                  overrides: {
                                                    H3LOnuSm8: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Zero gas and Low Fees on all Orders",
                                                        }),
                                                      }),
                                                    },
                                                    vfXmh6fM_: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Zero gas and Low Fees on all Orders",
                                                        }),
                                                      }),
                                                    },
                                                  },
                                                  children: e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(a, {
                                                      children: e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "12px",
                                                          "--framer-line-height":
                                                            "1.4em",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children:
                                                          "Zero gas and Lowest Fees on all Orders",
                                                      }),
                                                    }),
                                                    className: "framer-12c1b32",
                                                    "data-framer-name":
                                                      "subtitle",
                                                    fonts: [
                                                      "FS;Poppins-regular",
                                                    ],
                                                    verticalAlignment: "top",
                                                    withExternalLayout: !0,
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                      e("div", {
                                        className: "framer-1ilek7m",
                                        "data-framer-name": "divider",
                                      }),
                                      e("div", {
                                        className: "framer-18xjvcs",
                                        "data-framer-name": "Stat 2",
                                        children: n("div", {
                                          className: "framer-a2sgqw",
                                          "data-framer-name": "content",
                                          children: [
                                            e(I, {
                                              children: e(L, {
                                                className:
                                                  "framer-1lr8wec-container",
                                                isAuthoredByUser: !0,
                                                isModuleExternal: !0,
                                                nodeId: "LTsLJRJDu",
                                                scopeId: "CxI6P2w7V",
                                                children: e(q, {
                                                  color:
                                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                  height: "100%",
                                                  iconSearch: "Home",
                                                  iconSelection: "EyeAlt",
                                                  id: "LTsLJRJDu",
                                                  layoutId: "LTsLJRJDu",
                                                  mirrored: !1,
                                                  selectByList: !0,
                                                  style: {
                                                    height: "100%",
                                                    width: "100%",
                                                  },
                                                  width: "100%",
                                                }),
                                              }),
                                            }),
                                            n("div", {
                                              className: "framer-14ag6e3",
                                              "data-framer-name": "text",
                                              children: [
                                                e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: e(a, {
                                                    children: n("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                        "--framer-font-family":
                                                          '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-text-alignment":
                                                          "left",
                                                        "--framer-text-color":
                                                          "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      },
                                                      children: [
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1tZWRpdW0=",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-weight":
                                                              "500",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "Fully ",
                                                        }),
                                                        "Transparent",
                                                      ],
                                                    }),
                                                  }),
                                                  className: "framer-jbo977",
                                                  "data-framer-name": "title",
                                                  fonts: [
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                    "FS;Poppins-medium",
                                                  ],
                                                  verticalAlignment: "top",
                                                  withExternalLayout: !0,
                                                }),
                                                e(b, {
                                                  breakpoint: m,
                                                  overrides: {
                                                    H3LOnuSm8: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Fully onchain orderbook. Spot, Option, Future, and liquidations all happen on Fantastic L3 and other chains, all shown realtime, powered by Tradingview.",
                                                        }),
                                                      }),
                                                    },
                                                    vfXmh6fM_: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Fully onchain orderbook. Spot, Option, Future, and liquidations all happen on Fantastic L3 and other chains, all shown realtime, powered by Tradingview.",
                                                        }),
                                                      }),
                                                    },
                                                  },
                                                  children: e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(a, {
                                                      children: e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "12px",
                                                          "--framer-line-height":
                                                            "1.4em",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children:
                                                          "Fully on-chain order book on Fantastic L3, powered by TradingView.",
                                                      }),
                                                    }),
                                                    className: "framer-qjcshg",
                                                    "data-framer-name":
                                                      "subtitle",
                                                    fonts: [
                                                      "FS;Poppins-regular",
                                                    ],
                                                    verticalAlignment: "top",
                                                    withExternalLayout: !0,
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                      e("div", {
                                        className: "framer-qej8yn",
                                        "data-framer-name": "divider",
                                      }),
                                      e("div", {
                                        className: "framer-100flzu",
                                        "data-framer-name": "Stat 3",
                                        children: n("div", {
                                          className: "framer-1tdx0wm",
                                          "data-framer-name": "content",
                                          children: [
                                            e(I, {
                                              children: e(L, {
                                                className:
                                                  "framer-9k04rl-container",
                                                isAuthoredByUser: !0,
                                                isModuleExternal: !0,
                                                nodeId: "KZZh7iSLT",
                                                scopeId: "CxI6P2w7V",
                                                children: e(q, {
                                                  color:
                                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                  height: "100%",
                                                  iconSearch: "Home",
                                                  iconSelection:
                                                    "ForwardOutline",
                                                  id: "KZZh7iSLT",
                                                  layoutId: "KZZh7iSLT",
                                                  mirrored: !1,
                                                  selectByList: !0,
                                                  style: {
                                                    height: "100%",
                                                    width: "100%",
                                                  },
                                                  width: "100%",
                                                }),
                                              }),
                                            }),
                                            n("div", {
                                              className: "framer-7dxq5j",
                                              "data-framer-name": "text",
                                              children: [
                                                e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: e(a, {
                                                    children: n("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                        "--framer-font-family":
                                                          '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-text-alignment":
                                                          "left",
                                                        "--framer-text-color":
                                                          "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      },
                                                      children: [
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1tZWRpdW0=",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-weight":
                                                              "500",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "100% ",
                                                        }),
                                                        "Seamless",
                                                      ],
                                                    }),
                                                  }),
                                                  className: "framer-18kjzol",
                                                  "data-framer-name": "title",
                                                  fonts: [
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                    "FS;Poppins-medium",
                                                  ],
                                                  verticalAlignment: "top",
                                                  withExternalLayout: !0,
                                                }),
                                                e(b, {
                                                  breakpoint: m,
                                                  overrides: {
                                                    H3LOnuSm8: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "one-click trading, email login, cross-chain support, ultra-fast 1M TPS transactions on L3.",
                                                        }),
                                                      }),
                                                    },
                                                    vfXmh6fM_: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "one-click trading, email login, cross-chain support, ultra-fast 1M TPS transactions on L3.",
                                                        }),
                                                      }),
                                                    },
                                                  },
                                                  children: e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(a, {
                                                      children: e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "12px",
                                                          "--framer-line-height":
                                                            "1.4em",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children:
                                                          "One-click trading, email login, and ultra-fast 1M TPS transactions.",
                                                      }),
                                                    }),
                                                    className: "framer-1a38bje",
                                                    "data-framer-name":
                                                      "subtitle",
                                                    fonts: [
                                                      "FS;Poppins-regular",
                                                    ],
                                                    verticalAlignment: "top",
                                                    withExternalLayout: !0,
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                      e("div", {
                                        className: "framer-fx83cy",
                                        "data-framer-name": "divider",
                                      }),
                                      e("div", {
                                        className: "framer-4ugn4b",
                                        "data-framer-name": "Stat 3",
                                        children: n("div", {
                                          className: "framer-2frq9v",
                                          "data-framer-name": "content",
                                          children: [
                                            e(I, {
                                              children: e(L, {
                                                className:
                                                  "framer-104hh48-container",
                                                isAuthoredByUser: !0,
                                                isModuleExternal: !0,
                                                nodeId: "sO26PtiTT",
                                                scopeId: "CxI6P2w7V",
                                                children: e(q, {
                                                  color:
                                                    "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                  height: "100%",
                                                  iconSearch: "Home",
                                                  iconSelection: "WebWindow",
                                                  id: "sO26PtiTT",
                                                  layoutId: "sO26PtiTT",
                                                  mirrored: !1,
                                                  selectByList: !0,
                                                  style: {
                                                    height: "100%",
                                                    width: "100%",
                                                  },
                                                  width: "100%",
                                                }),
                                              }),
                                            }),
                                            n("div", {
                                              className: "framer-11olxtw",
                                              "data-framer-name": "text",
                                              children: [
                                                e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: e(a, {
                                                    children: n("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1tZWRpdW0=",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "20px",
                                                        "--framer-font-weight":
                                                          "500",
                                                        "--framer-text-alignment":
                                                          "left",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: [
                                                        "Upto ",
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-weight":
                                                              "400",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children: "1000X ",
                                                        }),
                                                        "Leverage",
                                                      ],
                                                    }),
                                                  }),
                                                  className: "framer-y9kvtt",
                                                  "data-framer-name": "title",
                                                  fonts: [
                                                    "FS;Poppins-medium",
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                  ],
                                                  verticalAlignment: "top",
                                                  withExternalLayout: !0,
                                                }),
                                                e(b, {
                                                  breakpoint: m,
                                                  overrides: {
                                                    H3LOnuSm8: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Trade with life changing plans on maximum capital efficiency",
                                                        }),
                                                      }),
                                                    },
                                                    vfXmh6fM_: {
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "12px",
                                                            "--framer-line-height":
                                                              "1.4em",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Trade with life changing plans on maximum capital efficiency",
                                                        }),
                                                      }),
                                                    },
                                                  },
                                                  children: e(p, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(a, {
                                                      children: e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "12px",
                                                          "--framer-line-height":
                                                            "1.4em",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children:
                                                          "Trade with balls to maximize Capital efficiency.",
                                                      }),
                                                    }),
                                                    className: "framer-jqo2hb",
                                                    "data-framer-name":
                                                      "subtitle",
                                                    fonts: [
                                                      "FS;Poppins-regular",
                                                    ],
                                                    verticalAlignment: "top",
                                                    withExternalLayout: !0,
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    n("section", {
                      className: "framer-zk84f8",
                      "data-framer-name": "Video Spacer Section",
                      id: N,
                      ref: P,
                      children: [
                        e(I, {
                          children: e(L, {
                            className: "framer-zykxjz-container",
                            isAuthoredByUser: !0,
                            isModuleExternal: !0,
                            nodeId: "n_gdoDao5",
                            scopeId: "CxI6P2w7V",
                            children: e(Je, {
                              backgroundColor: "rgba(0, 0, 0, 0)",
                              borderRadius: 0,
                              bottomLeftRadius: 0,
                              bottomRightRadius: 0,
                              controls: !1,
                              height: "100%",
                              id: "n_gdoDao5",
                              isMixedBorderRadius: !1,
                              layoutId: "n_gdoDao5",
                              loop: !0,
                              muted: !1,
                              objectFit: "fill",
                              playing: !0,
                              posterEnabled: !0,
                              srcFile:
                                "https://framerusercontent.com/assets/MKFablWlx07uMymP8L7FzPD4.mp4",
                              srcType: "Upload",
                              srcUrl:
                                "https://res.cloudinary.com/dizi0huut/video/upload/f_auto:video,q_auto/bfa5mzyv2u36jbzndncc",
                              startTime: 0,
                              style: { height: "100%", width: "100%" },
                              topLeftRadius: 0,
                              topRightRadius: 0,
                              volume: 0,
                              width: "100%",
                            }),
                          }),
                        }),
                        e("div", {
                          className: "framer-1sz95bu",
                          "data-framer-name": "Content",
                        }),
                      ],
                    }),
                    e("div", {
                      className: "framer-lmile1",
                      "data-framer-name": "Fantastic Stack Section",
                      children: n("div", {
                        className: "framer-1g2jcom",
                        "data-framer-name": "Content",
                        children: [
                          e(b, {
                            breakpoint: m,
                            overrides: {
                              H3LOnuSm8: {
                                __framer__styleTransformEffectEnabled: void 0,
                              },
                            },
                            children: n(be, {
                              __framer__spring: {
                                bounce: 0.2,
                                damping: 60,
                                delay: 0,
                                duration: 0.4,
                                durationBasedSpring: !0,
                                ease: [0.44, 0, 0.56, 1],
                                mass: 1,
                                stiffness: 500,
                                type: "spring",
                              },
                              __framer__styleTransformEffectEnabled: !0,
                              __framer__transformTargets: [
                                {
                                  target: {
                                    opacity: 0,
                                    rotate: 0,
                                    rotateX: 0,
                                    rotateY: 0,
                                    scale: 0.9,
                                    skewX: 0,
                                    skewY: 0,
                                    x: 0,
                                    y: 72,
                                  },
                                },
                                {
                                  ref: P,
                                  target: {
                                    opacity: 1,
                                    rotate: 0,
                                    rotateX: 0,
                                    rotateY: 0,
                                    scale: 1,
                                    skewX: 0,
                                    skewY: 0,
                                    x: 0,
                                    y: 0,
                                  },
                                },
                              ],
                              __framer__transformTrigger: "onScrollTarget",
                              __framer__transformViewportThreshold: 0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              className: "framer-1a30e3a",
                              "data-framer-name": "Section title container",
                              id: ie,
                              ref: Y,
                              children: [
                                e("div", {
                                  className: "framer-164xtee",
                                  "data-border": !0,
                                  "data-framer-name": "Title Tag",
                                  children: e(p, {
                                    __fromCanvasComponent: !0,
                                    children: e(a, {
                                      children: e("p", {
                                        style: {
                                          "--font-selector":
                                            "Q1VTVE9NO1Byb3hpbWEgTm92YSBTZW1pYm9sZA==",
                                          "--framer-font-family":
                                            '"Proxima Nova Semibold", "Proxima Nova Semibold Placeholder", sans-serif',
                                          "--framer-letter-spacing": "-0.02em",
                                          "--framer-line-height": "1.6em",
                                          "--framer-text-color":
                                            "rgb(255, 255, 255)",
                                        },
                                        children: "How it works?",
                                      }),
                                    }),
                                    className: "framer-5fnxe8",
                                    fonts: ["CUSTOM;Proxima Nova Semibold"],
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                  }),
                                }),
                                e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    H3LOnuSm8: {
                                      children: n(a, {
                                        children: [
                                          e("h2", {
                                            style: {
                                              "--font-selector":
                                                "RlM7UG9wcGlucy1yZWd1bGFy",
                                              "--framer-font-family":
                                                '"Poppins", "Poppins Placeholder", sans-serif',
                                              "--framer-font-size": "32px",
                                              "--framer-letter-spacing":
                                                "-0.04em",
                                              "--framer-text-alignment":
                                                "center",
                                              "--framer-text-color":
                                                "rgb(255, 255, 255)",
                                            },
                                            children: "Learn About ",
                                          }),
                                          n("h2", {
                                            style: {
                                              "--font-selector":
                                                "RlM7UG9wcGlucy1yZWd1bGFy",
                                              "--framer-font-family":
                                                '"Poppins", "Poppins Placeholder", sans-serif',
                                              "--framer-font-size": "32px",
                                              "--framer-letter-spacing":
                                                "-0.04em",
                                              "--framer-text-alignment":
                                                "center",
                                              "--framer-text-color":
                                                "rgb(255, 255, 255)",
                                            },
                                            children: [
                                              "The ",
                                              e("span", {
                                                style: {
                                                  "--font-selector":
                                                    "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                  "--framer-font-family":
                                                    '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                  "--framer-text-color":
                                                    "rgb(195, 245, 60)",
                                                },
                                                children: "Fantastic ",
                                              }),
                                              "Stack ",
                                            ],
                                          }),
                                          e("h2", {
                                            style: {
                                              "--font-selector":
                                                "RlM7UG9wcGlucy1yZWd1bGFy",
                                              "--framer-font-family":
                                                '"Poppins", "Poppins Placeholder", sans-serif',
                                              "--framer-font-size": "32px",
                                              "--framer-letter-spacing":
                                                "-0.04em",
                                              "--framer-text-alignment":
                                                "center",
                                              "--framer-text-color":
                                                "rgb(255, 255, 255)",
                                            },
                                            children: "System",
                                          }),
                                        ],
                                      }),
                                      viewBox: void 0,
                                    },
                                  },
                                  children: e(p, {
                                    __fromCanvasComponent: !0,
                                    children: n(a, {
                                      children: [
                                        e("h2", {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "60px",
                                            "--framer-letter-spacing":
                                              "-0.04em",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: "Learn About ",
                                        }),
                                        n("h2", {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "60px",
                                            "--framer-letter-spacing":
                                              "-0.04em",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: [
                                            "The ",
                                            e("span", {
                                              style: {
                                                "--font-selector":
                                                  "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                "--framer-font-family":
                                                  '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                "--framer-text-color":
                                                  "rgb(195, 245, 60)",
                                              },
                                              children: "Fantastic ",
                                            }),
                                            "Stack ",
                                          ],
                                        }),
                                        e("h2", {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "60px",
                                            "--framer-letter-spacing":
                                              "-0.04em",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: "System",
                                        }),
                                      ],
                                    }),
                                    className: "framer-q173po",
                                    "data-framer-name": "Title",
                                    fonts: [
                                      "FS;Poppins-regular",
                                      "CUSTOM;Teodor TRIAL Light Italic",
                                    ],
                                    verticalAlignment: "top",
                                    viewBox: "0 0 490.4 216",
                                    withExternalLayout: !0,
                                  }),
                                }),
                              ],
                            }),
                          }),
                          n("div", {
                            className: "framer-1hznfhi",
                            "data-framer-name": "Sticky Stack Container",
                            id: fe,
                            ref: xe,
                            children: [
                              e(b, {
                                breakpoint: m,
                                overrides: {
                                  H3LOnuSm8: { "data-border": !0 },
                                  vfXmh6fM_: { "data-border": !0 },
                                },
                                children: e("div", {
                                  className: "framer-pyh41r",
                                  "data-framer-name": "Stack Sequence",
                                  children: e(I, {
                                    children: e(L, {
                                      className: "framer-1ux14rm-container",
                                      isAuthoredByUser: !0,
                                      isModuleExternal: !0,
                                      nodeId: "go635cKmS",
                                      scopeId: "CxI6P2w7V",
                                      children: e(b, {
                                        breakpoint: m,
                                        overrides: {
                                          H3LOnuSm8: {
                                            imageFit: "cover",
                                            images: [
                                              "https://framerusercontent.com/images/6uYLeIeee2ezUS6N6x25KUfR0.png",
                                              "https://framerusercontent.com/images/DIos1dsmuKHO3vKYYDGs3k4Tp0.png",
                                              "https://framerusercontent.com/images/lXPGeVhl6jcNMMXGrnuwz5gZ5hc.png",
                                              "https://framerusercontent.com/images/4jP75DvGT67lGCunD7cwii8DvE.png",
                                              "https://framerusercontent.com/images/XZuRhhZLytDe0LwlD7G0OERJyw.png",
                                              "https://framerusercontent.com/images/xrdMruOhhqy3pdLtu28ulyWfekU.png",
                                              "https://framerusercontent.com/images/VhqF70HYr75WcoqmKiuwOCfJzoc.png",
                                              "https://framerusercontent.com/images/UE2LdY6E66T6UxDl4WL7vsk0gHk.png",
                                              "https://framerusercontent.com/images/4z57yQSFlhbhjD7Bk5AgRd4qs.png",
                                              "https://framerusercontent.com/images/I6r1muiTLX9bbs7WmfHVX4VTYo.png",
                                              "https://framerusercontent.com/images/xZb6dDHeRxsFyxPsnKhq01QLFM.png",
                                              "https://framerusercontent.com/images/paSdOsVgF9836XRuPWESuoMX4.png",
                                              "https://framerusercontent.com/images/bWOWgcuG9J9fbpNyUh0T9kkk.png",
                                              "https://framerusercontent.com/images/inrwHqXGPNFVTycv0f0Quc88M.png",
                                              "https://framerusercontent.com/images/buEdegbT8wqljdZSQoDuua1cfH4.png",
                                              "https://framerusercontent.com/images/D5JEVJD4icsRSZVSURB9OMG69g.png",
                                              "https://framerusercontent.com/images/ZVMcU4gyEdkFfEpOb4elKnykI.png",
                                              "https://framerusercontent.com/images/HjOzgDFx3svAhyb2XYwZ8l4Zvmo.png",
                                              "https://framerusercontent.com/images/0RMAyp7r5zOJqLZtkJU3x2TIyHM.png",
                                              "https://framerusercontent.com/images/I4GIPw9RwB1BYNnePUH3v5uTA.png",
                                              "https://framerusercontent.com/images/zNpfcQqY0HDwACw58HqNa4Bqk.png",
                                              "https://framerusercontent.com/images/vu5cAdQfxmfVDxAjVRaJGTlD8fs.png",
                                              "https://framerusercontent.com/images/hfOSOhULl0svRqMNo3vgaECuC5w.png",
                                              "https://framerusercontent.com/images/jdpGObWpgGTzBqKKe7oSIMftrc.png",
                                              "https://framerusercontent.com/images/Ts0UiwXGVaODZJSsoGzDmrJ64s.png",
                                              "https://framerusercontent.com/images/pTpP9qwA9clXLLdQ3gb0DxI6l4.png",
                                              "https://framerusercontent.com/images/zrxKeUHa7k68TtTPTJRGTbtdLAY.png",
                                              "https://framerusercontent.com/images/C6TC8hBDZolhYNMN09zxfZHstg.png",
                                              "https://framerusercontent.com/images/3mVjCammQxRg94m0cUHBJxp4pXU.png",
                                              "https://framerusercontent.com/images/UOjsT4s4yO7DClndG7UaMz4MyWo.png",
                                              "https://framerusercontent.com/images/4hDcrSsmFs0eDgFYRzqacbP2fi4.png",
                                              "https://framerusercontent.com/images/k8gR3QB68caa4FmzdUwpJhJ7NI.png",
                                              "https://framerusercontent.com/images/gXHAB7cZ4x65fYoPwHMY7Xo4.png",
                                              "https://framerusercontent.com/images/FsFLBdo1875icnByVXgqCFUr0s.png",
                                              "https://framerusercontent.com/images/Aq8gCOFCHs8x4nWxqRe6vJlj6FE.png",
                                              "https://framerusercontent.com/images/IyJ4ixvwgz3cufoLomY5GYrMgA.png",
                                              "https://framerusercontent.com/images/FbzCv8F7kq4EmjE4Kg58ZYUQGYg.png",
                                              "https://framerusercontent.com/images/SolDCoWbKKogWhCHSCFIEVj330.png",
                                              "https://framerusercontent.com/images/5fos0QhD7bYi28tTTi9uXgclk.png",
                                              "https://framerusercontent.com/images/FoNXSvMUQV9ojChF0CMWgiXa84.png",
                                              "https://framerusercontent.com/images/VH0Yxp6ffZmveD8Qz7wkuHdQ.png",
                                              "https://framerusercontent.com/images/WZOT6jqeaJNaUmodPjZuypN6r0.png",
                                              "https://framerusercontent.com/images/KxCAAnvrWsshvmpC4mhV2EScVY.png",
                                              "https://framerusercontent.com/images/CBYVS2lCTr1Yre8BXD2eucJEls.png",
                                              "https://framerusercontent.com/images/6mQrTK2S2AIUhAxsasPPpo7nHqQ.png",
                                              "https://framerusercontent.com/images/LKlOjfSNlzI10IujklCjJ9jZ5D0.png",
                                              "https://framerusercontent.com/images/JNAq2KDQIroMzFAPikfVnYyz2Eo.png",
                                              "https://framerusercontent.com/images/EAcJG1YpK1bD7otGtAra9ZW64g.png",
                                              "https://framerusercontent.com/images/T3v5YJZv2977A9xnhSVH9o1hps.png",
                                              "https://framerusercontent.com/images/J8xMbrtR4OBXT3LOErAMd2LQ4.png",
                                              "https://framerusercontent.com/images/KrDHBAZZ3coLoTew2ujWqCUFo.png",
                                              "https://framerusercontent.com/images/r60Y4GYOQBXJMQqqDUAVXP4EHJA.png",
                                              "https://framerusercontent.com/images/au4Z07eNX7eYRAA0JPF6uNleiz0.png",
                                              "https://framerusercontent.com/images/LeFAEOaGiS1PBUc20Rx9Tq0Vzh8.png",
                                              "https://framerusercontent.com/images/zQEHTCPzJPhWryuybb1NAT1Rbog.png",
                                              "https://framerusercontent.com/images/ScBhjMl2J5QwcIW6qPEBfF95j6c.png",
                                              "https://framerusercontent.com/images/12XvSVJZLpnNhxWIf2u23aJPpZg.png",
                                              "https://framerusercontent.com/images/wnOjuScnADVgueNhQKL0ehCudA.png",
                                              "https://framerusercontent.com/images/L4iPKsUYhc9Jd6rwidbS298k.png",
                                              "https://framerusercontent.com/images/vdVP1V3CUCvKUwzB9cSvnM6aZw.png",
                                              "https://framerusercontent.com/images/hBftj8Ke1eICqV9V3ntZWiebo8.png",
                                              "https://framerusercontent.com/images/YXOG1VNIEBr7TDHlPzaX6NUeaBQ.png",
                                              "https://framerusercontent.com/images/nJSRmY7WaNwOaxcazu75iYq7iU.png",
                                              "https://framerusercontent.com/images/ZfEn5x7v397OvNdJUi2f3bmKss.png",
                                              "https://framerusercontent.com/images/ngFhQJalLIysC1eJ1hyDHrgXWJk.png",
                                              "https://framerusercontent.com/images/TyQE2pBPZWgJs3pXJ5hAGeQWR9Q.png",
                                              "https://framerusercontent.com/images/NsF9ai4sP5lZJGnxS6EpJZlTGQ.png",
                                              "https://framerusercontent.com/images/cKgqSAjHa1W8YCsHoJ9bbLPSEe0.png",
                                              "https://framerusercontent.com/images/vr3sRRlNoMqOtAUGOGxkhOuoI.png",
                                              "https://framerusercontent.com/images/4h2yNekmW3wGrx5XKPgzUcRD20.png",
                                              "https://framerusercontent.com/images/gvHwhzw7QCNlDMsx7rjU6JPbacc.png",
                                              "https://framerusercontent.com/images/0xL1nFQ9uwoLE9Pu0WtK5jVLfY.png",
                                              "https://framerusercontent.com/images/q5FXMyh1eoWQelnqpH9Z1s2KKEQ.png",
                                              "https://framerusercontent.com/images/t3klKqlTC28E9yLosi9CA8ZALo.png",
                                              "https://framerusercontent.com/images/voVsBoRczB771iu4TzKUNhNlkg.png",
                                              "https://framerusercontent.com/images/UFoJFvowD04MqrBECSErmSKQrE.png",
                                              "https://framerusercontent.com/images/B0q8NxCcSpPAyLX9fVhEZ2PAhUg.png",
                                              "https://framerusercontent.com/images/v4TP31ZIsKy4NUnJKsyl6PxTUbk.png",
                                              "https://framerusercontent.com/images/Pq2FRotxkFC0fs5gA5tO0pnioc.png",
                                              "https://framerusercontent.com/images/Ry7e6q5rKdVPNfaL7GfA4lj6FPM.png",
                                              "https://framerusercontent.com/images/MfDUXsIgVMHFWTC0AXCd7Unrhk.png",
                                              "https://framerusercontent.com/images/8wJyQIptzQyVWNCZsrOyfIi7QFM.png",
                                              "https://framerusercontent.com/images/s5l34sZcKm72w2CpxlSxJgCW0.png",
                                              "https://framerusercontent.com/images/W5IDqQmnTbIurIuD4trcUQQA1E0.png",
                                              "https://framerusercontent.com/images/vjEM7t5WCbdKRfWCmCf4ZDkrRc.png",
                                              "https://framerusercontent.com/images/Yn6TNNLFNLOFKAYmkZ5wPCzDM.png",
                                              "https://framerusercontent.com/images/FI7Qvvi9NozOzMxzP3NrxVqxIA.png",
                                              "https://framerusercontent.com/images/jlBD9DWYeMhb0rD8EYaf7RVx4.png",
                                              "https://framerusercontent.com/images/YkBVbVS7tgojg4giJS5m8UoY0Y.png",
                                              "https://framerusercontent.com/images/zo2abU7TVec9uXEiesc4bv6nZY.png",
                                              "https://framerusercontent.com/images/r0QHwyJ8yK9xJNQ8gujzo9l3UaA.png",
                                              "https://framerusercontent.com/images/3a4BRrSjw1NHDDpyBmdCorCkge8.png",
                                              "https://framerusercontent.com/images/WARCyqvI1Jb9s7fMygp6hMTNsk.png",
                                              "https://framerusercontent.com/images/49buFr1sGqhLrE5o9ZrRN0XxOw.png",
                                              "https://framerusercontent.com/images/YHbaVsYJKKUPCw9Y2xK6xjdXg.png",
                                              "https://framerusercontent.com/images/1NZ3gL8ODgdxSNvC5q84cFj6Yw.png",
                                              "https://framerusercontent.com/images/4NHzBQWt5DnBaX8K9NwLrFfR58.png",
                                              "https://framerusercontent.com/images/oK3hEGvczyB8ahl3GS0fqZio3CI.png",
                                              "https://framerusercontent.com/images/IVchBwQn3LDZ6AJX8ImIH7doWrk.png",
                                              "https://framerusercontent.com/images/RnQafqegbCQDqGAEOmfkbdplAOY.png",
                                              "https://framerusercontent.com/images/U8FBpDWmDraWxpWaLT9EtPnXaE.png",
                                              "https://framerusercontent.com/images/17cPcpsqEe5e9EcAxlF6RivgHw.png",
                                              "https://framerusercontent.com/images/hftQ48TMMVQQ8hep1FBTacGyGo.png",
                                              "https://framerusercontent.com/images/oYBcqdYOA1Pv5vZHmDql6h07lDc.png",
                                              "https://framerusercontent.com/images/1iHzHIjTUfnGE9mYeyZx6ZS2Nms.png",
                                              "https://framerusercontent.com/images/nit8TFF8xbfsw3ji2PinwHPPE.png",
                                              "https://framerusercontent.com/images/H15ai6BfwtxXe4c4V8usWHh9i4Y.png",
                                              "https://framerusercontent.com/images/XB9dDtDYJfMfCdqlLjyAmvmgMw.png",
                                              "https://framerusercontent.com/images/7nXRbA3jO1cBonll5SfX1kyNeIg.png",
                                              "https://framerusercontent.com/images/uF63iKO4k6gyW6EajcjXSqc4U.png",
                                              "https://framerusercontent.com/images/QsY9S0ZApOb01WRIjag4A405iXo.png",
                                              "https://framerusercontent.com/images/lGY28L9zqWzpSFCI9aLPn3CI.png",
                                              "https://framerusercontent.com/images/TMCumL8R5fhTjnUeh59TmMlZnU.png",
                                              "https://framerusercontent.com/images/on65kxLwCDoHT5ygKq6P51mRs.png",
                                              "https://framerusercontent.com/images/gLn9CmqIZTGO7KBqik141OSwDZ8.png",
                                              "https://framerusercontent.com/images/xABvs08Nbd4GHQn1zjnWbereClI.png",
                                              "https://framerusercontent.com/images/T51QwWxNy25XhFSyB7ad3eHTro.png",
                                              "https://framerusercontent.com/images/tGDIWlSI3cpP6FTe9hFuBzJusqE.png",
                                              "https://framerusercontent.com/images/LrVqE5fztxUlqJEZ9YIAKq88XNk.png",
                                              "https://framerusercontent.com/images/zfMV06OiW0Laq1kTNSl2Ab0M3GA.png",
                                              "https://framerusercontent.com/images/zfMV06OiW0Laq1kTNSl2Ab0M3GA.png",
                                              "https://framerusercontent.com/images/hKraDwCujYMBviYAoxwEi2FhKmU.png",
                                              "https://framerusercontent.com/images/5KtOGfj0x3Sr2OzytIxMdqlWljU.png",
                                              "https://framerusercontent.com/images/HwHz3dV0QUB5RK91VOoA6paBQw.png",
                                              "https://framerusercontent.com/images/Oz9wCAoEW1f225PMCh8zOUqg42Q.png",
                                              "https://framerusercontent.com/images/uV54JNWLhSp7ZfBPYFpUC0LU.png",
                                              "https://framerusercontent.com/images/cKiZFWKQwlHoANJNzu1uLsk0.png",
                                              "https://framerusercontent.com/images/F1iS5qxllUenL0fkFvkTQCKEmrM.png",
                                              "https://framerusercontent.com/images/cBOrD1co2CHIR6SLvZkCgefw8nY.png",
                                              "https://framerusercontent.com/images/SddsuQWxMmuYH0hIE4B2eMMsUc.png",
                                              "https://framerusercontent.com/images/ySfyWTfyU3QtcL85UMF6u6PvKLg.png",
                                              "https://framerusercontent.com/images/q8JGPMjqlry1loN3ceSmnNS8Vo.png",
                                              "https://framerusercontent.com/images/sqBy78ASzloEIPcsGGJMTqm3lk.png",
                                              "https://framerusercontent.com/images/TjJEFSZWxZ7Agx3nzu6cEseZpk.png",
                                              "https://framerusercontent.com/images/syboDT3pkJpwAsss1jLsBnl7j8.png",
                                              "https://framerusercontent.com/images/Cl2omwBck7GkMW8A43lDBMPU60.png",
                                              "https://framerusercontent.com/images/UW08OIANGoCzdL772JRWai51ja8.png",
                                              "https://framerusercontent.com/images/hN9OG30RxV3fTkIAbOnKc9Iniw0.png",
                                              "https://framerusercontent.com/images/O0GE9vySg9cvCJBIqghOhH0CsR8.png",
                                              "https://framerusercontent.com/images/XOxnTF5aFceVFEqeVjDGqCUWz0Q.png",
                                              "https://framerusercontent.com/images/szLEqPSXWn0WXntqz9v4lZCFAL8.png",
                                              "https://framerusercontent.com/images/ve2RY98zpNbhSXy0lJFGuvdnc.png",
                                            ],
                                          },
                                          vfXmh6fM_: {
                                            images: [
                                              "https://framerusercontent.com/images/jyprC9TUp4BH8esrx3YQuxf2sAU.png",
                                              "https://framerusercontent.com/images/UFrZEfF5gyOMXcnAjUaWAysjnw.png",
                                              "https://framerusercontent.com/images/b793Ocy7693paQjICvnwtTQpyKg.png",
                                              "https://framerusercontent.com/images/hDZb8xDqjH1g6f6zDrFcdy0tMA.png",
                                              "https://framerusercontent.com/images/OGs0TcBJsD6ZEduRM5arte0orA.png",
                                              "https://framerusercontent.com/images/HKAiAq51xXcjPsEngOzjpAn3lHQ.png",
                                              "https://framerusercontent.com/images/gRtg0bOOrJVQS1Nl5RvAUdVZeWI.png",
                                              "https://framerusercontent.com/images/uBJZ0tuD41bSvsbETFadkKKWmQ.png",
                                              "https://framerusercontent.com/images/TQRFJPbs64jefmOWXoFxhg2MGLc.png",
                                              "https://framerusercontent.com/images/mwthfgI3pAYfKGkURpBrpHZ9aA.png",
                                              "https://framerusercontent.com/images/XpEOpntmcwSOjhRuMMjdme2zGo.png",
                                              "https://framerusercontent.com/images/J4PAwzrIJDPMfU7tuPyzY1OK63M.png",
                                              "https://framerusercontent.com/images/Gaox8GtdwUABLlJuC75ogiL2y3Q.png",
                                              "https://framerusercontent.com/images/zxRD3f7jG518jWss4Tcw71WmYHM.png",
                                              "https://framerusercontent.com/images/r6tmDZdCAJ9V1LJLO1TTipPDOBk.png",
                                              "https://framerusercontent.com/images/yRAOwUefPs3AvMHyorUlKxYAvic.png",
                                              "https://framerusercontent.com/images/83mzlkOEZeUVTJDvDmBYYVvy9F8.png",
                                              "https://framerusercontent.com/images/wqhBGIdsJUauJBDqirxN6J8k8io.png",
                                              "https://framerusercontent.com/images/XKrms9Z5zY1Pjy1zFnTY0NE85og.png",
                                              "https://framerusercontent.com/images/foHXEAf4UWDuccnpC4923i01m4.png",
                                              "https://framerusercontent.com/images/JL4MqLMO1XKFTU2Jx5HHQdjeGY0.png",
                                              "https://framerusercontent.com/images/9ka8csxGdNVYxi9YRlHgXYwqhjk.png",
                                              "https://framerusercontent.com/images/DbLrAYqxU1doGwDaSh99h7c1Ek8.png",
                                              "https://framerusercontent.com/images/3JZB2GThvvVQorkZr1YrGwIQP4.png",
                                              "https://framerusercontent.com/images/Du48nIK1mFGBsLO49hyKy4N59s.png",
                                              "https://framerusercontent.com/images/pQwzk5XylAgG4QXz5wMWJnC3fc.png",
                                              "https://framerusercontent.com/images/grr2e91KQdbFiUkoKu9rMECXVU.png",
                                              "https://framerusercontent.com/images/d4syXeCL1CWOAImV28L1tuVq84k.png",
                                              "https://framerusercontent.com/images/k4QMuiDZUp5AdEbAHqIuzvZeG0.png",
                                              "https://framerusercontent.com/images/QJjIJgpg9HAGekMsjAGPuxJBE.png",
                                              "https://framerusercontent.com/images/uHw9OovCjF4Gn2yT1OYfkVhBENY.png",
                                              "https://framerusercontent.com/images/ZWOvZSYo4Bti8z8noW2QyfvqzkQ.png",
                                              "https://framerusercontent.com/images/TmTMQhlHv7ZA8syGcxiEBVCYBXA.png",
                                              "https://framerusercontent.com/images/LQ8qwGci6xzkD6lOyMZm7V6sElI.png",
                                              "https://framerusercontent.com/images/RRJBKkgvmvg6DhWIVGZGlDefZJc.png",
                                              "https://framerusercontent.com/images/LN9eZyVZNQlLxitbV72aSQE7u0.png",
                                              "https://framerusercontent.com/images/vX8DqYqFaMYChQsdBFJJKjpecqs.png",
                                              "https://framerusercontent.com/images/BgxrQ3NcJmVCN4W7Q2lasvn08.png",
                                              "https://framerusercontent.com/images/ykRIqlidhfx8zQCERhvHGavyOHY.png",
                                              "https://framerusercontent.com/images/VHYsMaKA412Mw5CaDuq7bSVkfLE.png",
                                              "https://framerusercontent.com/images/CJzNLKHVWT2Sf4PdHkbmIOJI.png",
                                              "https://framerusercontent.com/images/zZVLi8pmGsIg7CnVyfCfxSTqw.png",
                                              "https://framerusercontent.com/images/HlTwZSEA0YyxSDmop3CK7rFZyY.png",
                                              "https://framerusercontent.com/images/lMt5SRiNTxrgqVwCx0zqAiu2k8.png",
                                              "https://framerusercontent.com/images/wnzu3VNywvQVKGouk0YRIpwm2WM.png",
                                              "https://framerusercontent.com/images/KXdfCJ8TNgTKNGFZqc9jOfffaMw.png",
                                              "https://framerusercontent.com/images/lGZcRqn0TozBohRX60V2KhwNZGw.png",
                                              "https://framerusercontent.com/images/8eIzYO5hHqdE462EuAaWd4LBY.png",
                                              "https://framerusercontent.com/images/wqsqg0C9rA1jhxW9KhbVdFS26k.png",
                                              "https://framerusercontent.com/images/vHls0qFHlDhzCV0fGpSRRTpdVU.png",
                                              "https://framerusercontent.com/images/bSNyorgKxP74Bb7Espxut8Txb9w.png",
                                              "https://framerusercontent.com/images/L4rZlidQzuOs9snHMfP1rklK5EM.png",
                                              "https://framerusercontent.com/images/o6wk6ccdKBSrRdQdMVVPoUjpI.png",
                                              "https://framerusercontent.com/images/fNGi8V7qnvAbhrc0YNjWr0nTvs.png",
                                              "https://framerusercontent.com/images/Dcwny9AJbwTRPgiosHbs9JUbM8.png",
                                              "https://framerusercontent.com/images/IyuhzyXiD1wTbv7Q9kOLSy6FdR0.png",
                                              "https://framerusercontent.com/images/udbb1JIQuGBRYJkEKN9GpPDfQ.png",
                                              "https://framerusercontent.com/images/0j2tEOaFDPYR22gzhhtE5rqVqXM.png",
                                              "https://framerusercontent.com/images/fgCJXH3vdxHvpPn447tFXicoss.png",
                                              "https://framerusercontent.com/images/VBJAn2fxARbygo71dZVj2oOHdM.png",
                                              "https://framerusercontent.com/images/jdQACsUbCjSuKgUlsoHd7IUaz8.png",
                                              "https://framerusercontent.com/images/0YAZz9HqKP9q1G80zaUvfbS19Y.png",
                                              "https://framerusercontent.com/images/7WXXdeYKqh2hycfLNGd1JOTZ8Xg.png",
                                              "https://framerusercontent.com/images/irrMAqe3oFcB6ZqE5mTwWpfdw.png",
                                              "https://framerusercontent.com/images/mLDUlR1kjtDP0wVNAMJvHDZk90.png",
                                              "https://framerusercontent.com/images/uruceRzO1oYV69H9xa9CSxUg4.png",
                                              "https://framerusercontent.com/images/uPqASVfFx6mGA9vhStnVXzilM.png",
                                              "https://framerusercontent.com/images/KYp8npD7PJx5OdCDFD72AJQ0rwY.png",
                                              "https://framerusercontent.com/images/fpeMzuqkuAKdCGdS8XfwzGFs0.png",
                                              "https://framerusercontent.com/images/iRaot3Gm7QFCDpVWbzwKSjbB6CQ.png",
                                              "https://framerusercontent.com/images/K7eUWUy9kb0YOYlGTFCuFZ56djc.png",
                                              "https://framerusercontent.com/images/MEi7JEDHhmssSJ11qoFF3Bw5jE.png",
                                              "https://framerusercontent.com/images/RFF0m1HVE9ZuTHVby4s4CrNTRoU.png",
                                              "https://framerusercontent.com/images/Mmj3gpALrCjg9NSpaBBanl7M.png",
                                              "https://framerusercontent.com/images/N8p8MUfrJZVMrgePgdtdZqZ1xU.png",
                                              "https://framerusercontent.com/images/EjFj09QBFKQrFe2te5obD2xnJWE.png",
                                              "https://framerusercontent.com/images/f3PtzKNi9ofRsRn3UVD7knRIW4.png",
                                              "https://framerusercontent.com/images/487mKUf8uncgWcyvb64CgiNtAs.png",
                                              "https://framerusercontent.com/images/yR8FBKTLgPIkdF1RLQNIugQEHGM.png",
                                              "https://framerusercontent.com/images/pF0YVG1dBfb8t4g9mxGgLctJO1g.png",
                                              "https://framerusercontent.com/images/kVPpGet5NwsFEz2haZpUyEk.png",
                                              "https://framerusercontent.com/images/PpNwgseWF1Cj3ZIWMi67vY20E.png",
                                              "https://framerusercontent.com/images/ZBsffGIiIpOakTHzdQ19MmkKfOM.png",
                                              "https://framerusercontent.com/images/K8TCOknFakFOTnnpP3bFeSxOyCw.png",
                                              "https://framerusercontent.com/images/Z2HGJhNz3OzAHuBh1Cq6gT2RdkA.png",
                                              "https://framerusercontent.com/images/ZYlAMJDiSppUsAJq2XXuIGYP0Q.png",
                                              "https://framerusercontent.com/images/Hv95l60vau6WbXHmoMwYs6ADTQs.png",
                                              "https://framerusercontent.com/images/V0oGD8oCVHHeFMXrvoAkAr7A40g.png",
                                              "https://framerusercontent.com/images/LvalAtg5tjRO13wCTXV6XEguw.png",
                                              "https://framerusercontent.com/images/ntSiYrJxw3rU4y3CbkR1RJlUmAg.png",
                                              "https://framerusercontent.com/images/FXGKGcdQaV42L1vVce5tKuwNGAA.png",
                                              "https://framerusercontent.com/images/Z9uUcEVXnkTYihZVUVfizitjM.png",
                                              "https://framerusercontent.com/images/VMmimX9f5q7UcRtw92q0H8LI.png",
                                              "https://framerusercontent.com/images/Au1hiE5x52nFbuG1deAsFvG3c.png",
                                              "https://framerusercontent.com/images/Dp0Gb0eW0HpdLAckbDhtaO9SNY.png",
                                              "https://framerusercontent.com/images/KcbPZoeXJRNW9aB0bqFhT1nSTo.png",
                                              "https://framerusercontent.com/images/BrfKUcUX5YGT4ewM5K2yajKHpeQ.png",
                                              "https://framerusercontent.com/images/2pchB6DKb4fCpylfkKeDylH4U.png",
                                              "https://framerusercontent.com/images/ecBXeaRx5thQtzKmMPXv9j9Bups.png",
                                              "https://framerusercontent.com/images/NiMA9CzwdMVzQqTCOQYnylSqs.png",
                                              "https://framerusercontent.com/images/a562Y5fdIqnBoB2ZVAzt9fKr8.png",
                                              "https://framerusercontent.com/images/5v77hkuL3d8NhVXqm06xuEsOWJk.png",
                                              "https://framerusercontent.com/images/Xnt2IhvakG1almHA9py7wuhJqo.png",
                                              "https://framerusercontent.com/images/AAvLaaFmk1HYeSWx5WtKpGYeU.png",
                                              "https://framerusercontent.com/images/6tH5Kfc3JLXVN5D0uBzri2EFGE.png",
                                              "https://framerusercontent.com/images/pA3WSY6dHgKDk3QIP15vztpbbqU.png",
                                              "https://framerusercontent.com/images/nnZbocKumtKpYDa2d8D9itfTpEc.png",
                                              "https://framerusercontent.com/images/VzSBQ1XtP00eAzYoyDWqju5pw3Y.png",
                                              "https://framerusercontent.com/images/BKyQ4DjF9QBGc0cjzqTftPCSss.png",
                                              "https://framerusercontent.com/images/tztXm8TmWG6TVaqWzwL5pUeEs.png",
                                              "https://framerusercontent.com/images/PMRNvyChCPcYDjfdBWdnbpLWqtE.png",
                                              "https://framerusercontent.com/images/6f1FTDYSt1xorgnT4k8NXNY9E.png",
                                              "https://framerusercontent.com/images/A2RHVLLL96EPmmqwyVD6u1rpgCA.png",
                                              "https://framerusercontent.com/images/G1IItNmuCN3LvRu7oKCSSDj1Ac.png",
                                              "https://framerusercontent.com/images/VUOMPalHRX2R4cSelHq2yl9ChQE.png",
                                              "https://framerusercontent.com/images/0Z9fgtPPWIuzstuFx0YAMuCjA.png",
                                              "https://framerusercontent.com/images/xgY4SQbb5880emCQpRoPQifFVVI.png",
                                              "https://framerusercontent.com/images/vaZHjrx7XBsaqfjcl0xwxxjzu8s.png",
                                              "https://framerusercontent.com/images/h94YmoyE1eh43YBz6urU2d32kow.png",
                                              "https://framerusercontent.com/images/hz42RnVpPEjuERusuQsIGQmabE.png",
                                            ],
                                          },
                                        },
                                        children: e(We, {
                                          frameRate: 30,
                                          height: "100%",
                                          id: "go635cKmS",
                                          imageFit: "contain",
                                          images: [
                                            "https://framerusercontent.com/images/WTJbzdqVBOTmAjFoAhxZAQQPd1A.png",
                                            "https://framerusercontent.com/images/94IOakXRtOJMxRcUpHetzoxcobc.png",
                                            "https://framerusercontent.com/images/0A1MjILvmkJf4Ov7xi4tqwnaag.png",
                                            "https://framerusercontent.com/images/76Ks9MY0VTtcZTfgCfPh5weVVQM.png",
                                            "https://framerusercontent.com/images/prXyTkGq0Zob0ul7f704qowW28.png",
                                            "https://framerusercontent.com/images/T6OR5kVMvVnjxyf87fbPiIUTo.png",
                                            "https://framerusercontent.com/images/rwTXPZiVPO3Jo3qiqkFlkwpmDCg.png",
                                            "https://framerusercontent.com/images/FnaMABqD85aAy5WID0mlZe2OmFk.png",
                                            "https://framerusercontent.com/images/qmBQPV1GSEBC8R9DPs2XMjasyM.png",
                                            "https://framerusercontent.com/images/2mwOBMy9AthKSTWjYBnUXpopg.png",
                                            "https://framerusercontent.com/images/1LKGeHrW2ruTLSZpdYQGjcb124.png",
                                            "https://framerusercontent.com/images/9Lf40fb51IbuaVqzkPXKJeie01k.png",
                                            "https://framerusercontent.com/images/UQ4wllJqPQPH5KmbSlxsRfqb5OY.png",
                                            "https://framerusercontent.com/images/JHXOZrow9ULuXHdvTXHstIhUx8.png",
                                            "https://framerusercontent.com/images/oWTAmC2RZ0iBK0Z9VhfX8u6nfgU.png",
                                            "https://framerusercontent.com/images/lup9i6GDlJ30uHNTc5pHYjk10Q.png",
                                            "https://framerusercontent.com/images/PBlCLszisS0Z0Wxn9JqG6ypM.png",
                                            "https://framerusercontent.com/images/Bsvjjd5b93VIt0Z4NAQCrWc5Ms.png",
                                            "https://framerusercontent.com/images/wKcQ9xtlyJdxQpRpTC7er6862iY.png",
                                            "https://framerusercontent.com/images/qDqjmZbnVXFDaP9jTJBpj775ZdA.png",
                                            "https://framerusercontent.com/images/Ge9H3x7dyJMgQa60GXPUOoA1sm8.png",
                                            "https://framerusercontent.com/images/WDveIaLJjrQCWDSzJi6EHA67Mc.png",
                                            "https://framerusercontent.com/images/v1zrS3lIZhOO8Xiq2e6OCq9NiYI.png",
                                            "https://framerusercontent.com/images/sbFdyTqn61uzoMzPziPj5m0Oi3Y.png",
                                            "https://framerusercontent.com/images/hjGtVswxmAyAVFNpwofkfJlbM.png",
                                            "https://framerusercontent.com/images/foiEpfutuH1LsNFnaPOmQJE8c.png",
                                            "https://framerusercontent.com/images/XRWi2KVDbrB1W2wUu0Gblqx8rw.png",
                                            "https://framerusercontent.com/images/6l0ZLnvbDsb9ovrQpSqGeyJpNe0.png",
                                            "https://framerusercontent.com/images/h7xoftmQiciAqBMZ78kk82lQ.png",
                                            "https://framerusercontent.com/images/PmcdoKD8exASrsltYl2Vx8K7qs.png",
                                            "https://framerusercontent.com/images/SLtKk9AfqhY1XMV6cx6fFQSYeSA.png",
                                            "https://framerusercontent.com/images/oluBlcwlTFHdizczlVT9eAK1JA.png",
                                            "https://framerusercontent.com/images/XovZwu3itv3qIvfYr188xgyBmtQ.png",
                                            "https://framerusercontent.com/images/MimtwQnGbd1oPRDn3dpqrzeAMR8.png",
                                            "https://framerusercontent.com/images/S8V54XTE5eTY9PuHiiRbUxHDDUE.png",
                                            "https://framerusercontent.com/images/Neay5iiqdVihwFNnW2UQ3lkI1Gg.png",
                                            "https://framerusercontent.com/images/jxGbmKQF9X7DzOX6rs3D3cSGJJQ.png",
                                            "https://framerusercontent.com/images/AdVyWNWijrP3fOARQjs6rJmw.png",
                                            "https://framerusercontent.com/images/6Tn9xzW0CG5k18s5sxk3z4IC7kw.png",
                                            "https://framerusercontent.com/images/xTcP5nmXP5wu5s57tbuyPCmXS8.png",
                                            "https://framerusercontent.com/images/VVVrLvh0aoYzCK0uWfWLfQ89k.png",
                                            "https://framerusercontent.com/images/mdQfhkmmExnNOkQjGElqeuhaMQ.png",
                                            "https://framerusercontent.com/images/XR511kDtR1Q10WZhxUvR4K7C8E.png",
                                            "https://framerusercontent.com/images/XR511kDtR1Q10WZhxUvR4K7C8E.png",
                                            "https://framerusercontent.com/images/0nQtURiW3gZJEKcIQ8wvlPV7Y.png",
                                            "https://framerusercontent.com/images/3bts6Ksq5BUzeY4pjRnlBXYeLM.png",
                                            "https://framerusercontent.com/images/phaNNKY5VCz6gOD96XsNvaORJ0.png",
                                            "https://framerusercontent.com/images/q7aqheNST9UGJw9j1RnjfX7us.png",
                                            "https://framerusercontent.com/images/bTFfhzQgjj0RJqlRsKHtnJcbhE.png",
                                            "https://framerusercontent.com/images/DuWbborqaPr8svCeczykusIrB9E.png",
                                            "https://framerusercontent.com/images/N1x8Yuz2kYWYhcFa2wBrlQWrFeg.png",
                                            "https://framerusercontent.com/images/RHfaJowjOkQQOgw3Prq6qbzCAbg.png",
                                            "https://framerusercontent.com/images/cX4aoGB9XdNqoFoX3h0v1Agbmk.png",
                                            "https://framerusercontent.com/images/o175dvcR2hGF6vumo1NBeJFnBo.png",
                                            "https://framerusercontent.com/images/j9qJNxKlEpfKT3AHYWortXnzmJA.png",
                                            "https://framerusercontent.com/images/pCqcEvrVGMZCcPS8cyM6zts.png",
                                            "https://framerusercontent.com/images/7vvIcphj3WXUh0JNzMycZVMnms.png",
                                            "https://framerusercontent.com/images/fGdi86cnITTxKQMeNOvZFK67PQ.png",
                                            "https://framerusercontent.com/images/FEnXRdEUYLa3sH7CRiRGsTJPeCA.png",
                                            "https://framerusercontent.com/images/PFG6BVn3ItcnVFqPv7Fx2RJsAY.png",
                                            "https://framerusercontent.com/images/og3WB1ertVaAVSS5XKvcsxCLAk.png",
                                            "https://framerusercontent.com/images/og3WB1ertVaAVSS5XKvcsxCLAk.png",
                                            "https://framerusercontent.com/images/h8Ox88PiX1kIhZ6o1oQ9lUy3Jw.png",
                                            "https://framerusercontent.com/images/kvqWlXxcEwWaRfjMfMPpReQLhJI.png",
                                            "https://framerusercontent.com/images/2VX3tmqthtdRJjU5Mt0o6MjTok.png",
                                            "https://framerusercontent.com/images/J5eEWmBELRNSqsJIySFdXaPLRQA.png",
                                            "https://framerusercontent.com/images/MmSogoLNZXnHMsUFydmByuhof9U.png",
                                            "https://framerusercontent.com/images/W9VoxfrfFkZixYglsTOeeQqunAE.png",
                                            "https://framerusercontent.com/images/fx16xM0Ifkytlvuz6tGxXw5Skzs.png",
                                            "https://framerusercontent.com/images/EehWYZ7f2e5F5zmCe4d6ZM9XoQ.png",
                                            "https://framerusercontent.com/images/kk0eOHIhuEJdBwusAnprf4QlKpE.png",
                                            "https://framerusercontent.com/images/BzugnX83VhoAznSTbDevE4dekFc.png",
                                            "https://framerusercontent.com/images/WbUJYlL3ywZrjCxyBC3yNH95zYg.png",
                                            "https://framerusercontent.com/images/MfnawNHKauFxGP9Zn1yuOS2J38c.png",
                                            "https://framerusercontent.com/images/kNTkebKoy1vW1a3Qhp6SL33LMCU.png",
                                            "https://framerusercontent.com/images/acwesC0Z2GJEiPCUR5e039lG3Og.png",
                                            "https://framerusercontent.com/images/38avqPFya1N0Ay9SYRzB1HByco.png",
                                            "https://framerusercontent.com/images/SgZYlTcj4b4rumT6MgW5geDolY.png",
                                            "https://framerusercontent.com/images/mOtkyvm6bjZqHQO3Or5rofaoL8.png",
                                            "https://framerusercontent.com/images/Qyu6QLKo8TVmnrNgkql7YyLbxI.png",
                                            "https://framerusercontent.com/images/wq1SvXkh59IMsccVDkVtdm9KPCM.png",
                                            "https://framerusercontent.com/images/FQ0azCl58fCfDYLMbllHgEX9A.png",
                                            "https://framerusercontent.com/images/dqhWpofCBWu6n93pk6PMHBs1IQI.png",
                                            "https://framerusercontent.com/images/OdorjrkKOcwuF69VVrX9AAVWgZw.png",
                                            "https://framerusercontent.com/images/fuRXwsTl9UY6JnCkCdZPTxQBzE.png",
                                            "https://framerusercontent.com/images/OnzPdVDkWEf88p76ufxqYtfbChw.png",
                                            "https://framerusercontent.com/images/4nhcMk64IaH3ZctKQK0Cy2ktTrk.png",
                                            "https://framerusercontent.com/images/8F3HpjcPD5BFmPqunjAhAuKSBuI.png",
                                            "https://framerusercontent.com/images/hXX8IrtAkygG6xhbjt49x34o5kk.png",
                                            "https://framerusercontent.com/images/LjeuqNgVsEbkUrBSGEK1VYtlWS8.png",
                                            "https://framerusercontent.com/images/74WR7HjahfYzQx8ytE6CwDCR1s.png",
                                            "https://framerusercontent.com/images/7XT8RMUZ88aqaPYJnIPo9D8CY.png",
                                            "https://framerusercontent.com/images/VirigxQ1BbEGB58oEZYgiVIzzZM.png",
                                            "https://framerusercontent.com/images/sr9LbFYYMsIfrSSW7eeWLsvIa18.png",
                                            "https://framerusercontent.com/images/yRUBRFqi4phQtjaawjdlgpuLbsA.png",
                                            "https://framerusercontent.com/images/3IEzBiFyLctiBzbngDsqrcwGsw.png",
                                            "https://framerusercontent.com/images/z6MZIjurvZeqwztVhb0hEH4GVI.png",
                                            "https://framerusercontent.com/images/6wjlZb6fn7lvAhcqJJxQOptycXs.png",
                                            "https://framerusercontent.com/images/F5RZRUbGbIBYcme5aOzzDiXak.png",
                                            "https://framerusercontent.com/images/o4J2COcc3uxRKJuIy8PH69kOs.png",
                                            "https://framerusercontent.com/images/RnCV2x02ZYwDCgGxPrJug3xJPc.png",
                                            "https://framerusercontent.com/images/rNiXZQaW4sOLmxkXb5fxgzRqGI.png",
                                            "https://framerusercontent.com/images/qy1ITCSxQll6b3CuJFeU8M75TU.png",
                                            "https://framerusercontent.com/images/uUTKUJLBFeW1G4yoLzw5dqiedZg.png",
                                            "https://framerusercontent.com/images/JyF0bwh1aEToSDWU0eCftW04Jw.png",
                                            "https://framerusercontent.com/images/IfDoJdmD8ipmAWFebKgfGrTi2qc.png",
                                            "https://framerusercontent.com/images/pxI8ckTUbeiqZnWJKf5ZdIcIL14.png",
                                            "https://framerusercontent.com/images/JqsO2RUUn5Mjp4BtjbtsZKzBVa0.png",
                                            "https://framerusercontent.com/images/pbr9ys7g9zUja8pXiQvTQqmHe8.png",
                                            "https://framerusercontent.com/images/qhIPsqfKgjdboDutFeyE39bWag.png",
                                            "https://framerusercontent.com/images/2H7GyX5dVhnhrqrJSuunVYPlU.png",
                                            "https://framerusercontent.com/images/x3xoghoZBwmtWTt0w1gTQo2UdBo.png",
                                            "https://framerusercontent.com/images/Y8UiQHz8wUjPn87MszqdVaxYVqQ.png",
                                            "https://framerusercontent.com/images/qz4sdY3GcOCBvRiKsOwp3iUt8e0.png",
                                            "https://framerusercontent.com/images/wQTY5AIYjCmlxYQlYXQFi1l6Bk.png",
                                            "https://framerusercontent.com/images/PqY8LBTlAJLDBoDqHlyomoSazI8.png",
                                            "https://framerusercontent.com/images/35pYymw1lmLrdD2Qn1MCNnelLW8.png",
                                            "https://framerusercontent.com/images/TVkg0ohv196q8UDkGcZ6F8y1dU.png",
                                            "https://framerusercontent.com/images/DmzIQqrwnT2fRK2StYXleIFpcxQ.png",
                                            "https://framerusercontent.com/images/DcHZCH9yQ199nbDOZPS4ErwEKY.png",
                                            "https://framerusercontent.com/images/qc2WZIjN5BRiQctT7gGuby7lo.png",
                                            "https://framerusercontent.com/images/Z89Ak8TS5BfPUr475RdL57QpQ.png",
                                            "https://framerusercontent.com/images/kCHtxrcWfONAwPIG5ZX0bBq5E.png",
                                            "https://framerusercontent.com/images/AyRSShXohDud9luQFESaOUcqVOc.png",
                                            "https://framerusercontent.com/images/h1mw2CDXZemDVWF0WaVq8k4Ac.png",
                                            "https://framerusercontent.com/images/qGPrDXZeBElZaJB3kA46gPaZgE.png",
                                            "https://framerusercontent.com/images/fx1KIhtevOru2N6GFezEYkoWueU.png",
                                            "https://framerusercontent.com/images/9Nnc7gqAVYMw7xU46if4ozuWn7g.png",
                                            "https://framerusercontent.com/images/5ki3A0u9K1jD5UeTmofffVUmI.png",
                                            "https://framerusercontent.com/images/4L6USFD4rb97yzkqFekvhVcoyCY.png",
                                            "https://framerusercontent.com/images/HlOzZZSt18IiKcZrBAV8Jz2uI.png",
                                            "https://framerusercontent.com/images/ZYYNz0ebIZ4tKkT0O6fIW9VcnwU.png",
                                            "https://framerusercontent.com/images/TaEqJY3aKcYzWm8Q2oN5FRCI24E.png",
                                            "https://framerusercontent.com/images/hQT6LVoxjVXIsAIrzjzrqv5b4.png",
                                            "https://framerusercontent.com/images/EgeaME7uHf2VW0ABg9mlxMbwGCY.png",
                                            "https://framerusercontent.com/images/Asl1kt3OUbkZXPtX8YE9ON3So.png",
                                            "https://framerusercontent.com/images/N1FTcVlyoPov7P4V4Ez2tugprs.png",
                                            "https://framerusercontent.com/images/JXOj7mpMIXHMOLcYJtwz3qhLGmU.png",
                                            "https://framerusercontent.com/images/YLCD0MKjGkhYKyiBpTWU8IBg43g.png",
                                            "https://framerusercontent.com/images/ZX20QTjcxCDI2cvJ9UdZ99sy80.png",
                                            "https://framerusercontent.com/images/zrhnrZornM8Rj7hWoKeGgeZA4.png",
                                            "https://framerusercontent.com/images/l7wykWTSqh938iI2Gc4qcEtVvU.png",
                                            "https://framerusercontent.com/images/dBZb8eCreBMCpKrCsNB1nxPmUKo.png",
                                            "https://framerusercontent.com/images/tSFovzw2YhXFMbhDv7iiJ9l86s.png",
                                            "https://framerusercontent.com/images/17dklK8uAtMdhiFPvFe8FW95jpk.png",
                                            "https://framerusercontent.com/images/PWAf5WkEoVip7V6dIBDoGnuSv4.png",
                                            "https://framerusercontent.com/images/jfxolQXQT0cVlFOKSVEwL6E8ep4.png",
                                            "https://framerusercontent.com/images/yhnXCgyAedi8kUG2kpGtmNHmY.png",
                                            "https://framerusercontent.com/images/B5fXUSQW2HavqNx11EUa2JRJauo.png",
                                            "https://framerusercontent.com/images/dlQGSFmaYEZU7QA9lvagYoGiePQ.png",
                                            "https://framerusercontent.com/images/vjbuDWikSZUlnWgTJN7PJcLMDNg.png",
                                            "https://framerusercontent.com/images/Op6iWzh4Tmwd8nKoq6TPLPg27cQ.png",
                                            "https://framerusercontent.com/images/NxRapjFfPZbdaNT5SYX579rHLM.png",
                                            "https://framerusercontent.com/images/KbucFpu69HUrBu7P8GEjzjb3S4.png",
                                            "https://framerusercontent.com/images/OGZrEM9LCG7Bf58cRCwjwE29ZfE.png",
                                            "https://framerusercontent.com/images/hiU5EYfUzE50WtCFOhBRmssucYo.png",
                                            "https://framerusercontent.com/images/VMsVgwqwZTrQuCypoeQrqWRguU.png",
                                            "https://framerusercontent.com/images/IDWx1vcGFQ7HYBwt1EqvIDwwJgg.png",
                                            "https://framerusercontent.com/images/vwVUNbQ4HSOknV7MaRUtoZyQ.png",
                                            "https://framerusercontent.com/images/FETiJiEYJyJj300RQHGXaIQ3Y.png",
                                            "https://framerusercontent.com/images/FETiJiEYJyJj300RQHGXaIQ3Y.png",
                                          ],
                                          layoutId: "go635cKmS",
                                          mode: "image",
                                          posterEnabled: !1,
                                          scrollAreaHeight: 3340,
                                          sequenceStartOffset: 0,
                                          style: {
                                            height: "100%",
                                            width: "100%",
                                          },
                                          triggerPosition: "text-align-middle",
                                          width: "100%",
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                              oe() &&
                                n(be, {
                                  __framer__spring: {
                                    damping: 60,
                                    delay: 0,
                                    duration: 0.3,
                                    ease: [0.44, 0, 0.56, 1],
                                    mass: 1,
                                    stiffness: 500,
                                    type: "spring",
                                  },
                                  __framer__styleTransformEffectEnabled: !0,
                                  __framer__transformTargets: [
                                    {
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 75,
                                      },
                                    },
                                    {
                                      ref: xe,
                                      target: {
                                        opacity: 1,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 0,
                                      },
                                    },
                                    {
                                      ref: ye,
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: -75,
                                      },
                                    },
                                  ],
                                  __framer__transformTrigger: "onScrollTarget",
                                  __framer__transformViewportThreshold: 1,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: "framer-2kfezo hidden-1qy9b29",
                                  "data-framer-name": "card 1",
                                  children: [
                                    e("div", {
                                      className: "framer-fehaio",
                                      children: n("div", {
                                        className: "framer-itvper",
                                        "data-border": !0,
                                        children: [
                                          n("div", {
                                            className: "framer-4rc1xo",
                                            children: [
                                              e(b, {
                                                breakpoint: m,
                                                overrides: {
                                                  H3LOnuSm8: {
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-alignment":
                                                              "left",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "Perpetual & Spot ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-alignment":
                                                              "left",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children:
                                                            "OrderBooks",
                                                        }),
                                                      ],
                                                    }),
                                                    viewBox: void 0,
                                                  },
                                                },
                                                children: e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: n(a, {
                                                    children: [
                                                      e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "30.16072157987312px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-alignment":
                                                            "center",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children:
                                                          "Perpetual & Spot ",
                                                      }),
                                                      e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                          "--framer-font-family":
                                                            '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "30.16072157987312px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-alignment":
                                                            "center",
                                                          "--framer-text-color":
                                                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                        },
                                                        children: "OrderBooks",
                                                      }),
                                                    ],
                                                  }),
                                                  className: "framer-1r3fpww",
                                                  "data-framer-name": "Title",
                                                  fonts: [
                                                    "FS;Poppins-regular",
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                  ],
                                                  verticalAlignment: "top",
                                                  viewBox: "0 0 269 60",
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                              e("div", {
                                                className: "framer-cg41k7",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-1vz1toh-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "lVKP89Y07",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-594be719-f958-4fff-ab9d-e8e1b3c8ab59, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection:
                                                        "HighPriority",
                                                      id: "lVKP89Y07",
                                                      layoutId: "lVKP89Y07",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            ],
                                          }),
                                          e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              AC1AeZZFw: {
                                                viewBox:
                                                  "0 0 401.56055462861747 99",
                                              },
                                              GNZ1ceztv: {
                                                viewBox:
                                                  "0 0 401.56055462861747 99",
                                              },
                                              H3LOnuSm8: {
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Perpetual and spot order books are two standout applications developed on the Fantastic L3.",
                                                  }),
                                                }),
                                                viewBox: void 0,
                                              },
                                              qG46nI6kt: {
                                                viewBox:
                                                  "0 0 401.56055462861747 99",
                                              },
                                            },
                                            children: e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "21.97226856912721px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Perpetual and spot order exchanges are ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "21.97226856912721px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "the two flagship applications on ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "21.97226856912721px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Fantastic for L3 and other chains.",
                                                  }),
                                                ],
                                              }),
                                              className: "framer-pzxgyz",
                                              fonts: ["FR;InterDisplay"],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 402 98",
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-1p82umi hidden-1l0s0jc",
                                      }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-15w5y9d hidden-1l0s0jc",
                                        children: n("div", {
                                          className: "framer-gs36vl",
                                          children: [
                                            e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14.613719262244782px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "But they represent only small part of ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14.613719262244782px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "what platform offers.",
                                                  }),
                                                ],
                                              }),
                                              className: "framer-18dy9og",
                                              fonts: ["FR;InterDisplay"],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 244 44",
                                              withExternalLayout: !0,
                                            }),
                                            e(I, {
                                              height: 46,
                                              children: e(L, {
                                                className:
                                                  "framer-1e1l0w3-container",
                                                nodeId: "Geue0qCUH",
                                                scopeId: "CxI6P2w7V",
                                                children: e(pe, {
                                                  height: "100%",
                                                  id: "Geue0qCUH",
                                                  layoutId: "Geue0qCUH",
                                                  variant: "xs4skEaAn",
                                                  width: "100%",
                                                  yeUaVaHcq: "Learn More",
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                  ],
                                }),
                              oe() &&
                                n(be, {
                                  __framer__spring: {
                                    damping: 60,
                                    delay: 0,
                                    duration: 0.3,
                                    ease: [0.44, 0, 0.56, 1],
                                    mass: 1,
                                    stiffness: 500,
                                    type: "spring",
                                  },
                                  __framer__styleTransformEffectEnabled: !0,
                                  __framer__transformTargets: [
                                    {
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 75,
                                      },
                                    },
                                    {
                                      ref: Te,
                                      target: {
                                        opacity: 1,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 0,
                                      },
                                    },
                                    {
                                      ref: Ae,
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: -75,
                                      },
                                    },
                                  ],
                                  __framer__transformTrigger: "onScrollTarget",
                                  __framer__transformViewportThreshold: 1,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: "framer-ezmqhz hidden-1qy9b29",
                                  "data-framer-name": "card 2",
                                  children: [
                                    e("div", {
                                      className: "framer-1xwexj9",
                                      children: n("div", {
                                        className: "framer-x9ayjz",
                                        "data-border": !0,
                                        children: [
                                          n("div", {
                                            className: "framer-19jnzu2",
                                            children: [
                                              e(b, {
                                                breakpoint: m,
                                                overrides: {
                                                  H3LOnuSm8: {
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-alignment":
                                                              "left",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children:
                                                            "User Built ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-alignment":
                                                              "left",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children:
                                                            "Applications",
                                                        }),
                                                      ],
                                                    }),
                                                    viewBox: void 0,
                                                  },
                                                },
                                                children: e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: n(a, {
                                                    children: [
                                                      e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "24px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-alignment":
                                                            "center",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children: "User Built ",
                                                      }),
                                                      e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                          "--framer-font-family":
                                                            '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "24px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-alignment":
                                                            "center",
                                                          "--framer-text-color":
                                                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                        },
                                                        children:
                                                          "Applications",
                                                      }),
                                                    ],
                                                  }),
                                                  className: "framer-1df55jj",
                                                  "data-framer-name": "Title",
                                                  fonts: [
                                                    "FS;Poppins-regular",
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                  ],
                                                  verticalAlignment: "top",
                                                  viewBox: "0 0 126.52 48",
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                              e("div", {
                                                className: "framer-1tydgrq",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-15vsu08-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "Lc4NmGWd1",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-594be719-f958-4fff-ab9d-e8e1b3c8ab59, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection: "UserScan",
                                                      id: "Lc4NmGWd1",
                                                      layoutId: "Lc4NmGWd1",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            ],
                                          }),
                                          e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              H3LOnuSm8: {
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "User-built applications work seamlessly with Exchange APIs and widgets, allowing users to access apps, launch tokens, and trade.",
                                                  }),
                                                }),
                                                viewBox: void 0,
                                              },
                                            },
                                            children: e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.883389635131367px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "User-built applications work ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.883389635131367px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "seamlessly with Exchange APIs and ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.883389635131367px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "widgets, allowing users to access apps, ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.883389635131367px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "launch tokens, and trade.",
                                                  }),
                                                ],
                                              }),
                                              className: "framer-1hw3gs9",
                                              fonts: ["FR;InterDisplay"],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 214 71",
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-2qbipp hidden-1l0s0jc",
                                      }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-1vb7qve hidden-1l0s0jc",
                                        children: n("div", {
                                          className: "framer-j8s7oy",
                                          children: [
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                AC1AeZZFw: {
                                                  viewBox:
                                                    "0 0 338.563665303159 33",
                                                },
                                                GNZ1ceztv: {
                                                  viewBox:
                                                    "0 0 338.563665303159 33",
                                                },
                                                qG46nI6kt: {
                                                  viewBox:
                                                    "0 0 338.563665303159 33",
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "21.816734842050806px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Fantastic App is all in one platform",
                                                  }),
                                                }),
                                                className: "framer-xup4s7",
                                                fonts: ["FR;InterDisplay"],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 339 33",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                            e(I, {
                                              height: 46,
                                              children: e(L, {
                                                className:
                                                  "framer-1yvwire-container",
                                                nodeId: "JIO6sCXkm",
                                                scopeId: "CxI6P2w7V",
                                                children: e(pe, {
                                                  height: "100%",
                                                  id: "JIO6sCXkm",
                                                  layoutId: "JIO6sCXkm",
                                                  variant: "xs4skEaAn",
                                                  width: "100%",
                                                  yeUaVaHcq: "Learn More",
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                  ],
                                }),
                              oe() &&
                                n(be, {
                                  __framer__spring: {
                                    damping: 60,
                                    delay: 0,
                                    duration: 0.3,
                                    ease: [0.44, 0, 0.56, 1],
                                    mass: 1,
                                    stiffness: 500,
                                    type: "spring",
                                  },
                                  __framer__styleTransformEffectEnabled: !0,
                                  __framer__transformTargets: [
                                    {
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 75,
                                      },
                                    },
                                    {
                                      ref: Pe,
                                      target: {
                                        opacity: 1,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 0,
                                      },
                                    },
                                    {
                                      ref: Ne,
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: -75,
                                      },
                                    },
                                  ],
                                  __framer__transformTrigger: "onScrollTarget",
                                  __framer__transformViewportThreshold: 1,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: "framer-cjbdtu hidden-1qy9b29",
                                  "data-framer-name": "card 3",
                                  children: [
                                    e("div", {
                                      className: "framer-y7h7a7",
                                      children: n("div", {
                                        className: "framer-1729l83",
                                        "data-border": !0,
                                        children: [
                                          n("div", {
                                            className: "framer-1a8gwub",
                                            children: [
                                              e(b, {
                                                breakpoint: m,
                                                overrides: {
                                                  H3LOnuSm8: {
                                                    children: n(a, {
                                                      children: [
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-alignment":
                                                              "left",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "High ",
                                                        }),
                                                        e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-letter-spacing":
                                                              "0.02em",
                                                            "--framer-line-height":
                                                              "1em",
                                                            "--framer-text-alignment":
                                                              "left",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children:
                                                            "Performance",
                                                        }),
                                                      ],
                                                    }),
                                                    viewBox: void 0,
                                                  },
                                                },
                                                children: e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: n(a, {
                                                    children: [
                                                      e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "39px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-alignment":
                                                            "center",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children: "High ",
                                                      }),
                                                      e("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                          "--framer-font-family":
                                                            '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "39px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-alignment":
                                                            "center",
                                                          "--framer-text-color":
                                                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                        },
                                                        children: "Performance",
                                                      }),
                                                    ],
                                                  }),
                                                  className: "framer-nz6yzv",
                                                  "data-framer-name": "Title",
                                                  fonts: [
                                                    "FS;Poppins-regular",
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                  ],
                                                  verticalAlignment: "top",
                                                  viewBox: "0 0 208.22 78",
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                              e("div", {
                                                className: "framer-1bjbsp1",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-1lridl8-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "AtMCNIvpD",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-594be719-f958-4fff-ab9d-e8e1b3c8ab59, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection:
                                                        "ShieldUpload",
                                                      id: "AtMCNIvpD",
                                                      layoutId: "AtMCNIvpD",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            ],
                                          }),
                                          e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              H3LOnuSm8: {
                                                children: e(a, {
                                                  children: e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Secured by leading partners, Arbitrum Orbit ensures robust EVM compatibility while supporting high-speed execution with native languages like Rust.",
                                                  }),
                                                }),
                                                viewBox: void 0,
                                              },
                                            },
                                            children: e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.915397128582535px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Secured by leading partners, Arbitrum ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.915397128582535px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Orbit ensures robust EVM compatibility ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.915397128582535px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "while supporting high-speed execution ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "11.915397128582535px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "with native languages like Rust.",
                                                  }),
                                                ],
                                              }),
                                              className: "framer-15uucam",
                                              fonts: ["FR;InterDisplay"],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 214 72",
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-1ujekkd hidden-1l0s0jc",
                                        "data-framer-name": "Spacer",
                                      }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-18acg4b hidden-1l0s0jc",
                                        children: n("div", {
                                          className: "framer-ws7wpd",
                                          children: [
                                            e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14.27172607274018px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Fantastic L3 chooses the most battle-",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14.27172607274018px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "tested infrastructure to build high-",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14.27172607274018px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "performance rollups.",
                                                  }),
                                                ],
                                              }),
                                              className: "framer-13ostuj",
                                              fonts: ["FR;InterDisplay"],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 244 64",
                                              withExternalLayout: !0,
                                            }),
                                            e(I, {
                                              height: 46,
                                              children: e(L, {
                                                className:
                                                  "framer-16agxw5-container",
                                                nodeId: "D1BOyXfA_",
                                                scopeId: "CxI6P2w7V",
                                                children: e(pe, {
                                                  height: "100%",
                                                  id: "D1BOyXfA_",
                                                  layoutId: "D1BOyXfA_",
                                                  variant: "xs4skEaAn",
                                                  width: "100%",
                                                  yeUaVaHcq: "Go to Dashboard",
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                  ],
                                }),
                              oe() &&
                                n(be, {
                                  __framer__spring: {
                                    damping: 60,
                                    delay: 0,
                                    duration: 0.3,
                                    ease: [0.44, 0, 0.56, 1],
                                    mass: 1,
                                    stiffness: 500,
                                    type: "spring",
                                  },
                                  __framer__styleTransformEffectEnabled: !0,
                                  __framer__transformTargets: [
                                    {
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 75,
                                      },
                                    },
                                    {
                                      ref: je,
                                      target: {
                                        opacity: 1,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 0,
                                      },
                                    },
                                    {
                                      ref: Ve,
                                      target: {
                                        opacity: 0,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: -75,
                                      },
                                    },
                                  ],
                                  __framer__transformTrigger: "onScrollTarget",
                                  __framer__transformViewportThreshold: 1,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: "framer-1ogioif hidden-1qy9b29",
                                  "data-framer-name": "card 4",
                                  children: [
                                    e("div", {
                                      className: "framer-cj5f2o",
                                      children: n("div", {
                                        className: "framer-16fwn9a",
                                        "data-border": !0,
                                        children: [
                                          n("div", {
                                            className: "framer-f6gwbq",
                                            children: [
                                              e(b, {
                                                breakpoint: m,
                                                overrides: {
                                                  H3LOnuSm8: {
                                                    children: e(a, {
                                                      children: n("p", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "24px",
                                                          "--framer-letter-spacing":
                                                            "0.02em",
                                                          "--framer-line-height":
                                                            "1em",
                                                          "--framer-text-alignment":
                                                            "left",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children: [
                                                          "Unparallel ",
                                                          e("br", {}),
                                                          e("span", {
                                                            style: {
                                                              "--font-selector":
                                                                "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                              "--framer-font-family":
                                                                '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                              "--framer-text-color":
                                                                "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                            },
                                                            children:
                                                              "Throughput",
                                                          }),
                                                        ],
                                                      }),
                                                    }),
                                                    viewBox: void 0,
                                                  },
                                                },
                                                children: e(p, {
                                                  __fromCanvasComponent: !0,
                                                  children: e(a, {
                                                    children: n("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "RlM7UG9wcGlucy1yZWd1bGFy",
                                                        "--framer-font-family":
                                                          '"Poppins", "Poppins Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "24px",
                                                        "--framer-letter-spacing":
                                                          "0.02em",
                                                        "--framer-line-height":
                                                          "1em",
                                                        "--framer-text-alignment":
                                                          "center",
                                                        "--framer-text-color":
                                                          "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                      },
                                                      children: [
                                                        e("span", {
                                                          style: {
                                                            "--framer-font-size":
                                                              "39px",
                                                          },
                                                          children:
                                                            "Unparallel ",
                                                        }),
                                                        e("span", {
                                                          style: {
                                                            "--framer-font-size":
                                                              "39px",
                                                          },
                                                          children: e("br", {}),
                                                        }),
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                            "--framer-font-family":
                                                              '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "39px",
                                                            "--framer-text-color":
                                                              "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                          },
                                                          children:
                                                            "Throughput",
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                                  className: "framer-17gxm2y",
                                                  "data-framer-name": "Title",
                                                  fonts: [
                                                    "FS;Poppins-regular",
                                                    "CUSTOM;Teodor TRIAL Light Italic",
                                                  ],
                                                  verticalAlignment: "top",
                                                  viewBox: "0 0 216.22 78",
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                              e("div", {
                                                className: "framer-18qrakr",
                                                "data-border": !0,
                                                children: e(I, {
                                                  children: e(L, {
                                                    className:
                                                      "framer-46t9k-container",
                                                    isAuthoredByUser: !0,
                                                    isModuleExternal: !0,
                                                    nodeId: "NIX40V5_G",
                                                    scopeId: "CxI6P2w7V",
                                                    children: e(q, {
                                                      color:
                                                        "var(--token-594be719-f958-4fff-ab9d-e8e1b3c8ab59, rgb(195, 245, 60))",
                                                      height: "100%",
                                                      iconSearch: "Home",
                                                      iconSelection:
                                                        "LayoutLeft",
                                                      id: "NIX40V5_G",
                                                      layoutId: "NIX40V5_G",
                                                      mirrored: !1,
                                                      selectByList: !0,
                                                      style: {
                                                        height: "100%",
                                                        width: "100%",
                                                      },
                                                      width: "100%",
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            ],
                                          }),
                                          e(p, {
                                            __fromCanvasComponent: !0,
                                            children: n(a, {
                                              children: [
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "Starting with EigenDA, Fantastic rollup ",
                                                }),
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "stack does research and integrate the ",
                                                }),
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "fastest DA with top DA projects.",
                                                }),
                                              ],
                                            }),
                                            className: "framer-73mbhq",
                                            fonts: ["FR;InterDisplay"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 316.64 81",
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                    }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-4cjvaf hidden-1l0s0jc",
                                        "data-framer-name": "Spacer",
                                      }),
                                    C() &&
                                      e("div", {
                                        className:
                                          "framer-ehe3zq hidden-1l0s0jc",
                                        children: n("div", {
                                          className: "framer-14fw04n",
                                          children: [
                                            e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  n("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14.076111627504808px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children: [
                                                      "Providing the fastest ",
                                                      e("strong", {
                                                        children:
                                                          "data availability ",
                                                      }),
                                                    ],
                                                  }),
                                                  n("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "14.076111627504808px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children: [
                                                      e("strong", {
                                                        children: "layer",
                                                      }),
                                                      " in the field.",
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              className: "framer-zn682a",
                                              fonts: [
                                                "FR;InterDisplay",
                                                "FR;InterDisplay-Bold",
                                              ],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 244 42",
                                              withExternalLayout: !0,
                                            }),
                                            e(I, {
                                              height: 46,
                                              children: e(L, {
                                                className:
                                                  "framer-1qu76us-container",
                                                nodeId: "BQMXW6Fjl",
                                                scopeId: "CxI6P2w7V",
                                                children: e(pe, {
                                                  height: "100%",
                                                  id: "BQMXW6Fjl",
                                                  layoutId: "BQMXW6Fjl",
                                                  variant: "xs4skEaAn",
                                                  width: "100%",
                                                  yeUaVaHcq: "Learn More",
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                  ],
                                }),
                              n(be, {
                                __framer__spring: {
                                  damping: 60,
                                  delay: 0,
                                  duration: 0.3,
                                  ease: [0.44, 0, 0.56, 1],
                                  mass: 1,
                                  stiffness: 500,
                                  type: "spring",
                                },
                                __framer__styleTransformEffectEnabled: !0,
                                __framer__transformTargets: [
                                  {
                                    target: {
                                      opacity: 0,
                                      rotate: 0,
                                      rotateX: 0,
                                      rotateY: 0,
                                      scale: 1,
                                      skewX: 0,
                                      skewY: 0,
                                      x: 0,
                                      y: 75,
                                    },
                                  },
                                  {
                                    ref: K,
                                    target: {
                                      opacity: 1,
                                      rotate: 0,
                                      rotateX: 0,
                                      rotateY: 0,
                                      scale: 1,
                                      skewX: 0,
                                      skewY: 0,
                                      x: 0,
                                      y: 0,
                                    },
                                  },
                                ],
                                __framer__transformTrigger: "onScrollTarget",
                                __framer__transformViewportThreshold: 1,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                className: "framer-mvaxtv",
                                "data-framer-name": "card 5",
                                children: [
                                  e("div", {
                                    className: "framer-39ebki",
                                    children: n("div", {
                                      className: "framer-xjd7jq",
                                      "data-border": !0,
                                      children: [
                                        n("div", {
                                          className: "framer-1o8ble1",
                                          children: [
                                            e(b, {
                                              breakpoint: m,
                                              overrides: {
                                                H3LOnuSm8: {
                                                  children: e(a, {
                                                    children: n("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                        "--framer-font-family":
                                                          '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "21px",
                                                        "--framer-letter-spacing":
                                                          "0.02em",
                                                        "--framer-line-height":
                                                          "1em",
                                                        "--framer-text-alignment":
                                                          "left",
                                                        "--framer-text-color":
                                                          "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      },
                                                      children: [
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "Chain",
                                                        }),
                                                        e("span", {
                                                          style: {
                                                            "--framer-font-size":
                                                              "24px",
                                                          },
                                                          children: e("br", {}),
                                                        }),
                                                        e("span", {
                                                          style: {
                                                            "--framer-font-size":
                                                              "24px",
                                                          },
                                                          children:
                                                            "Infrastructure",
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                                vfXmh6fM_: {
                                                  children: e(a, {
                                                    children: n("p", {
                                                      style: {
                                                        "--font-selector":
                                                          "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                        "--framer-font-family":
                                                          '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                        "--framer-font-size":
                                                          "21px",
                                                        "--framer-letter-spacing":
                                                          "0.02em",
                                                        "--framer-line-height":
                                                          "1em",
                                                        "--framer-text-alignment":
                                                          "left",
                                                        "--framer-text-color":
                                                          "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                      },
                                                      children: [
                                                        e("span", {
                                                          style: {
                                                            "--font-selector":
                                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                                            "--framer-font-family":
                                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "24px",
                                                            "--framer-text-color":
                                                              "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                          },
                                                          children: "Chain",
                                                        }),
                                                        e("span", {
                                                          style: {
                                                            "--framer-font-size":
                                                              "24px",
                                                          },
                                                          children: e("br", {}),
                                                        }),
                                                        e("span", {
                                                          style: {
                                                            "--framer-font-size":
                                                              "24px",
                                                          },
                                                          children:
                                                            "Infrastructure",
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                                  viewBox: void 0,
                                                },
                                              },
                                              children: e(p, {
                                                __fromCanvasComponent: !0,
                                                children: e(a, {
                                                  children: n("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                      "--framer-font-family":
                                                        '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "21px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "1em",
                                                      "--framer-text-alignment":
                                                        "center",
                                                      "--framer-text-color":
                                                        "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                    },
                                                    children: [
                                                      e("span", {
                                                        style: {
                                                          "--font-selector":
                                                            "RlM7UG9wcGlucy1yZWd1bGFy",
                                                          "--framer-font-family":
                                                            '"Poppins", "Poppins Placeholder", sans-serif',
                                                          "--framer-font-size":
                                                            "39px",
                                                          "--framer-text-color":
                                                            "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                        },
                                                        children: "Chain",
                                                      }),
                                                      e("span", {
                                                        style: {
                                                          "--framer-font-size":
                                                            "39px",
                                                        },
                                                        children: e("br", {}),
                                                      }),
                                                      e("span", {
                                                        style: {
                                                          "--framer-font-size":
                                                            "39px",
                                                        },
                                                        children:
                                                          "Infrastructure",
                                                      }),
                                                    ],
                                                  }),
                                                }),
                                                className: "framer-16z0fkp",
                                                "data-framer-name": "Title",
                                                fonts: [
                                                  "CUSTOM;Teodor TRIAL Light Italic",
                                                  "FS;Poppins-regular",
                                                ],
                                                verticalAlignment: "top",
                                                viewBox: "0 0 225.22 78",
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                            e("div", {
                                              className: "framer-2qt7e0",
                                              "data-border": !0,
                                              children: e(I, {
                                                children: e(L, {
                                                  className:
                                                    "framer-59wmj3-container",
                                                  isAuthoredByUser: !0,
                                                  isModuleExternal: !0,
                                                  nodeId: "PaK2NdCa5",
                                                  scopeId: "CxI6P2w7V",
                                                  children: e(q, {
                                                    color:
                                                      "var(--token-594be719-f958-4fff-ab9d-e8e1b3c8ab59, rgb(195, 245, 60))",
                                                    height: "100%",
                                                    iconSearch: "Home",
                                                    iconSelection:
                                                      "ServerConnection",
                                                    id: "PaK2NdCa5",
                                                    layoutId: "PaK2NdCa5",
                                                    mirrored: !1,
                                                    selectByList: !0,
                                                    style: {
                                                      height: "100%",
                                                      width: "100%",
                                                    },
                                                    width: "100%",
                                                  }),
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                        e(b, {
                                          breakpoint: m,
                                          overrides: {
                                            AC1AeZZFw: {
                                              viewBox:
                                                "0 0 343.6396228611337 162",
                                            },
                                            GNZ1ceztv: {
                                              viewBox:
                                                "0 0 343.6396228611337 162",
                                            },
                                            H3LOnuSm8: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "14px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "While Bitcoin and Ethereum L2s and Alt L1s focuses on Security, Performance and Tokenization Research, Fantastic's modular rollup stack provides App layer on top of it focusing on speed and mass adoption.",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                            qG46nI6kt: {
                                              viewBox:
                                                "0 0 343.6396228611337 162",
                                            },
                                            vfXmh6fM_: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "While Bitcoin and Ethereum L2s and Alt L1s focuses on Security, Performance and Tokenization Research, Fantastic's modular rollup stack provides App layer on top of it focusing on speed and mass adoption.",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                          },
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: n(a, {
                                              children: [
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18.01885694331277px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "While Bitcoin and Ethereum L2s and Alt ",
                                                }),
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18.01885694331277px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "L1s focuses on Security, Performance and ",
                                                }),
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18.01885694331277px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "Tokenization Research, Fantastic's ",
                                                }),
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18.01885694331277px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "modular rollup stack provides App layer ",
                                                }),
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18.01885694331277px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children:
                                                    "on top of it focusing on speed and ",
                                                }),
                                                e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlI7SW50ZXJEaXNwbGF5",
                                                    "--framer-font-family":
                                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "18.01885694331277px",
                                                    "--framer-letter-spacing":
                                                      "0.02em",
                                                    "--framer-line-height":
                                                      "150%",
                                                    "--framer-text-alignment":
                                                      "left",
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children: "mass adoption.",
                                                }),
                                              ],
                                            }),
                                            className: "framer-19t6ke4",
                                            fonts: ["FR;InterDisplay"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 344 163",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  U() &&
                                    e("div", {
                                      className:
                                        "framer-1ysl0qr hidden-1qy9b29 hidden-1l0s0jc",
                                    }),
                                  U() &&
                                    e("div", {
                                      className:
                                        "framer-1dbnirv hidden-1qy9b29 hidden-1l0s0jc",
                                      children: n("div", {
                                        className: "framer-8iuw37",
                                        children: [
                                          e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              AC1AeZZFw: {
                                                viewBox:
                                                  "0 0 334.5567619737001 67",
                                              },
                                              GNZ1ceztv: {
                                                viewBox:
                                                  "0 0 334.5567619737001 67",
                                              },
                                              qG46nI6kt: {
                                                viewBox:
                                                  "0 0 334.5567619737001 67",
                                              },
                                            },
                                            children: e(p, {
                                              __fromCanvasComponent: !0,
                                              children: n(a, {
                                                children: [
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "22.161901314995777px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "Providing interoperable app layer ",
                                                  }),
                                                  e("p", {
                                                    style: {
                                                      "--font-selector":
                                                        "RlI7SW50ZXJEaXNwbGF5",
                                                      "--framer-font-family":
                                                        '"Inter Display", "Inter Display Placeholder", sans-serif',
                                                      "--framer-font-size":
                                                        "22.161901314995777px",
                                                      "--framer-letter-spacing":
                                                        "0.02em",
                                                      "--framer-line-height":
                                                        "150%",
                                                      "--framer-text-color":
                                                        "rgb(255, 255, 255)",
                                                    },
                                                    children:
                                                      "for Bitcoin and Ethereum.",
                                                  }),
                                                ],
                                              }),
                                              className: "framer-296afc",
                                              fonts: ["FR;InterDisplay"],
                                              verticalAlignment: "top",
                                              viewBox: "0 0 334 66",
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                          e(I, {
                                            height: 46,
                                            children: e(L, {
                                              className:
                                                "framer-mvogjl-container",
                                              nodeId: "FkOGQSd_8",
                                              scopeId: "CxI6P2w7V",
                                              children: e(pe, {
                                                height: "100%",
                                                id: "FkOGQSd_8",
                                                layoutId: "FkOGQSd_8",
                                                variant: "xs4skEaAn",
                                                width: "100%",
                                                y_FE1ngpF:
                                                  "https://dumpops.gitbook.io/fantastic",
                                                yeUaVaHcq: "Learn More",
                                              }),
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                ],
                              }),
                              U() &&
                                e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    qG46nI6kt: { style: { scale: 1.4 } },
                                  },
                                  children: e(be, {
                                    __framer__spring: {
                                      damping: 60,
                                      delay: 0,
                                      duration: 0.3,
                                      ease: [0.44, 0, 0.56, 1],
                                      mass: 1,
                                      stiffness: 500,
                                      type: "spring",
                                    },
                                    __framer__styleTransformEffectEnabled: !0,
                                    __framer__transformTargets: [
                                      {
                                        target: {
                                          opacity: 0,
                                          rotate: 0,
                                          rotateX: 0,
                                          rotateY: 0,
                                          scale: 0.9,
                                          skewX: 0,
                                          skewY: 0,
                                          x: 0,
                                          y: 75,
                                        },
                                      },
                                      {
                                        ref: K,
                                        target: {
                                          opacity: 1,
                                          rotate: 0,
                                          rotateX: 0,
                                          rotateY: 0,
                                          scale: 1,
                                          skewX: 0,
                                          skewY: 0,
                                          x: 0,
                                          y: 0,
                                        },
                                      },
                                    ],
                                    __framer__transformTrigger:
                                      "onScrollTarget",
                                    __framer__transformViewportThreshold: 1,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    className:
                                      "framer-d603hh hidden-1qy9b29 hidden-1l0s0jc",
                                    "data-framer-name": "Chain Connection",
                                    children: n("div", {
                                      className: "framer-1w7sqzs",
                                      "data-framer-name": "Content",
                                      children: [
                                        n("div", {
                                          className: "framer-1rp93rx",
                                          "data-framer-name": "Icon Stack",
                                          children: [
                                            n("div", {
                                              className: "framer-ln9r4y",
                                              children: [
                                                e(Xe, {
                                                  background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    pixelHeight: 2613,
                                                    pixelWidth: 2613,
                                                    sizes: "60px",
                                                    src: "https://framerusercontent.com/images/xnG6Ybet5n1ynuNjdE8TSaDyo.png",
                                                    srcSet:
                                                      "https://framerusercontent.com/images/xnG6Ybet5n1ynuNjdE8TSaDyo.png?scale-down-to=512 512w,https://framerusercontent.com/images/xnG6Ybet5n1ynuNjdE8TSaDyo.png 1024w,https://framerusercontent.com/images/xnG6Ybet5n1ynuNjdE8TSaDyo.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/xnG6Ybet5n1ynuNjdE8TSaDyo.png 2613w",
                                                  },
                                                  className: "framer-gyslt5",
                                                }),
                                                e(Xe, {
                                                  background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    pixelHeight: 2613,
                                                    pixelWidth: 2612,
                                                    sizes: "60px",
                                                    src: "https://framerusercontent.com/images/ETKSyuYFVhVCo6Mkl6b5w6Gow.png",
                                                    srcSet:
                                                      "https://framerusercontent.com/images/ETKSyuYFVhVCo6Mkl6b5w6Gow.png 1023w,https://framerusercontent.com/images/ETKSyuYFVhVCo6Mkl6b5w6Gow.png?scale-down-to=2048 2047w,https://framerusercontent.com/images/ETKSyuYFVhVCo6Mkl6b5w6Gow.png 2612w",
                                                  },
                                                  className: "framer-196e1lg",
                                                }),
                                              ],
                                            }),
                                            n("div", {
                                              className: "framer-1gy80jk",
                                              children: [
                                                e(Xe, {
                                                  background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    pixelHeight: 2612,
                                                    pixelWidth: 2612,
                                                    sizes: "60px",
                                                    src: "https://framerusercontent.com/images/WWG3pevAqu3kmGEC7cHtdQXFCeQ.png",
                                                    srcSet:
                                                      "https://framerusercontent.com/images/WWG3pevAqu3kmGEC7cHtdQXFCeQ.png?scale-down-to=512 512w,https://framerusercontent.com/images/WWG3pevAqu3kmGEC7cHtdQXFCeQ.png 1024w,https://framerusercontent.com/images/WWG3pevAqu3kmGEC7cHtdQXFCeQ.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/WWG3pevAqu3kmGEC7cHtdQXFCeQ.png 2612w",
                                                  },
                                                  className: "framer-6nkcry",
                                                }),
                                                e(Xe, {
                                                  background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    pixelHeight: 2612,
                                                    pixelWidth: 2612,
                                                    sizes: "60px",
                                                    src: "https://framerusercontent.com/images/dlCiUCyHaqOTCB20aAe7EtTERo.png",
                                                    srcSet:
                                                      "https://framerusercontent.com/images/dlCiUCyHaqOTCB20aAe7EtTERo.png?scale-down-to=512 512w,https://framerusercontent.com/images/dlCiUCyHaqOTCB20aAe7EtTERo.png 1024w,https://framerusercontent.com/images/dlCiUCyHaqOTCB20aAe7EtTERo.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/dlCiUCyHaqOTCB20aAe7EtTERo.png 2612w",
                                                  },
                                                  className: "framer-1e3x13l",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e("div", {
                                          className: "framer-zjlltz",
                                          "data-framer-name": "Wrapper",
                                          children: n("div", {
                                            className: "framer-5fbac1",
                                            "data-framer-name": "SVG Path",
                                            children: [
                                              e(I, {
                                                children: e(L, {
                                                  className:
                                                    "framer-1p58jvh-container",
                                                  isAuthoredByUser: !0,
                                                  isModuleExternal: !0,
                                                  nodeId: "LJPD1C4yO",
                                                  scopeId: "CxI6P2w7V",
                                                  children: e(Me, {
                                                    baseColor:
                                                      "rgb(44, 47, 48)",
                                                    direction: "reverse",
                                                    height: "100%",
                                                    id: "LJPD1C4yO",
                                                    layer: [],
                                                    layoutId: "LJPD1C4yO",
                                                    length: 30,
                                                    loopDelay: 0.3,
                                                    loopMode: "loop",
                                                    mode: "svg",
                                                    replay: !0,
                                                    shimmerColor:
                                                      "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                    style: {
                                                      height: "100%",
                                                      width: "100%",
                                                    },
                                                    svgFile:
                                                      "https://framerusercontent.com/assets/6NkkVQcDWJSAuhcggjC7jf46HU.svg",
                                                    svgType: "file",
                                                    transition: {
                                                      delay: 0,
                                                      duration: 2,
                                                      ease: [
                                                        0.95, 0.04, 0.44, 1,
                                                      ],
                                                      type: "tween",
                                                    },
                                                    trigger: "appear",
                                                    width: "100%",
                                                  }),
                                                }),
                                              }),
                                              e(I, {
                                                children: e(L, {
                                                  className:
                                                    "framer-td4d2z-container",
                                                  isAuthoredByUser: !0,
                                                  isModuleExternal: !0,
                                                  nodeId: "DfcOo49Ec",
                                                  scopeId: "CxI6P2w7V",
                                                  children: e(Me, {
                                                    baseColor:
                                                      "rgb(44, 47, 48)",
                                                    direction: "default",
                                                    height: "100%",
                                                    id: "DfcOo49Ec",
                                                    layer: [],
                                                    layoutId: "DfcOo49Ec",
                                                    length: 30,
                                                    loopDelay: 0.3,
                                                    loopMode: "loop",
                                                    mode: "svg",
                                                    replay: !0,
                                                    shimmerColor:
                                                      "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                    style: {
                                                      height: "100%",
                                                      width: "100%",
                                                    },
                                                    svgFile:
                                                      "https://framerusercontent.com/assets/Rq6dk3tZvSFdOdWVUHCqR9bbinw.svg",
                                                    svgType: "file",
                                                    transition: {
                                                      delay: 0,
                                                      duration: 2,
                                                      ease: [
                                                        0.95, 0.04, 0.44, 1,
                                                      ],
                                                      type: "tween",
                                                    },
                                                    trigger: "appear",
                                                    width: "100%",
                                                  }),
                                                }),
                                              }),
                                              e(I, {
                                                children: e(L, {
                                                  className:
                                                    "framer-1ah1svo-container",
                                                  isAuthoredByUser: !0,
                                                  isModuleExternal: !0,
                                                  nodeId: "rDHPJqgk6",
                                                  scopeId: "CxI6P2w7V",
                                                  children: e(Me, {
                                                    baseColor:
                                                      "rgb(44, 47, 48)",
                                                    direction: "default",
                                                    height: "100%",
                                                    id: "rDHPJqgk6",
                                                    layer: [],
                                                    layoutId: "rDHPJqgk6",
                                                    length: 30,
                                                    loopDelay: 0.3,
                                                    loopMode: "loop",
                                                    mode: "svg",
                                                    replay: !0,
                                                    shimmerColor:
                                                      "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                    style: {
                                                      height: "100%",
                                                      width: "100%",
                                                    },
                                                    svgFile:
                                                      "https://framerusercontent.com/assets/UAjP2h0lT2nZg3OKnZgPEnLtc.svg",
                                                    svgType: "file",
                                                    transition: {
                                                      delay: 0,
                                                      duration: 2,
                                                      ease: [
                                                        0.95, 0.04, 0.44, 1,
                                                      ],
                                                      type: "tween",
                                                    },
                                                    trigger: "appear",
                                                    width: "100%",
                                                  }),
                                                }),
                                              }),
                                              e(I, {
                                                children: e(L, {
                                                  className:
                                                    "framer-1aw1jqi-container",
                                                  isAuthoredByUser: !0,
                                                  isModuleExternal: !0,
                                                  nodeId: "gM9HhU6gs",
                                                  scopeId: "CxI6P2w7V",
                                                  children: e(Me, {
                                                    baseColor:
                                                      "rgb(44, 47, 48)",
                                                    direction: "default",
                                                    height: "100%",
                                                    id: "gM9HhU6gs",
                                                    layer: [],
                                                    layoutId: "gM9HhU6gs",
                                                    length: 30,
                                                    loopDelay: 0.3,
                                                    loopMode: "loop",
                                                    mode: "svg",
                                                    replay: !0,
                                                    shimmerColor:
                                                      "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                                    style: {
                                                      height: "100%",
                                                      width: "100%",
                                                    },
                                                    svgFile:
                                                      "https://framerusercontent.com/assets/cQtObXMqoOENBJFNHvGo8HO2w.svg",
                                                    svgType: "file",
                                                    transition: {
                                                      delay: 0,
                                                      duration: 2,
                                                      ease: [
                                                        0.95, 0.04, 0.44, 1,
                                                      ],
                                                      type: "tween",
                                                    },
                                                    trigger: "appear",
                                                    width: "100%",
                                                  }),
                                                }),
                                              }),
                                            ],
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                }),
                            ],
                          }),
                          e("div", {
                            className: "framer-1vxuvrl",
                            "data-framer-name": "Animation Trigger",
                            id: sr,
                            ref: ye,
                          }),
                          e("div", {
                            className: "framer-109pyf",
                            "data-framer-name": "Animation Trigger",
                            id: lr,
                            ref: Te,
                          }),
                          e("div", {
                            className: "framer-b3huob",
                            "data-framer-name": "Animation Trigger",
                            id: re,
                            ref: Ae,
                          }),
                          e("div", {
                            className: "framer-dip3ou",
                            "data-framer-name": "Animation Trigger",
                            id: $,
                            ref: Pe,
                          }),
                          e("div", {
                            className: "framer-qzp4bm",
                            "data-framer-name": "Animation Trigger",
                            id: se,
                            ref: Ne,
                          }),
                          e("div", {
                            className: "framer-1820u0r",
                            "data-framer-name": "Animation Trigger",
                            id: te,
                            ref: je,
                          }),
                          e("div", {
                            className: "framer-b2b7j4",
                            "data-framer-name": "Animation Trigger",
                            id: de,
                            ref: Ve,
                          }),
                          e("div", {
                            className: "framer-1ig2zr0",
                            "data-framer-name": "Animation Trigger",
                            id: le,
                            ref: K,
                          }),
                          e("div", {
                            className: "framer-1s8jgsv",
                            "data-framer-name": "Animation Trigger",
                          }),
                        ],
                      }),
                    }),
                    e("section", {
                      className: "framer-tqyowx",
                      "data-framer-name": "Statistics Section",
                      id: he,
                      ref: Re,
                      children: e("div", {
                        className: "framer-1jwjig9",
                        "data-framer-name": "Content",
                        children: e("div", {
                          className: "framer-kdgkcl",
                          "data-framer-name": "Statistic Bar",
                          children: n("div", {
                            className: "framer-172xb6g",
                            "data-border": !0,
                            "data-framer-name": "Stats",
                            children: [
                              e("div", {
                                className: "framer-1p62sho",
                                "data-framer-name": "Stat 1",
                                children: n("div", {
                                  className: "framer-mlrto8",
                                  "data-framer-name": "content",
                                  children: [
                                    e(I, {
                                      children: e(L, {
                                        className: "framer-q5xxbe-container",
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: "WBCzHqdLM",
                                        scopeId: "CxI6P2w7V",
                                        children: e(q, {
                                          color:
                                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                          height: "100%",
                                          iconSearch: "Home",
                                          iconSelection: "ClockOutline",
                                          id: "WBCzHqdLM",
                                          layoutId: "WBCzHqdLM",
                                          mirrored: !1,
                                          selectByList: !0,
                                          style: {
                                            height: "100%",
                                            width: "100%",
                                          },
                                          width: "100%",
                                        }),
                                      }),
                                    }),
                                    n("div", {
                                      className: "framer-8xdfty",
                                      "data-framer-name": "text",
                                      children: [
                                        e(b, {
                                          breakpoint: m,
                                          overrides: {
                                            H3LOnuSm8: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1tZWRpdW0=",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "20px",
                                                    "--framer-font-weight":
                                                      "500",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "1ms",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                            vfXmh6fM_: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1tZWRpdW0=",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "20px",
                                                    "--framer-font-weight":
                                                      "500",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "1ms",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                          },
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1tZWRpdW0=",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size": "34px",
                                                  "--framer-font-weight": "500",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: "1ms",
                                              }),
                                            }),
                                            className: "framer-2yi1ly",
                                            "data-framer-name": "title",
                                            fonts: ["FS;Poppins-medium"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 65 41",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        e(b, {
                                          breakpoint: m,
                                          overrides: {
                                            H3LOnuSm8: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "12px",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "Latency",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                            vfXmh6fM_: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "12px",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "Latency",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                          },
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1yZWd1bGFy",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size": "20px",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: "Latency",
                                              }),
                                            }),
                                            className: "framer-1xn0cm6",
                                            "data-framer-name": "subtitle",
                                            fonts: ["FS;Poppins-regular"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 78 24",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                              e("div", {
                                className: "framer-nkfpse",
                                "data-framer-name": "divider",
                              }),
                              e("div", {
                                className: "framer-1setn95",
                                "data-framer-name": "Stat 2",
                                children: n("div", {
                                  className: "framer-pzpclr",
                                  "data-framer-name": "content",
                                  children: [
                                    e(I, {
                                      children: e(L, {
                                        className: "framer-1k29pif-container",
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: "CD1c3QADK",
                                        scopeId: "CxI6P2w7V",
                                        children: e(q, {
                                          color:
                                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                          height: "100%",
                                          iconSearch: "Home",
                                          iconSelection: "Flare",
                                          id: "CD1c3QADK",
                                          layoutId: "CD1c3QADK",
                                          mirrored: !1,
                                          selectByList: !0,
                                          style: {
                                            height: "100%",
                                            width: "100%",
                                          },
                                          width: "100%",
                                        }),
                                      }),
                                    }),
                                    n("div", {
                                      className: "framer-1f1msei",
                                      "data-framer-name": "Text",
                                      children: [
                                        e(b, {
                                          breakpoint: m,
                                          overrides: {
                                            H3LOnuSm8: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1tZWRpdW0=",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "20px",
                                                    "--framer-font-weight":
                                                      "500",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: ">10G",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                            vfXmh6fM_: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1tZWRpdW0=",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "20px",
                                                    "--framer-font-weight":
                                                      "500",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: ">10G",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                          },
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1tZWRpdW0=",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size": "38px",
                                                  "--framer-font-weight": "500",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: ">10G",
                                              }),
                                            }),
                                            className: "framer-p6ords",
                                            "data-framer-name": "Title",
                                            fonts: ["FS;Poppins-medium"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 89 46",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        e(b, {
                                          breakpoint: m,
                                          overrides: {
                                            H3LOnuSm8: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "12px",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "Gas/Sec",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                            vfXmh6fM_: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "12px",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "Gas/Sec",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                          },
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1yZWd1bGFy",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size": "21px",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: "Gas/Sec",
                                              }),
                                            }),
                                            className: "framer-1pxtbqz",
                                            "data-framer-name": "Subtitle",
                                            fonts: ["FS;Poppins-regular"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 90 25",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                              e("div", {
                                className: "framer-ysgxq6",
                                "data-framer-name": "divider",
                              }),
                              e("div", {
                                className: "framer-s573cr",
                                "data-framer-name": "Stat 3",
                                children: n("div", {
                                  className: "framer-m30gkx",
                                  "data-framer-name": "Content",
                                  children: [
                                    e(I, {
                                      children: e(L, {
                                        className: "framer-1xh3vlj-container",
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: "DzSL_kwwI",
                                        scopeId: "CxI6P2w7V",
                                        children: e(q, {
                                          color:
                                            "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                          height: "100%",
                                          iconSearch: "Home",
                                          iconSelection: "Dollar",
                                          id: "DzSL_kwwI",
                                          layoutId: "DzSL_kwwI",
                                          mirrored: !1,
                                          selectByList: !0,
                                          style: {
                                            height: "100%",
                                            width: "100%",
                                          },
                                          width: "100%",
                                        }),
                                      }),
                                    }),
                                    n("div", {
                                      className: "framer-r25lrp",
                                      "data-framer-name": "Text",
                                      children: [
                                        e(b, {
                                          breakpoint: m,
                                          overrides: {
                                            H3LOnuSm8: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1tZWRpdW0=",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "20px",
                                                    "--framer-font-weight":
                                                      "500",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "<$0.01",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                            vfXmh6fM_: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1tZWRpdW0=",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "20px",
                                                    "--framer-font-weight":
                                                      "500",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "<$0.01",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                          },
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1tZWRpdW0=",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size": "39px",
                                                  "--framer-font-weight": "500",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: "<$0.01",
                                              }),
                                            }),
                                            className: "framer-gnrtcx",
                                            "data-framer-name": "Title",
                                            fonts: ["FS;Poppins-medium"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 122 47",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        e(b, {
                                          breakpoint: m,
                                          overrides: {
                                            H3LOnuSm8: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "12px",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "Fees",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                            vfXmh6fM_: {
                                              children: e(a, {
                                                children: e("p", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-font-size":
                                                      "12px",
                                                    "--framer-text-alignment":
                                                      "right",
                                                    "--framer-text-color":
                                                      "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                  },
                                                  children: "Fees",
                                                }),
                                              }),
                                              viewBox: void 0,
                                            },
                                          },
                                          children: e(p, {
                                            __fromCanvasComponent: !0,
                                            children: e(a, {
                                              children: e("p", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1yZWd1bGFy",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-font-size": "20px",
                                                  "--framer-text-color":
                                                    "var(--token-0d15562d-1ad1-4cee-a49b-01362169c3eb, rgb(255, 255, 255))",
                                                },
                                                children: "Fees",
                                              }),
                                            }),
                                            className: "framer-1kjfxmz",
                                            "data-framer-name": "Subtitle",
                                            fonts: ["FS;Poppins-regular"],
                                            verticalAlignment: "top",
                                            viewBox: "0 0 45 24",
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        }),
                      }),
                    }),
                    e("div", {
                      className: "framer-8412ul",
                      "data-framer-name": "Fees Structure Section",
                      children: e(b, {
                        breakpoint: m,
                        overrides: {
                          H3LOnuSm8: {
                            __framer__styleTransformEffectEnabled: void 0,
                          },
                        },
                        children: n(be, {
                          __framer__spring: {
                            bounce: 0.2,
                            damping: 60,
                            delay: 0,
                            duration: 0.4,
                            durationBasedSpring: !0,
                            ease: [0.44, 0, 0.56, 1],
                            mass: 1,
                            stiffness: 500,
                            type: "spring",
                          },
                          __framer__styleTransformEffectEnabled: !0,
                          __framer__transformTargets: [
                            {
                              target: {
                                opacity: 0,
                                rotate: 0,
                                rotateX: 0,
                                rotateY: 0,
                                scale: 0.9,
                                skewX: 0,
                                skewY: 0,
                                x: 0,
                                y: 72,
                              },
                            },
                            {
                              ref: Re,
                              target: {
                                opacity: 1,
                                rotate: 0,
                                rotateX: 0,
                                rotateY: 0,
                                scale: 1,
                                skewX: 0,
                                skewY: 0,
                                x: 0,
                                y: 0,
                              },
                            },
                          ],
                          __framer__transformTrigger: "onScrollTarget",
                          __framer__transformViewportThreshold: 0,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: "framer-1by9knj",
                          "data-framer-name": "Content",
                          children: [
                            n("div", {
                              className: "framer-tz4w8l",
                              "data-framer-name": "Title",
                              children: [
                                e(be, {
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: "framer-14w24zr",
                                  "data-border": !0,
                                  "data-framer-name": "Title Tag",
                                  children: e(b, {
                                    breakpoint: m,
                                    overrides: {
                                      AC1AeZZFw: {
                                        children: e(a, {
                                          children: e("p", {
                                            style: {
                                              "--font-selector":
                                                "RlI7SW50ZXJEaXNwbGF5LVNlbWlCb2xk",
                                              "--framer-font-family":
                                                '"Inter Display", "Inter Display Placeholder", sans-serif',
                                              "--framer-font-weight": "600",
                                              "--framer-letter-spacing":
                                                "-0.02em",
                                              "--framer-line-height": "1.6em",
                                              "--framer-text-color":
                                                "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                            },
                                            children: "Why Fantastic?",
                                          }),
                                        }),
                                      },
                                      H3LOnuSm8: {
                                        children: e(a, {
                                          children: e("p", {
                                            style: {
                                              "--font-selector":
                                                "RlI7SW50ZXJEaXNwbGF5LVNlbWlCb2xk",
                                              "--framer-font-family":
                                                '"Inter Display", "Inter Display Placeholder", sans-serif',
                                              "--framer-font-weight": "600",
                                              "--framer-letter-spacing":
                                                "-0.02em",
                                              "--framer-line-height": "1.6em",
                                              "--framer-text-color":
                                                "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                            },
                                            children: "Why Fantastic?",
                                          }),
                                        }),
                                      },
                                      vfXmh6fM_: {
                                        children: e(a, {
                                          children: e("p", {
                                            style: {
                                              "--font-selector":
                                                "RlI7SW50ZXJEaXNwbGF5LVNlbWlCb2xk",
                                              "--framer-font-family":
                                                '"Inter Display", "Inter Display Placeholder", sans-serif',
                                              "--framer-font-weight": "600",
                                              "--framer-letter-spacing":
                                                "-0.02em",
                                              "--framer-line-height": "1.6em",
                                              "--framer-text-color":
                                                "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                            },
                                            children: "Why Fantastic?",
                                          }),
                                        }),
                                      },
                                    },
                                    children: e(p, {
                                      __fromCanvasComponent: !0,
                                      children: e(a, {
                                        children: e("p", {
                                          style: {
                                            "--font-selector":
                                              "RlI7SW50ZXJEaXNwbGF5LVNlbWlCb2xk",
                                            "--framer-font-family":
                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                            "--framer-font-weight": "600",
                                            "--framer-letter-spacing":
                                              "-0.02em",
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: "Why Fantastic?",
                                        }),
                                      }),
                                      className: "framer-dnlm77",
                                      fonts: ["FR;InterDisplay-SemiBold"],
                                      verticalAlignment: "top",
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                                e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    H3LOnuSm8: {
                                      children: n(a, {
                                        children: [
                                          e("p", {
                                            style: {
                                              "--font-selector":
                                                "RlM7UG9wcGlucy1yZWd1bGFy",
                                              "--framer-font-family":
                                                '"Poppins", "Poppins Placeholder", sans-serif',
                                              "--framer-font-size": "32px",
                                              "--framer-letter-spacing":
                                                "-0.04em",
                                              "--framer-text-alignment":
                                                "center",
                                              "--framer-text-color":
                                                "rgb(255, 255, 255)",
                                            },
                                            children: "Learn About",
                                          }),
                                          n("p", {
                                            style: {
                                              "--font-selector":
                                                "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                              "--framer-font-family":
                                                '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                              "--framer-font-size": "32px",
                                              "--framer-letter-spacing":
                                                "-0.04em",
                                              "--framer-text-alignment":
                                                "center",
                                              "--framer-text-color":
                                                "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                            },
                                            children: [
                                              e("span", {
                                                style: {
                                                  "--font-selector":
                                                    "RlM7UG9wcGlucy1yZWd1bGFy",
                                                  "--framer-font-family":
                                                    '"Poppins", "Poppins Placeholder", sans-serif',
                                                  "--framer-text-color":
                                                    "rgb(255, 255, 255)",
                                                },
                                                children: "The ",
                                              }),
                                              "Fantastic",
                                            ],
                                          }),
                                          e("p", {
                                            style: {
                                              "--font-selector":
                                                "RlM7UG9wcGlucy1yZWd1bGFy",
                                              "--framer-font-family":
                                                '"Poppins", "Poppins Placeholder", sans-serif',
                                              "--framer-font-size": "32px",
                                              "--framer-letter-spacing":
                                                "-0.04em",
                                              "--framer-text-alignment":
                                                "center",
                                              "--framer-text-color":
                                                "rgb(255, 255, 255)",
                                            },
                                            children: "Stack System",
                                          }),
                                        ],
                                      }),
                                      viewBox: void 0,
                                    },
                                  },
                                  children: e($r, {
                                    __fromCanvasComponent: !0,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    children: n(a, {
                                      children: [
                                        e("h2", {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "60px",
                                            "--framer-letter-spacing":
                                              "-0.04em",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: "Fantastic L3 offers the",
                                        }),
                                        n("h2", {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "60px",
                                            "--framer-letter-spacing":
                                              "-0.04em",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: [
                                            e("span", {
                                              style: {
                                                "--font-selector":
                                                  "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                "--framer-font-family":
                                                  '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                "--framer-text-color":
                                                  "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                              },
                                              children: "lowest fees",
                                            }),
                                            " for on-chain",
                                          ],
                                        }),
                                        e("h2", {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size": "60px",
                                            "--framer-letter-spacing":
                                              "-0.04em",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: "crypto trading.",
                                        }),
                                      ],
                                    }),
                                    className: "framer-fa6ru4",
                                    fonts: [
                                      "FS;Poppins-regular",
                                      "CUSTOM;Teodor TRIAL Light Italic",
                                    ],
                                    verticalAlignment: "top",
                                    viewBox: "0 0 605.4 216",
                                    withExternalLayout: !0,
                                  }),
                                }),
                                e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    AC1AeZZFw: {
                                      children: e(a, {
                                        children: e("p", {
                                          style: {
                                            "--font-selector":
                                              "RlI7SW50ZXJEaXNwbGF5",
                                            "--framer-font-family":
                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                            "--framer-letter-spacing": "0.02em",
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color":
                                              "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                          },
                                          children: "We did our own research*",
                                        }),
                                      }),
                                    },
                                    H3LOnuSm8: {
                                      children: e(a, {
                                        children: e("p", {
                                          style: {
                                            "--font-selector":
                                              "RlI7SW50ZXJEaXNwbGF5",
                                            "--framer-font-family":
                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                            "--framer-letter-spacing": "0.02em",
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color":
                                              "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                          },
                                          children: "We did our own research*",
                                        }),
                                      }),
                                    },
                                    vfXmh6fM_: {
                                      children: e(a, {
                                        children: e("p", {
                                          style: {
                                            "--font-selector":
                                              "RlI7SW50ZXJEaXNwbGF5",
                                            "--framer-font-family":
                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                            "--framer-letter-spacing": "0.02em",
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color":
                                              "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                          },
                                          children: "We did our own research*",
                                        }),
                                      }),
                                    },
                                  },
                                  children: e($r, {
                                    __fromCanvasComponent: !0,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    children: e(a, {
                                      children: e("p", {
                                        style: {
                                          "--font-selector":
                                            "RlI7SW50ZXJEaXNwbGF5",
                                          "--framer-font-family":
                                            '"Inter Display", "Inter Display Placeholder", sans-serif',
                                          "--framer-letter-spacing": "0.02em",
                                          "--framer-line-height": "1.6em",
                                          "--framer-text-color":
                                            "rgba(255, 255, 255, 0.6)",
                                        },
                                        children: "We did our own research*",
                                      }),
                                    }),
                                    className: "framer-b1t9rc",
                                    fonts: ["FR;InterDisplay"],
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                  }),
                                }),
                              ],
                            }),
                            e(b, {
                              breakpoint: m,
                              overrides: {
                                H3LOnuSm8: {
                                  width: `calc(${s?.width || "100vw"} - 24px)`,
                                },
                                vfXmh6fM_: {
                                  width: `calc(${s?.width || "100vw"} - 90px)`,
                                },
                              },
                              children: e(I, {
                                height: 595,
                                width: `calc((${
                                  s?.width || "100vw"
                                } - 90px) / 2)`,
                                children: e(L, {
                                  className: "framer-134jxqa-container",
                                  nodeId: "z5S44wD3k",
                                  scopeId: "CxI6P2w7V",
                                  children: e(Kr, {
                                    height: "100%",
                                    id: "z5S44wD3k",
                                    layoutId: "z5S44wD3k",
                                    style: { width: "100%" },
                                    variant: "t8uSyLFgz",
                                    width: "100%",
                                  }),
                                }),
                              }),
                            }),
                            e($r, {
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: e(a, {
                                children: n("p", {
                                  style: {
                                    "--font-selector": "RlI7SW50ZXJEaXNwbGF5",
                                    "--framer-font-family":
                                      '"Inter Display", "Inter Display Placeholder", sans-serif',
                                    "--framer-font-size": "14px",
                                    "--framer-letter-spacing": "0.04em",
                                    "--framer-line-height": "1.9em",
                                    "--framer-text-alignment": "center",
                                    "--framer-text-color":
                                      "rgba(255, 255, 255, 0.6)",
                                  },
                                  children: [
                                    "*The statements above are based on research that was conducted and verified by an independent third party based on fees for listed exchanges in documentations in the date of ",
                                    e("span", {
                                      style: {
                                        "--framer-text-color":
                                          "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                      },
                                      children: "1/13/25",
                                    }),
                                    ".\u2028\u2028 Past amount of fees and expected amount in USD shown in the table is not a guarantee of future results. The amount of cryptocurrency in USD quoted may fluctuate based on project team\u2019s decision and the actual amount received in USD may at all times be more or less than the amounts shown.",
                                  ],
                                }),
                              }),
                              className: "framer-1oz6b9w",
                              fonts: ["FR;InterDisplay"],
                              verticalAlignment: "top",
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                    }),
                    n("div", {
                      className: "framer-q4853",
                      "data-framer-name": "Footer",
                      children: [
                        e(I, {
                          children: e(L, {
                            className: "framer-reicb4-container",
                            isAuthoredByUser: !0,
                            isModuleExternal: !0,
                            nodeId: "M_H0tNUtx",
                            scopeId: "CxI6P2w7V",
                            children: e(Ye, {
                              font: {
                                fontFamily: '"Fragment Mono", monospace',
                                fontSize: "24px",
                                fontStyle: "normal",
                                fontWeight: 400,
                                letterSpacing: "0em",
                                lineHeight: "1em",
                              },
                              gap: 100,
                              gridColors: {
                                center: "rgb(163, 163, 163)",
                                in: "rgb(255, 255, 255)",
                                interpolation: "lch",
                                sides: "rgb(46, 46, 46)",
                              },
                              gridStyle: "lines",
                              gridText: "Framer",
                              height: "100%",
                              id: "M_H0tNUtx",
                              layoutId: "M_H0tNUtx",
                              lines: { length: 20, rounded: !0, width: 1 },
                              preview: !0,
                              radius: "0px",
                              reverse: !0,
                              scale: 1,
                              speed: 38,
                              style: { height: "100%", width: "100%" },
                              type: "waves",
                              waveColors: {
                                color1: "rgb(29, 32, 32)",
                                color2: "rgb(102, 102, 102)",
                                lineColor: "rgb(22, 24, 24)",
                              },
                              width: "100%",
                            }),
                          }),
                        }),
                        n("div", {
                          className: "framer-gqh8tw",
                          "data-framer-name": "Content",
                          children: [
                            n("div", {
                              className: "framer-s77xa5",
                              children: [
                                e("div", {
                                  className: "framer-1kt6c6c",
                                  "data-border": !0,
                                  "data-framer-name": "Button",
                                  children: e(p, {
                                    __fromCanvasComponent: !0,
                                    children: e(a, {
                                      children: e("p", {
                                        style: {
                                          "--font-selector":
                                            "RlI7SW50ZXJEaXNwbGF5LVNlbWlCb2xk",
                                          "--framer-font-family":
                                            '"Inter Display", "Inter Display Placeholder", sans-serif',
                                          "--framer-font-weight": "600",
                                          "--framer-letter-spacing": "-0.02em",
                                          "--framer-line-height": "1.6em",
                                          "--framer-text-color":
                                            "rgb(255, 255, 255)",
                                        },
                                        children: "$FATA",
                                      }),
                                    }),
                                    className: "framer-16o7hdo",
                                    fonts: ["FR;InterDisplay-SemiBold"],
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                  }),
                                }),
                                e("div", {
                                  className: "framer-1kivk59",
                                  children: e(b, {
                                    breakpoint: m,
                                    overrides: {
                                      AC1AeZZFw: {
                                        viewBox: "0 0 1158.2835127847802 296",
                                      },
                                      GNZ1ceztv: {
                                        viewBox: "0 0 1158.2835127847802 296",
                                      },
                                      H3LOnuSm8: {
                                        children: n(a, {
                                          children: [
                                            e("p", {
                                              style: {
                                                "--font-selector":
                                                  "RlM7UG9wcGlucy1yZWd1bGFy",
                                                "--framer-font-family":
                                                  '"Poppins", "Poppins Placeholder", sans-serif',
                                                "--framer-font-size": "32px",
                                                "--framer-letter-spacing":
                                                  "-0.04em",
                                                "--framer-text-alignment":
                                                  "center",
                                                "--framer-text-color":
                                                  "rgb(255, 255, 255)",
                                              },
                                              children: "Learn About",
                                            }),
                                            n("p", {
                                              style: {
                                                "--font-selector":
                                                  "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                "--framer-font-family":
                                                  '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                "--framer-font-size": "32px",
                                                "--framer-letter-spacing":
                                                  "-0.04em",
                                                "--framer-text-alignment":
                                                  "center",
                                                "--framer-text-color":
                                                  "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                              },
                                              children: [
                                                e("span", {
                                                  style: {
                                                    "--font-selector":
                                                      "RlM7UG9wcGlucy1yZWd1bGFy",
                                                    "--framer-font-family":
                                                      '"Poppins", "Poppins Placeholder", sans-serif',
                                                    "--framer-text-color":
                                                      "rgb(255, 255, 255)",
                                                  },
                                                  children: "The ",
                                                }),
                                                "Fantastic",
                                              ],
                                            }),
                                            e("p", {
                                              style: {
                                                "--font-selector":
                                                  "RlM7UG9wcGlucy1yZWd1bGFy",
                                                "--framer-font-family":
                                                  '"Poppins", "Poppins Placeholder", sans-serif',
                                                "--framer-font-size": "32px",
                                                "--framer-letter-spacing":
                                                  "-0.04em",
                                                "--framer-text-alignment":
                                                  "center",
                                                "--framer-text-color":
                                                  "rgb(255, 255, 255)",
                                              },
                                              children: "Stack System",
                                            }),
                                          ],
                                        }),
                                        viewBox: void 0,
                                      },
                                      qG46nI6kt: {
                                        viewBox: "0 0 1158.2835127847802 296",
                                      },
                                      vfXmh6fM_: {
                                        viewBox: "0 0 1158.2835127847802 296",
                                      },
                                    },
                                    children: e(p, {
                                      __fromCanvasComponent: !0,
                                      children: e(a, {
                                        children: n("h2", {
                                          style: {
                                            "--font-selector":
                                              "RlM7UG9wcGlucy1yZWd1bGFy",
                                            "--framer-font-family":
                                              '"Poppins", "Poppins Placeholder", sans-serif',
                                            "--framer-font-size":
                                              "24.324324324324323px",
                                            "--framer-letter-spacing":
                                              "-0.04em",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color":
                                              "rgb(255, 255, 255)",
                                          },
                                          children: [
                                            e("span", {
                                              style: {
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                              },
                                              children:
                                                "Enjoy the fastest experience in ",
                                            }),
                                            e("span", {
                                              style: {
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                              },
                                              children: e("br", {}),
                                            }),
                                            e("span", {
                                              style: {
                                                "--font-selector":
                                                  "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                "--framer-font-family":
                                                  '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                                "--framer-text-color":
                                                  "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                              },
                                              children: "Fantastic ",
                                            }),
                                            e("span", {
                                              style: {
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                              },
                                              children: "with ",
                                            }),
                                            e("span", {
                                              style: {
                                                "--font-selector":
                                                  "Q1VTVE9NO1Rlb2RvciBUUklBTCBMaWdodCBJdGFsaWM=",
                                                "--framer-font-family":
                                                  '"Teodor TRIAL Light Italic", "Teodor TRIAL Light Italic Placeholder", sans-serif',
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                                "--framer-text-color":
                                                  "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                              },
                                              children: "FATA",
                                            }),
                                            e("span", {
                                              style: {
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                              },
                                              children: ", the ",
                                            }),
                                            e("span", {
                                              style: {
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                              },
                                              children: e("br", {}),
                                            }),
                                            e("span", {
                                              style: {
                                                "--framer-font-size":
                                                  "82.08781961950294px",
                                              },
                                              children:
                                                "network's native token.",
                                            }),
                                          ],
                                        }),
                                      }),
                                      className: "framer-1b3ge25",
                                      fonts: [
                                        "FS;Poppins-regular",
                                        "CUSTOM;Teodor TRIAL Light Italic",
                                      ],
                                      verticalAlignment: "top",
                                      viewBox: "0 0 1159 296",
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                                e(b, {
                                  breakpoint: m,
                                  overrides: {
                                    AC1AeZZFw: {
                                      children: e(a, {
                                        children: e("p", {
                                          style: {
                                            "--font-selector":
                                              "RlI7SW50ZXJEaXNwbGF5",
                                            "--framer-font-family":
                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                            "--framer-letter-spacing": "0.02em",
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color":
                                              "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                          },
                                          children:
                                            "Own a piece of Fantastic today.",
                                        }),
                                      }),
                                    },
                                    H3LOnuSm8: {
                                      children: e(a, {
                                        children: e("p", {
                                          style: {
                                            "--font-selector":
                                              "RlI7SW50ZXJEaXNwbGF5",
                                            "--framer-font-family":
                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                            "--framer-letter-spacing": "0.02em",
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color":
                                              "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                          },
                                          children:
                                            "Own a piece of Fantastic today.",
                                        }),
                                      }),
                                    },
                                    vfXmh6fM_: {
                                      children: e(a, {
                                        children: e("p", {
                                          style: {
                                            "--font-selector":
                                              "RlI7SW50ZXJEaXNwbGF5",
                                            "--framer-font-family":
                                              '"Inter Display", "Inter Display Placeholder", sans-serif',
                                            "--framer-letter-spacing": "0.02em",
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color":
                                              "var(--token-0b674c35-287f-4e23-a37a-0c4a102fc69c, rgb(255, 255, 255))",
                                          },
                                          children:
                                            "Own a piece of Fantastic today.",
                                        }),
                                      }),
                                    },
                                  },
                                  children: e(p, {
                                    __fromCanvasComponent: !0,
                                    children: e(a, {
                                      children: e("p", {
                                        style: {
                                          "--font-selector":
                                            "RlI7SW50ZXJEaXNwbGF5",
                                          "--framer-font-family":
                                            '"Inter Display", "Inter Display Placeholder", sans-serif',
                                          "--framer-letter-spacing": "0.02em",
                                          "--framer-line-height": "1.6em",
                                          "--framer-text-color":
                                            "rgba(255, 255, 255, 0.6)",
                                        },
                                        children:
                                          "Own a piece of Fantastic today.",
                                      }),
                                    }),
                                    className: "framer-x8hrh1",
                                    fonts: ["FR;InterDisplay"],
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                  }),
                                }),
                                n("div", {
                                  className: "framer-1px0x1d",
                                  "data-framer-name": "Button Group",
                                  children: [
                                    e(b, {
                                      breakpoint: m,
                                      overrides: {
                                        H3LOnuSm8: {
                                          width: `max((min(max(${
                                            s?.width || "100vw"
                                          }, 1px), 1920px) - 65px) / 2, 1px)`,
                                        },
                                      },
                                      children: e(I, {
                                        height: 46,
                                        children: e(L, {
                                          className: "framer-a7o41b-container",
                                          nodeId: "jSNJvOygg",
                                          scopeId: "CxI6P2w7V",
                                          children: e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              H3LOnuSm8: {
                                                style: { width: "100%" },
                                              },
                                            },
                                            children: e(pe, {
                                              height: "100%",
                                              id: "jSNJvOygg",
                                              layoutId: "jSNJvOygg",
                                              variant: "xs4skEaAn",
                                              width: "100%",
                                              y_FE1ngpF:
                                                "https:/https://app.uniswap.org/#/swap?inputCurrency=eth&outputCurrency=0xTBA",
                                              yeUaVaHcq: "Buy $FATA",
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                    e(b, {
                                      breakpoint: m,
                                      overrides: {
                                        H3LOnuSm8: {
                                          width: `max((min(max(${
                                            s?.width || "100vw"
                                          }, 1px), 1920px) - 65px) / 2, 1px)`,
                                        },
                                      },
                                      children: e(I, {
                                        height: 46,
                                        children: e(L, {
                                          className: "framer-1ve974b-container",
                                          nodeId: "ELfRh7nAJ",
                                          scopeId: "CxI6P2w7V",
                                          children: e(b, {
                                            breakpoint: m,
                                            overrides: {
                                              H3LOnuSm8: {
                                                style: { width: "100%" },
                                              },
                                            },
                                            children: e(pe, {
                                              height: "100%",
                                              id: "ELfRh7nAJ",
                                              layoutId: "ELfRh7nAJ",
                                              variant: "a5T9vblTP",
                                              width: "100%",
                                              y_FE1ngpF:
                                                "https://dumpops.gitbook.io/fantastic",
                                              yeUaVaHcq: "Learn More",
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            n("div", {
                              className: "framer-1yz56dt",
                              children: [
                                n("footer", {
                                  className: "framer-1g3x1ve",
                                  "data-border": !0,
                                  "data-framer-name": "Desktop",
                                  children: [
                                    e(Ze, {
                                      className: "framer-1c8yyjz",
                                      "data-framer-name":
                                        "Fantastic desktop_logo",
                                      fill: "black",
                                      intrinsicHeight: 50,
                                      intrinsicWidth: 319,
                                      svg: '<svg width="319" height="50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M77.976 48.085c11.929 0 18.413-4.514 18.413-12.626 0-6.832-4.894-11.04-14.743-12.688l-6.85-1.098c-5.078-.793-7.403-2.257-7.403-5.49 0-2.989 3.487-5.367 9.788-5.367h.978c6.362 0 10.461 2.561 11.134 7.136h7.098a.746.746 0 0 0 .747-.853C95.913 9.064 89.019 4.167 77.67 4.167c-12.48 0-17.862 6.039-17.862 12.382 0 7.503 4.22 10.797 13.825 12.444l6.668 1.098c6.117.976 8.502 2.806 8.502 5.734 0 3.294-2.997 5.612-10.399 5.612h-.979c-7.218 0-11.806-2.684-12.05-8.052h-7.166a.75.75 0 0 0-.755.793c.581 9.234 8.266 13.907 20.522 13.907Zm42.5-.609v-5.323a.775.775 0 0 0-.772-.777h-5.182c-1.835 0-2.447-.61-2.447-2.44V22.893h7.558a.775.775 0 0 0 .772-.777v-4.164h-8.33V7.872a.775.775 0 0 0-.772-.777h-6.446v10.857h-6.814a.775.775 0 0 0-.772.778v4.163h7.586v17.873c0 4.27 2.385 6.71 7.402 6.71h8.217Zm15.389.609c5.75 0 9.848-2.683 11.256-5.428 0 .267.093 2.594.322 4.192.053.366.37.627.738.627h6.097c-.245-2.135-.428-4.88-.428-6.71v-12.81c0-6.77-5.261-11.59-15.11-11.59-7.721 0-13.238 3.736-14.304 8.965-.092.453.268.856.728.856h6.48c.367-2.562 3.058-3.965 6.668-3.965h.979c4.71 0 7.524 1.83 7.524 5.368v.793l-10.95.732c-6.974.427-12.418 3.172-12.418 9.943 0 5.246 4.404 9.027 12.418 9.027Zm.611-5.855c-4.098 0-5.75-1.464-5.75-3.782 0-2.257 1.835-3.782 7.096-4.148l8.993-.55v2.136c0 4.392-4.955 6.344-9.482 6.344h-.857Zm27.207 5.246V32.104c0-5.917 4.588-9.882 9.421-9.882h.857c4.71 0 6.851 3.355 6.851 8.174v16.302c0 .43.346.778.772.778h6.446V28.932c0-7.259-4.465-12.566-13.091-12.566-5.75 0-9.237 2.501-11.256 5.307v-3.92a.774.774 0 0 0-.772-.777h-6.446v29.722c0 .43.346.778.772.778h6.446Zm43.376.609c4.772 0 9.238-1.83 11.501-4.697v4.088h6.446a.774.774 0 0 0 .772-.778V4.777h-6.446a.775.775 0 0 0-.772.777v15.692c-1.958-2.684-6.117-4.88-11.623-4.88-9.115 0-16.15 5.43-16.15 15.86 0 9.882 6.974 15.86 16.272 15.86Zm.551-5.855c-5.567 0-9.543-3.538-9.543-10.004 0-6.466 3.976-10.004 9.543-10.004h.856c5.69 0 10.094 3.538 10.094 10.004 0 6.466-4.404 10.004-10.094 10.004h-.856Zm33.916 5.855c5.75 0 9.849-2.683 11.256-5.428 0 .267.094 2.594.323 4.192.052.366.37.627.737.627h6.097c-.245-2.135-.428-4.88-.428-6.71v-12.81c0-6.77-5.261-11.59-15.11-11.59-7.721 0-13.238 3.736-14.304 8.965-.092.453.268.856.728.856h6.48c.367-2.562 3.059-3.965 6.668-3.965h.979c4.71 0 7.524 1.83 7.524 5.368v.793l-10.95.732c-6.973.427-12.418 3.172-12.418 9.943 0 5.246 4.404 9.027 12.418 9.027Zm.612-5.855c-4.099 0-5.75-1.464-5.75-3.782 0-2.257 1.835-3.782 7.096-4.148l8.992-.55v2.136c0 4.392-4.955 6.344-9.482 6.344h-.856Zm28.481 5.246V32.165c0-5.673 2.937-8.6 8.136-8.6h5.506v-6.589h-5.078c-5.016 0-7.402 2.013-8.87 6.04v-5.262a.774.774 0 0 0-.772-.778h-6.14v29.722c0 .43.346.778.772.778h6.446Zm29.475.609c4.772 0 9.237-1.83 11.5-4.697v4.088h6.447a.775.775 0 0 0 .772-.778V4.777h-6.446a.775.775 0 0 0-.773.777v15.692c-1.957-2.684-6.117-4.88-11.622-4.88-9.115 0-16.15 5.43-16.15 15.86 0 9.882 6.974 15.86 16.272 15.86Zm.551-5.855c-5.567 0-9.543-3.538-9.543-10.004 0-6.466 3.976-10.004 9.543-10.004h.856c5.689 0 10.093 3.538 10.093 10.004 0 6.466-4.404 10.004-10.093 10.004h-.856Z" fill="#fff"/><path d="M26.988 45.542a2.554 2.554 0 0 1-2.564 2.543H0v-2.553L.068 23.92a2.554 2.554 0 0 1 2.564-2.544h24.356v24.166Zm-5.127-2.544V26.464H5.196v16.534H21.86Zm8.979-41.72c1.34 0 2.44 1.046 2.536 2.372l.007.192v27.775c0 1.417-1.139 1.079-2.543 1.079a2.552 2.552 0 0 1-2.537-2.373l-.007-.191V2.372c0-1.417 1.14-1.094 2.544-1.094Z" fill="#CF0"/><path d="M41.455 5.417a2.553 2.553 0 0 1 .307 3.46l-.122.147s-9.033 10.549-9.977 11.604c-.945 1.055-1.568.044-2.614-.893a2.553 2.553 0 0 1-.308-3.46l.123-.147S37.886 5.59 38.83 4.535c.944-1.055 1.577-.055 2.624.882Z" fill="#CF0"/><path d="M19.636 5.976a2.552 2.552 0 0 1 3.47-.146l.141.129 19.808 19.47c1.01.993-.03 1.568-1.014 2.57a2.552 2.552 0 0 1-3.47.146l-.142-.13L18.633 8.558c-1.01-.993.018-1.58 1.003-2.581Z" fill="#CF0"/><path d="M15.131 16.862a2.552 2.552 0 0 1 2.393-2.517l.191-.006 27.772.223c1.416.011 1.07 1.147 1.058 2.552a2.552 2.552 0 0 1-2.393 2.518l-.191.005-27.757-.222c-1.416-.012-1.084-1.148-1.073-2.553Z" fill="#CF0"/></svg>',
                                      withExternalLayout: !0,
                                    }),
                                    n("div", {
                                      className: "framer-1fb1i0g",
                                      "data-framer-name": "container",
                                      children: [
                                        n("div", {
                                          className: "framer-9nad4r",
                                          "data-framer-name": "links & others",
                                          children: [
                                            n("div", {
                                              className: "framer-1t1jinl",
                                              "data-framer-name":
                                                "logo & nav links",
                                              children: [
                                                n("nav", {
                                                  className: "framer-174jrwh",
                                                  "data-framer-name":
                                                    "nav links",
                                                  children: [
                                                    e(p, {
                                                      __fromCanvasComponent: !0,
                                                      children: e(a, {
                                                        children: e("p", {
                                                          style: {
                                                            "--font-selector":
                                                              "SW50ZXItTWVkaXVt",
                                                            "--framer-font-family":
                                                              '"Inter", "Inter Placeholder", sans-serif',
                                                            "--framer-font-size":
                                                              "14px",
                                                            "--framer-font-weight":
                                                              "500",
                                                            "--framer-letter-spacing":
                                                              "-0.01em",
                                                            "--framer-line-height":
                                                              "22px",
                                                            "--framer-text-color":
                                                              "var(--token-f195ea74-7512-4096-8d91-0e7c7e10d0ab, rgb(213, 219, 230))",
                                                          },
                                                          children: e(He, {
                                                            href: "https://dumpops.gitbook.io/fantastic",
                                                            motionChild: !0,
                                                            nodeId: "KeVtOa6Al",
                                                            openInNewTab: !1,
                                                            relValues: [],
                                                            scopeId:
                                                              "CxI6P2w7V",
                                                            smoothScroll: !0,
                                                            children: e(c.a, {
                                                              className:
                                                                "framer-styles-preset-1975phm",
                                                              "data-styles-preset":
                                                                "S6R3fHDxr",
                                                              children: "Docs",
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                      className:
                                                        "framer-pb9hra",
                                                      "data-framer-name":
                                                        "features",
                                                      fonts: ["Inter-Medium"],
                                                      verticalAlignment: "top",
                                                      withExternalLayout: !0,
                                                    }),
                                                   
                                                    C() &&
                                                      e(p, {
                                                        __fromCanvasComponent:
                                                          !0,
                                                        children: e(a, {
                                                          children: e("p", {
                                                            style: {
                                                              "--font-selector":
                                                                "SW50ZXItTWVkaXVt",
                                                              "--framer-font-family":
                                                                '"Inter", "Inter Placeholder", sans-serif',
                                                              "--framer-font-size":
                                                                "14px",
                                                              "--framer-font-weight":
                                                                "500",
                                                              "--framer-letter-spacing":
                                                                "-0.01em",
                                                              "--framer-line-height":
                                                                "22px",
                                                              "--framer-text-color":
                                                                "var(--token-f195ea74-7512-4096-8d91-0e7c7e10d0ab, rgb(213, 219, 230))",
                                                            },
                                                            children: e(He, {
                                                              href: "https:/https://app.uniswap.org/#/swap?inputCurrency=eth&outputCurrency=0xTBA",
                                                              motionChild: !0,
                                                              nodeId:
                                                                "GXllCiqtQ",
                                                              openInNewTab: !1,
                                                              relValues: [],
                                                              scopeId:
                                                                "CxI6P2w7V",
                                                              smoothScroll: !1,
                                                              children: e(c.a, {
                                                                className:
                                                                  "framer-styles-preset-yjddrk",
                                                                "data-styles-preset":
                                                                  "ZkGaW0BCR",
                                                                children:
                                                                  "Buy $FATA",
                                                              }),
                                                            }),
                                                          }),
                                                        }),
                                                        className:
                                                          "framer-1u4vx4u hidden-1l0s0jc",
                                                        "data-framer-name":
                                                          "contact",
                                                        fonts: ["Inter-Medium"],
                                                        verticalAlignment:
                                                          "top",
                                                        withExternalLayout: !0,
                                                      }),
                                                ],
                                                }),
                                                cr() &&
                                                  n("nav", {
                                                    className:
                                                      "framer-aa9tbw hidden-el3fak hidden-uamweo hidden-tiyged hidden-nsyx9h hidden-1qy9b29",
                                                    "data-framer-name":
                                                      "nav links",
                                                    children: [
                                                      e(p, {
                                                        __fromCanvasComponent:
                                                          !0,
                                                        children: e(a, {
                                                          children: e("p", {
                                                            style: {
                                                              "--font-selector":
                                                                "SW50ZXItTWVkaXVt",
                                                              "--framer-font-family":
                                                                '"Inter", "Inter Placeholder", sans-serif',
                                                              "--framer-font-size":
                                                                "14px",
                                                              "--framer-font-weight":
                                                                "500",
                                                              "--framer-letter-spacing":
                                                                "-0.01em",
                                                              "--framer-line-height":
                                                                "22px",
                                                              "--framer-text-color":
                                                                "var(--token-f195ea74-7512-4096-8d91-0e7c7e10d0ab, rgb(213, 219, 230))",
                                                            },
                                                            children:
                                                              "Buy $FATA",
                                                          }),
                                                        }),
                                                        className:
                                                          "framer-1uwn6yc",
                                                        "data-framer-name":
                                                          "features",
                                                        fonts: ["Inter-Medium"],
                                                        verticalAlignment:
                                                          "top",
                                                        withExternalLayout: !0,
                                                      }),
                                                      e(p, {
                                                        __fromCanvasComponent:
                                                          !0,
                                                        children: e(a, {
                                                          children: e("p", {
                                                            style: {
                                                              "--font-selector":
                                                                "SW50ZXItTWVkaXVt",
                                                              "--framer-font-family":
                                                                '"Inter", "Inter Placeholder", sans-serif',
                                                              "--framer-font-size":
                                                                "14px",
                                                              "--framer-font-weight":
                                                                "500",
                                                              "--framer-letter-spacing":
                                                                "-0.01em",
                                                              "--framer-line-height":
                                                                "22px",
                                                              "--framer-text-color":
                                                                "var(--token-f195ea74-7512-4096-8d91-0e7c7e10d0ab, rgb(213, 219, 230))",
                                                            },
                                                            children:
                                                              "Contact Us",
                                                          }),
                                                        }),
                                                        className:
                                                          "framer-1n5zhq8",
                                                        "data-framer-name":
                                                          "pricing",
                                                        fonts: ["Inter-Medium"],
                                                        verticalAlignment:
                                                          "top",
                                                        withExternalLayout: !0,
                                                      }),
                                                    ],
                                                  }),
                                              ],
                                            }),
                                            n("div", {
                                              className: "framer-xehm0r",
                                              "data-framer-name": "Socials",
                                              children: [
                                                e(He, {
                                                  href: "https://t.me/FantaETH20",
                                                  motionChild: !0,
                                                  nodeId: "CI3jlayrk",
                                                  openInNewTab: !0,
                                                  scopeId: "CxI6P2w7V",
                                                  children: e(c.a, {
                                                    "aria-label": "LinkedIn",
                                                    className:
                                                      "framer-vpcoes framer-sebqht",
                                                    "data-framer-name": "Icon",
                                                    "data-reset": "button",
                                                    whileHover: Nt,
                                                    children: e(I, {
                                                      children: e(L, {
                                                        className:
                                                          "framer-w3jekv-container",
                                                        isAuthoredByUser: !0,
                                                        isModuleExternal: !0,
                                                        nodeId: "LN_E5W6MP",
                                                        scopeId: "CxI6P2w7V",
                                                        children: e(Ie, {
                                                          color:
                                                            "var(--token-a85af9cb-7834-4006-a277-2dd1295ae376, rgb(255, 255, 255))",
                                                          height: "100%",
                                                          iconSearch: "House",
                                                          iconSelection:
                                                            "LinkedinLogo",
                                                          id: "LN_E5W6MP",
                                                          layoutId: "LN_E5W6MP",
                                                          mirrored: !1,
                                                          selectByList: !0,
                                                          style: {
                                                            height: "100%",
                                                            width: "100%",
                                                          },
                                                          weight: "regular",
                                                          width: "100%",
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                }),
                                                e(He, {
                                                  href: "https://x.com/FantaETH20",
                                                  motionChild: !0,
                                                  nodeId: "pnJdJKMA0",
                                                  openInNewTab: !0,
                                                  scopeId: "CxI6P2w7V",
                                                  children: e(c.a, {
                                                    "aria-label": "Twitter",
                                                    className:
                                                      "framer-1duab7t framer-sebqht",
                                                    "data-framer-name": "Icon",
                                                    "data-reset": "button",
                                                    whileHover: Nt,
                                                    children: e(I, {
                                                      children: e(L, {
                                                        className:
                                                          "framer-1lonfr0-container",
                                                        isAuthoredByUser: !0,
                                                        isModuleExternal: !0,
                                                        nodeId: "tR8JYwcyg",
                                                        scopeId: "CxI6P2w7V",
                                                        children: e(Ie, {
                                                          color:
                                                            "var(--token-a85af9cb-7834-4006-a277-2dd1295ae376, rgb(255, 255, 255))",
                                                          height: "100%",
                                                          iconSearch: "House",
                                                          iconSelection:
                                                            "TwitterLogo",
                                                          id: "tR8JYwcyg",
                                                          layoutId: "tR8JYwcyg",
                                                          mirrored: !1,
                                                          selectByList: !0,
                                                          style: {
                                                            height: "100%",
                                                            width: "100%",
                                                          },
                                                          weight: "regular",
                                                          width: "100%",
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e("div", {
                                          "aria-label": "Divider line",
                                          className: "framer-1gf3ynp",
                                          "data-framer-name": "Line",
                                        }),
                                      ],
                                    }),
                                    e(b, {
                                      breakpoint: m,
                                      overrides: {
                                        AC1AeZZFw: {
                                          viewBox: "0 0 1740.4486392690367 442",
                                        },
                                        GNZ1ceztv: {
                                          viewBox: "0 0 1740.4486392690367 442",
                                        },
                                        H3LOnuSm8: {
                                          viewBox: "0 0 1740.4486392690367 442",
                                        },
                                        qG46nI6kt: {
                                          viewBox: "0 0 1740.4486392690367 442",
                                        },
                                        vfXmh6fM_: {
                                          viewBox: "0 0 1740.4486392690367 442",
                                        },
                                      },
                                      children: e(p, {
                                        __fromCanvasComponent: !0,
                                        children: e(a, {
                                          children: e("p", {
                                            style: {
                                              "--font-selector":
                                                "RlI7SW50ZXJEaXNwbGF5",
                                              "--framer-font-family":
                                                '"Inter Display", "Inter Display Placeholder", sans-serif',
                                              "--framer-font-size":
                                                "490.8106544839459px",
                                              "--framer-letter-spacing":
                                                "-0.06em",
                                              "--framer-line-height": "0.9em",
                                              "--framer-text-color":
                                                "var(--token-9626c0c0-2816-42a3-978f-a7ec3e601e5a, rgb(195, 245, 60))",
                                            },
                                            children: "Fantastic",
                                          }),
                                        }),
                                        className: "framer-ce16ki",
                                        "data-framer-name": "Wordmark",
                                        fonts: ["FR;InterDisplay"],
                                        verticalAlignment: "top",
                                        viewBox: "0 0 1740 442",
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                e("div", {
                                  className: "framer-1pn2xvn",
                                  "data-framer-name": "copyrights",
                                  children: e(p, {
                                    __fromCanvasComponent: !0,
                                    children: e(a, {
                                      children: e("p", {
                                        className:
                                          "framer-styles-preset-qbxcjn",
                                        "data-styles-preset": "nf0yFfa08",
                                        style: {
                                          "--framer-text-color":
                                            "var(--token-55efb126-09c7-4c18-ac71-1b0f9c1d4afb, rgb(255, 255, 255))",
                                        },
                                        children:
                                          "\xA9 2025 All Rights Reserved",
                                      }),
                                    }),
                                    className: "framer-1rlxl5k",
                                    "data-framer-name": "Made by Sebadam",
                                    fonts: ["Inter"],
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e("div", { id: "overlay" }),
          ],
        }),
      })
    );
  }),
  wn = [
    "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
    ".framer-v5RO4.framer-sebqht, .framer-v5RO4 .framer-sebqht { display: block; }",
    ".framer-v5RO4.framer-el3fak { align-content: center; align-items: center; background-color: var(--token-be85bbc4-4af2-4c87-a7bb-dbec1a8e6bf6, #000000); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 2160px; }",
    ".framer-v5RO4 .framer-18wy4mo-container { flex: none; height: 100vh; left: 0px; pointer-events: none; position: fixed; right: 0px; top: 0px; z-index: 10; }",
    ".framer-v5RO4 .framer-1g6tsnm { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-idnx9l-container { flex: none; height: auto; position: relative; width: auto; z-index: 10; }",
    ".framer-v5RO4 .framer-ovtqb, .framer-v5RO4 .framer-1aqeblf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-45o9ed { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: sticky; top: 0px; width: 100%; z-index: 1; }",
    ".framer-v5RO4 .framer-113jrgr-container, .framer-v5RO4 .framer-zykxjz-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }",
    ".framer-v5RO4 .framer-8gs3bt { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-height: 100vh; overflow: hidden; padding: 145px 45px 90px 45px; position: relative; width: 100%; z-index: 1; }",
    ".framer-v5RO4 .framer-1pjzlou { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 540px; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-4qrja6 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-end; overflow: hidden; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }",
    ".framer-v5RO4 .framer-4dacvd, .framer-v5RO4 .framer-1vcjymv, .framer-v5RO4 .framer-a4at1d, .framer-v5RO4 .framer-1obt4c1, .framer-v5RO4 .framer-vz0gd, .framer-v5RO4 .framer-1s4ylug, .framer-v5RO4 .framer-4r78ma, .framer-v5RO4 .framer-1spkde2, .framer-v5RO4 .framer-dliv30, .framer-v5RO4 .framer-q173po, .framer-v5RO4 .framer-1r3fpww, .framer-v5RO4 .framer-pzxgyz, .framer-v5RO4 .framer-18dy9og, .framer-v5RO4 .framer-1hw3gs9, .framer-v5RO4 .framer-15uucam, .framer-v5RO4 .framer-13ostuj, .framer-v5RO4 .framer-zn682a, .framer-v5RO4 .framer-fa6ru4 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 100%; }",
    ".framer-v5RO4 .framer-3snuva { align-self: stretch; flex: 1 0 0px; height: auto; overflow: hidden; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-10mgzjc { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; max-width: 540px; overflow: hidden; padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }",
    ".framer-v5RO4 .framer-1c1obk8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-hslbgn-container, .framer-v5RO4 .framer-1k5jg60-container, .framer-v5RO4 .framer-1e1l0w3-container, .framer-v5RO4 .framer-1yvwire-container, .framer-v5RO4 .framer-16agxw5-container, .framer-v5RO4 .framer-1qu76us-container, .framer-v5RO4 .framer-mvogjl-container, .framer-v5RO4 .framer-a7o41b-container, .framer-v5RO4 .framer-1ve974b-container { flex: none; height: auto; position: relative; width: auto; }",
    ".framer-v5RO4 .framer-1r3a5jl { align-content: center; align-items: center; background-color: var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-qpqpjn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 90px 45px 0px 45px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-195lt8z, .framer-v5RO4 .framer-kdgkcl { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 170px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-1ve2ozx, .framer-v5RO4 .framer-172xb6g { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.15); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-1a70i4s, .framer-v5RO4 .framer-17ajh7s, .framer-v5RO4 .framer-1475va1, .framer-v5RO4 .framer-1p62sho, .framer-v5RO4 .framer-1setn95, .framer-v5RO4 .framer-s573cr { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-1dygpl1, .framer-v5RO4 .framer-mlrto8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 37%; }",
    ".framer-v5RO4 .framer-47k835-container, .framer-v5RO4 .framer-q5xxbe-container { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 69px); position: relative; width: 26%; }",
    ".framer-v5RO4 .framer-1n31jok, .framer-v5RO4 .framer-8xdfty { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 47%; }",
    ".framer-v5RO4 .framer-9qiyqo, .framer-v5RO4 .framer-1a2l6hl, .framer-v5RO4 .framer-nkfpse, .framer-v5RO4 .framer-ysgxq6 { background-color: rgba(255, 255, 255, 0.15); flex: none; height: 100%; overflow: hidden; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-1rkmx1f, .framer-v5RO4 .framer-pzpclr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 47%; }",
    ".framer-v5RO4 .framer-13wmexr-container, .framer-v5RO4 .framer-1k29pif-container { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 69px); position: relative; width: 21%; }",
    ".framer-v5RO4 .framer-zioi0a, .framer-v5RO4 .framer-1f1msei { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 63%; }",
    ".framer-v5RO4 .framer-e6ogns { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 32%; }",
    ".framer-v5RO4 .framer-12i3pzh, .framer-v5RO4 .framer-m30gkx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 50%; }",
    ".framer-v5RO4 .framer-xmx843-container, .framer-v5RO4 .framer-1xh3vlj-container { aspect-ratio: 0.9761904761904762 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 77px); position: relative; width: 21%; }",
    ".framer-v5RO4 .framer-1unl4ng, .framer-v5RO4 .framer-r25lrp { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 60%; }",
    ".framer-v5RO4 .framer-5czgbq { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 84%; }",
    ".framer-v5RO4 .framer-1o0fhkm { align-content: center; align-items: center; background-color: var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 3; }",
    ".framer-v5RO4 .framer-impv2d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-height: 100vh; overflow: hidden; padding: 90px 45px 90px 45px; position: sticky; top: 0px; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-1dtd5oj { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-11cjsud { --border-bottom-width: 1px; --border-color: var(--token-3d248a77-c5e0-4475-b9d7-71b474a8c308, rgba(255, 255, 255, 0.15)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 12px 24px 12px 24px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); z-index: 2; }",
    ".framer-v5RO4 .framer-rjwqr1, .framer-v5RO4 .framer-3ry91q, .framer-v5RO4 .framer-5fnxe8, .framer-v5RO4 .framer-dnlm77, .framer-v5RO4 .framer-b1t9rc, .framer-v5RO4 .framer-16o7hdo { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }",
    ".framer-v5RO4 .framer-kj70qe { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 50%; z-index: 2; }",
    ".framer-v5RO4 .framer-v0kleo { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: 1 0 0px; height: auto; position: relative; white-space: pre; width: 1px; z-index: 2; }",
    ".framer-v5RO4 .framer-1mddier { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; justify-content: center; left: 0px; overflow: hidden; padding: 90px 45px 90px 45px; pointer-events: none; position: absolute; right: 0px; top: 0px; z-index: 3; }",
    ".framer-v5RO4 .framer-qlzaql-container { flex: none; height: 90%; position: relative; width: 70%; }",
    ".framer-v5RO4 .framer-9rectm, .framer-v5RO4 .framer-1ld5tnh { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; justify-content: center; left: 0px; overflow: hidden; padding: 45px 60px 45px 60px; position: absolute; right: 0px; top: 0px; z-index: 1; }",
    ".framer-v5RO4 .framer-1iqzsp3, .framer-v5RO4 .framer-1q10vvj, .framer-v5RO4 .framer-1kt08xh, .framer-v5RO4 .framer-p6ym2 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: hidden; padding: 140px 0px 170px 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-1w9fb3d, .framer-v5RO4 .framer-9tpsjx, .framer-v5RO4 .framer-1m66wu5, .framer-v5RO4 .framer-19colkm { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-6wek8u, .framer-v5RO4 .framer-1s4zlq5, .framer-v5RO4 .framer-1qwwe47, .framer-v5RO4 .framer-tijxw7 { --border-bottom-width: 1px; --border-color: var(--token-3d248a77-c5e0-4475-b9d7-71b474a8c308, rgba(255, 255, 255, 0.15)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(255, 255, 255, 0.04); border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 12px; position: relative; width: 29%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-764yb8-container, .framer-v5RO4 .framer-l9qgxi-container, .framer-v5RO4 .framer-gvuq2p-container, .framer-v5RO4 .framer-qbmsaw-container { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 89px); position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-dq6yvh, .framer-v5RO4 .framer-weiqjq, .framer-v5RO4 .framer-11xuj0z { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-gw9nqt { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 73%; }",
    ".framer-v5RO4 .framer-ezx5h3, .framer-v5RO4 .framer-198duy8 { flex: none; height: 100%; overflow: hidden; position: relative; width: 62%; }",
    ".framer-v5RO4 .framer-hzok2b { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 87%; }",
    ".framer-v5RO4 .framer-154iwi2, .framer-v5RO4 .framer-73mbhq { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 91%; }",
    ".framer-v5RO4 .framer-1ewc5rm { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 95%; }",
    ".framer-v5RO4 .framer-c4hcb0 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-2fac6a { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 67%; }",
    ".framer-v5RO4 .framer-1o9x53x { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 800px; justify-content: flex-start; overflow: hidden; padding: 45px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-zt4xr, .framer-v5RO4 .framer-1nhcang, .framer-v5RO4 .framer-pr0fkc { flex: none; height: 400px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-12kos9, .framer-v5RO4 .framer-ultlbq { flex: none; height: 62vh; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1wx93qx { aspect-ratio: 0.5374280230326296 / 1; flex: 1 0 0px; height: 1px; overflow: hidden; position: relative; width: var(--framer-aspect-ratio-supported, 107px); }",
    ".framer-v5RO4 .framer-1yc5b5q { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; max-width: 1920px; overflow: hidden; padding: 48px 0px 0px 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1aghfii { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.15); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 47px; height: min-content; justify-content: center; overflow: hidden; padding: 32px 0px 32px 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-u5cxb1, .framer-v5RO4 .framer-18xjvcs, .framer-v5RO4 .framer-100flzu, .framer-v5RO4 .framer-4ugn4b { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-12q3e22, .framer-v5RO4 .framer-a2sgqw, .framer-v5RO4 .framer-1tdx0wm, .framer-v5RO4 .framer-2frq9v { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px 32px 0px 32px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-1tffcb2-container, .framer-v5RO4 .framer-1lr8wec-container, .framer-v5RO4 .framer-9k04rl-container, .framer-v5RO4 .framer-104hh48-container { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 36px); position: relative; width: 34px; }",
    ".framer-v5RO4 .framer-x59nyi, .framer-v5RO4 .framer-14ag6e3, .framer-v5RO4 .framer-7dxq5j, .framer-v5RO4 .framer-11olxtw { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-12c1b32, .framer-v5RO4 .framer-jbo977, .framer-v5RO4 .framer-qjcshg, .framer-v5RO4 .framer-18kjzol, .framer-v5RO4 .framer-1a38bje, .framer-v5RO4 .framer-y9kvtt, .framer-v5RO4 .framer-jqo2hb { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }",
    ".framer-v5RO4 .framer-1ilek7m, .framer-v5RO4 .framer-qej8yn, .framer-v5RO4 .framer-fx83cy { background-color: rgba(255, 255, 255, 0.15); flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-zk84f8, .framer-v5RO4 .framer-8412ul { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1sz95bu { flex: none; height: 74vh; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-lmile1 { align-content: center; align-items: center; background: linear-gradient(180deg, var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313) 0%, rgb(12, 13, 13) 100%); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1g2jcom { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 45px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1a30e3a { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 44%; }",
    ".framer-v5RO4 .framer-164xtee, .framer-v5RO4 .framer-14w24zr { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.24); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 12px 24px 12px 24px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-1hznfhi { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100vh; justify-content: flex-start; overflow: hidden; padding: 0px; position: sticky; top: 0px; width: 100%; z-index: 1; }",
    ".framer-v5RO4 .framer-pyh41r { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: flex-end; overflow: hidden; padding: 0px; pointer-events: none; position: relative; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-1ux14rm-container { flex: 1 0 0px; height: 1px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-2kfezo, .framer-v5RO4 .framer-ezmqhz, .framer-v5RO4 .framer-cjbdtu, .framer-v5RO4 .framer-1ogioif, .framer-v5RO4 .framer-mvaxtv { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; justify-content: space-between; left: 0px; overflow: hidden; padding: 0px; pointer-events: auto; position: absolute; right: 0px; top: 0px; z-index: 4; }",
    ".framer-v5RO4 .framer-fehaio, .framer-v5RO4 .framer-15w5y9d, .framer-v5RO4 .framer-1xwexj9, .framer-v5RO4 .framer-1vb7qve, .framer-v5RO4 .framer-y7h7a7, .framer-v5RO4 .framer-18acg4b, .framer-v5RO4 .framer-cj5f2o, .framer-v5RO4 .framer-ehe3zq, .framer-v5RO4 .framer-39ebki, .framer-v5RO4 .framer-1dbnirv { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-itvper, .framer-v5RO4 .framer-16fwn9a, .framer-v5RO4 .framer-xjd7jq { --border-bottom-width: 1px; --border-color: #222222; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; -webkit-backdrop-filter: blur(10px); align-content: center; align-items: center; backdrop-filter: blur(10px); background: linear-gradient(180deg, rgba(34, 38, 38, 0.5) 0%, rgb(10, 10, 10) 100%); border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 32px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-4rc1xo, .framer-v5RO4 .framer-19jnzu2, .framer-v5RO4 .framer-1a8gwub, .framer-v5RO4 .framer-f6gwbq, .framer-v5RO4 .framer-1o8ble1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 36px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-cg41k7, .framer-v5RO4 .framer-1tydgrq, .framer-v5RO4 .framer-1bjbsp1, .framer-v5RO4 .framer-18qrakr, .framer-v5RO4 .framer-2qt7e0 { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.13); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(255, 255, 255, 0.04); border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 12px; position: relative; width: 29%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-1vz1toh-container, .framer-v5RO4 .framer-15vsu08-container, .framer-v5RO4 .framer-1lridl8-container, .framer-v5RO4 .framer-46t9k-container, .framer-v5RO4 .framer-59wmj3-container { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 96px); position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1p82umi, .framer-v5RO4 .framer-2qbipp, .framer-v5RO4 .framer-1ujekkd, .framer-v5RO4 .framer-4cjvaf, .framer-v5RO4 .framer-1ysl0qr { flex: none; height: 100%; overflow: hidden; position: relative; width: 55%; }",
    ".framer-v5RO4 .framer-gs36vl, .framer-v5RO4 .framer-14fw04n, .framer-v5RO4 .framer-8iuw37 { -webkit-backdrop-filter: blur(10px); align-content: flex-start; align-items: flex-start; backdrop-filter: blur(10px); border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 32px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-x9ayjz, .framer-v5RO4 .framer-1729l83 { --border-bottom-width: 1px; --border-color: #222222; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background: linear-gradient(180deg, rgba(34, 38, 38, 0.5) 0%, rgb(10, 10, 10) 100%); border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 32px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-1df55jj { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 59%; }",
    ".framer-v5RO4 .framer-j8s7oy, .framer-v5RO4 .framer-ws7wpd { align-content: flex-start; align-items: flex-start; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 32px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }",
    ".framer-v5RO4 .framer-xup4s7 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 98%; }",
    ".framer-v5RO4 .framer-nz6yzv { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 60%; }",
    ".framer-v5RO4 .framer-17gxm2y { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 66%; }",
    ".framer-v5RO4 .framer-16z0fkp { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 65%; }",
    ".framer-v5RO4 .framer-19t6ke4 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 99%; }",
    ".framer-v5RO4 .framer-296afc { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 96%; }",
    ".framer-v5RO4 .framer-d603hh { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; justify-content: flex-start; left: 0px; overflow: hidden; padding: 80px; position: absolute; right: 0px; top: 40px; z-index: 0; }",
    ".framer-v5RO4 .framer-1w7sqzs { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 20px 0px 20px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1rp93rx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 77px; justify-content: space-between; max-width: 540px; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-ln9r4y { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-gyslt5, .framer-v5RO4 .framer-196e1lg, .framer-v5RO4 .framer-6nkcry, .framer-v5RO4 .framer-1e3x13l { align-content: center; align-items: center; aspect-ratio: 1 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: var(--framer-aspect-ratio-supported, 60px); justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 60px; }",
    ".framer-v5RO4 .framer-1gy80jk { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-end; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-zjlltz { align-content: center; align-items: center; aspect-ratio: 2.7 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: var(--framer-aspect-ratio-supported, 200px); justify-content: center; max-width: 540px; overflow: hidden; padding: 0px 20px 0px 20px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-5fbac1 { align-content: center; align-items: center; aspect-ratio: 2.5 / 1; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: var(--framer-aspect-ratio-supported, 200px); justify-content: center; max-width: 500px; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-1p58jvh-container, .framer-v5RO4 .framer-td4d2z-container, .framer-v5RO4 .framer-1ah1svo-container, .framer-v5RO4 .framer-1aw1jqi-container, .framer-v5RO4 .framer-reicb4-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }",
    ".framer-v5RO4 .framer-1vxuvrl { flex: none; height: 260px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-109pyf { flex: none; height: 265px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-b3huob { flex: none; height: 358px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-dip3ou { flex: none; height: 460px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-qzp4bm { flex: none; height: 558px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1820u0r { flex: none; height: 557px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-b2b7j4 { flex: none; height: 300px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1ig2zr0 { flex: none; height: 550px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1s8jgsv { flex: none; height: 306px; overflow: hidden; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-tqyowx { align-content: center; align-items: center; background-color: #0c0d0d; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-1jwjig9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 45px 90px 45px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-2yi1ly { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 63%; }",
    ".framer-v5RO4 .framer-1xn0cm6 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 76%; }",
    ".framer-v5RO4 .framer-p6ords, .framer-v5RO4 .framer-1pxtbqz { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 51%; }",
    ".framer-v5RO4 .framer-gnrtcx { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 69%; }",
    ".framer-v5RO4 .framer-1kjfxmz { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 26%; }",
    ".framer-v5RO4 .framer-1by9knj { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 90px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 140px 45px 90px 45px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-tz4w8l { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 54%; }",
    ".framer-v5RO4 .framer-134jxqa-container { flex: none; height: auto; position: relative; width: 50%; }",
    ".framer-v5RO4 .framer-1oz6b9w { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 60%; word-break: break-word; word-wrap: break-word; }",
    ".framer-v5RO4 .framer-q4853 { align-content: center; align-items: center; background-color: #0c0e0e; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-gqh8tw { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 144px; height: min-content; justify-content: flex-start; max-width: 1920px; overflow: hidden; padding: 144px 45px 24px 45px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-s77xa5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1kt6c6c { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.24); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 12px 24px 12px 24px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); z-index: 2; }",
    ".framer-v5RO4 .framer-1kivk59 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 63%; }",
    ".framer-v5RO4 .framer-1b3ge25 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-x8hrh1 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 2; }",
    ".framer-v5RO4 .framer-1px0x1d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 17px; height: min-content; justify-content: center; overflow: hidden; padding: 16px 0px 0px 0px; position: relative; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-1yz56dt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1g3x1ve { --border-bottom-width: 0px; --border-color: var(--token-3d248a77-c5e0-4475-b9d7-71b474a8c308, rgba(255, 255, 255, 0.15)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: #161818; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 45px; position: relative; width: 100%; z-index: 2; }",
    ".framer-v5RO4 .framer-1c8yyjz { aspect-ratio: 6.38 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 20px); position: relative; width: 125px; }",
    ".framer-v5RO4 .framer-1fb1i0g { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-9nad4r { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-1t1jinl { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; max-width: 1120px; overflow: hidden; padding: 0px; position: relative; width: 1px; }",
    ".framer-v5RO4 .framer-174jrwh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }",
    ".framer-v5RO4 .framer-aa9tbw { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-xehm0r { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }",
    ".framer-v5RO4 .framer-vpcoes, .framer-v5RO4 .framer-1duab7t { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; opacity: 0.6; overflow: hidden; padding: 4px; position: relative; text-decoration: none; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }",
    ".framer-v5RO4 .framer-w3jekv-container, .framer-v5RO4 .framer-1lonfr0-container { flex: none; height: 24px; position: relative; width: 24px; }",
    ".framer-v5RO4 .framer-1gf3ynp { background-color: var(--token-5970a3c6-0f13-482e-8fb6-b8cb7d627b04, rgba(216, 231, 242, 0.07)); flex: none; height: 1px; overflow: visible; position: relative; width: 100%; }",
    ".framer-v5RO4 .framer-ce16ki { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre; width: 100%; }",
    ".framer-v5RO4 .framer-1pn2xvn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 5; }",
    ...Pt,
    ...Ot,
    '.framer-v5RO4[data-border="true"]::after, .framer-v5RO4 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }',
    "@media (min-width: 1920px) and (max-width: 2159px) { .framer-v5RO4.framer-el3fak { width: 1920px; } .framer-v5RO4 .framer-47k835-container, .framer-v5RO4 .framer-13wmexr-container, .framer-v5RO4 .framer-q5xxbe-container, .framer-v5RO4 .framer-1k29pif-container { height: var(--framer-aspect-ratio-supported, 61px); } .framer-v5RO4 .framer-xmx843-container, .framer-v5RO4 .framer-1xh3vlj-container { height: var(--framer-aspect-ratio-supported, 68px); } .framer-v5RO4 .framer-impv2d { background: linear-gradient(180deg, var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313) 0%, rgb(12, 14, 14) 100%); } .framer-v5RO4 .framer-1dtd5oj { width: 90%; } .framer-v5RO4 .framer-kj70qe { width: 60%; } .framer-v5RO4 .framer-764yb8-container, .framer-v5RO4 .framer-l9qgxi-container, .framer-v5RO4 .framer-gvuq2p-container, .framer-v5RO4 .framer-qbmsaw-container { height: var(--framer-aspect-ratio-supported, 75px); } .framer-v5RO4 .framer-1vz1toh-container, .framer-v5RO4 .framer-15vsu08-container, .framer-v5RO4 .framer-1lridl8-container, .framer-v5RO4 .framer-46t9k-container, .framer-v5RO4 .framer-59wmj3-container { height: var(--framer-aspect-ratio-supported, 80px); } .framer-v5RO4 .framer-d603hh { top: 145px; }}",
    "@media (min-width: 1200px) and (max-width: 1919px) { .framer-v5RO4.framer-el3fak { width: 1200px; } .framer-v5RO4 .framer-hslbgn-container, .framer-v5RO4 .framer-1k5jg60-container { flex: 1 0 0px; width: 1px; } .framer-v5RO4 .framer-47k835-container, .framer-v5RO4 .framer-13wmexr-container, .framer-v5RO4 .framer-764yb8-container, .framer-v5RO4 .framer-l9qgxi-container, .framer-v5RO4 .framer-gvuq2p-container, .framer-v5RO4 .framer-qbmsaw-container, .framer-v5RO4 .framer-1vz1toh-container, .framer-v5RO4 .framer-15vsu08-container, .framer-v5RO4 .framer-1lridl8-container, .framer-v5RO4 .framer-46t9k-container, .framer-v5RO4 .framer-59wmj3-container, .framer-v5RO4 .framer-q5xxbe-container, .framer-v5RO4 .framer-1k29pif-container { height: var(--framer-aspect-ratio-supported, 200px); } .framer-v5RO4 .framer-xmx843-container, .framer-v5RO4 .framer-1xh3vlj-container { height: var(--framer-aspect-ratio-supported, 205px); } .framer-v5RO4 .framer-impv2d { background: linear-gradient(180deg, var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313) 0%, rgb(12, 14, 14) 100%); } .framer-v5RO4 .framer-kj70qe { width: 60%; } .framer-v5RO4 .framer-1sz95bu { height: 55.00000000000001vh; } .framer-v5RO4 .framer-gyslt5 { height: var(--framer-aspect-ratio-supported, 59px); } .framer-v5RO4 .framer-196e1lg, .framer-v5RO4 .framer-6nkcry, .framer-v5RO4 .framer-1e3x13l { height: var(--framer-aspect-ratio-supported, 40px); } .framer-v5RO4 .framer-zjlltz { height: var(--framer-aspect-ratio-supported, 74px); } .framer-v5RO4 .framer-5fbac1 { height: var(--framer-aspect-ratio-supported, 80px); }}",
    "@media (min-width: 1080px) and (max-width: 1199px) { .framer-v5RO4.framer-el3fak { width: 1080px; } .framer-v5RO4 .framer-hslbgn-container, .framer-v5RO4 .framer-1k5jg60-container { flex: 1 0 0px; width: 1px; } .framer-v5RO4 .framer-47k835-container, .framer-v5RO4 .framer-13wmexr-container, .framer-v5RO4 .framer-764yb8-container, .framer-v5RO4 .framer-l9qgxi-container, .framer-v5RO4 .framer-gvuq2p-container, .framer-v5RO4 .framer-qbmsaw-container, .framer-v5RO4 .framer-1vz1toh-container, .framer-v5RO4 .framer-15vsu08-container, .framer-v5RO4 .framer-1lridl8-container, .framer-v5RO4 .framer-46t9k-container, .framer-v5RO4 .framer-59wmj3-container, .framer-v5RO4 .framer-q5xxbe-container, .framer-v5RO4 .framer-1k29pif-container { height: var(--framer-aspect-ratio-supported, 200px); } .framer-v5RO4 .framer-xmx843-container, .framer-v5RO4 .framer-1xh3vlj-container { height: var(--framer-aspect-ratio-supported, 205px); } .framer-v5RO4 .framer-impv2d { background: linear-gradient(180deg, var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313) 0%, rgb(12, 14, 14) 100%); } .framer-v5RO4 .framer-kj70qe { width: 60%; } .framer-v5RO4 .framer-1sz95bu { height: 48vh; } .framer-v5RO4 .framer-gyslt5 { height: var(--framer-aspect-ratio-supported, 59px); } .framer-v5RO4 .framer-196e1lg, .framer-v5RO4 .framer-6nkcry, .framer-v5RO4 .framer-1e3x13l { height: var(--framer-aspect-ratio-supported, 40px); } .framer-v5RO4 .framer-zjlltz { height: var(--framer-aspect-ratio-supported, 74px); } .framer-v5RO4 .framer-5fbac1 { height: var(--framer-aspect-ratio-supported, 80px); }}",
    "@media (min-width: 810px) and (max-width: 1079px) { .framer-v5RO4.framer-el3fak { width: 810px; } .framer-v5RO4 .framer-113jrgr-container { bottom: unset; height: 82vh; } .framer-v5RO4 .framer-8gs3bt { padding: 144px 45px 144px 45px; } .framer-v5RO4 .framer-3snuva { flex: none; width: 16%; } .framer-v5RO4 .framer-10mgzjc { flex: none; width: 40%; } .framer-v5RO4 .framer-hslbgn-container, .framer-v5RO4 .framer-1k5jg60-container, .framer-v5RO4 .framer-1n31jok, .framer-v5RO4 .framer-zioi0a, .framer-v5RO4 .framer-1unl4ng, .framer-v5RO4 .framer-8xdfty, .framer-v5RO4 .framer-1f1msei, .framer-v5RO4 .framer-r25lrp { flex: 1 0 0px; width: 1px; } .framer-v5RO4 .framer-195lt8z, .framer-v5RO4 .framer-kdgkcl { flex-direction: column; height: min-content; } .framer-v5RO4 .framer-1ve2ozx, .framer-v5RO4 .framer-172xb6g { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex: none; flex-direction: column; height: min-content; width: 100%; } .framer-v5RO4 .framer-1a70i4s, .framer-v5RO4 .framer-1p62sho { flex: none; gap: unset; justify-content: space-between; width: 100%; } .framer-v5RO4 .framer-1dygpl1, .framer-v5RO4 .framer-mlrto8 { flex: 1 0 0px; gap: unset; justify-content: space-between; padding: 24px; width: 1px; } .framer-v5RO4 .framer-47k835-container, .framer-v5RO4 .framer-q5xxbe-container { height: var(--framer-aspect-ratio-supported, 191px); width: 40px; } .framer-v5RO4 .framer-a4at1d, .framer-v5RO4 .framer-1obt4c1, .framer-v5RO4 .framer-vz0gd, .framer-v5RO4 .framer-1s4ylug { white-space: pre-wrap; word-break: break-word; word-wrap: break-word; } .framer-v5RO4 .framer-9qiyqo, .framer-v5RO4 .framer-1a2l6hl, .framer-v5RO4 .framer-nkfpse, .framer-v5RO4 .framer-ysgxq6 { height: 1px; width: 100%; } .framer-v5RO4 .framer-17ajh7s, .framer-v5RO4 .framer-1475va1, .framer-v5RO4 .framer-1setn95, .framer-v5RO4 .framer-s573cr { flex: none; width: 100%; } .framer-v5RO4 .framer-1rkmx1f, .framer-v5RO4 .framer-12i3pzh, .framer-v5RO4 .framer-pzpclr, .framer-v5RO4 .framer-m30gkx { flex: 1 0 0px; padding: 24px; width: 1px; } .framer-v5RO4 .framer-13wmexr-container, .framer-v5RO4 .framer-1k29pif-container { height: var(--framer-aspect-ratio-supported, 150px); width: 40px; } .framer-v5RO4 .framer-e6ogns, .framer-v5RO4 .framer-5czgbq, .framer-v5RO4 .framer-19t6ke4, .framer-v5RO4 .framer-2yi1ly, .framer-v5RO4 .framer-1xn0cm6, .framer-v5RO4 .framer-p6ords, .framer-v5RO4 .framer-1pxtbqz, .framer-v5RO4 .framer-gnrtcx, .framer-v5RO4 .framer-1kjfxmz { white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; } .framer-v5RO4 .framer-xmx843-container, .framer-v5RO4 .framer-1xh3vlj-container { height: var(--framer-aspect-ratio-supported, 159px); width: 40px; } .framer-v5RO4 .framer-1aqeblf { background: linear-gradient(180deg, var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313) 0%, rgb(12, 14, 14) 100%); padding: 45px; } .framer-v5RO4 .framer-impv2d { min-height: unset; position: relative; top: unset; } .framer-v5RO4 .framer-kj70qe { width: 60%; } .framer-v5RO4 .framer-1wx93qx { aspect-ratio: unset; flex: none; height: 577px; width: 280px; } .framer-v5RO4 .framer-1sz95bu { height: 27vh; } .framer-v5RO4 .framer-1hznfhi { padding: 124px 0px 0px 0px; } .framer-v5RO4 .framer-pyh41r { --border-bottom-width: 1px; --border-color: var(--token-3d248a77-c5e0-4475-b9d7-71b474a8c308, rgba(255, 255, 255, 0.15)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; aspect-ratio: 1.3584905660377358 / 1; background-color: #161818; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex: none; height: var(--framer-aspect-ratio-supported, 147px); will-change: var(--framer-will-change-override, transform); } .framer-v5RO4 .framer-mvaxtv { background-color: var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313); bottom: 45px; height: min-content; top: unset; } .framer-v5RO4 .framer-39ebki { height: min-content; } .framer-v5RO4 .framer-1o8ble1 { flex-direction: row; } .framer-v5RO4 .framer-16z0fkp { flex: 1 0 0px; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; } .framer-v5RO4 .framer-2qt7e0 { width: 66px; } .framer-v5RO4 .framer-59wmj3-container { height: var(--framer-aspect-ratio-supported, 200px); } .framer-v5RO4 .framer-134jxqa-container, .framer-v5RO4 .framer-1oz6b9w { width: 100%; }}",
    "@media (max-width: 809px) { .framer-v5RO4.framer-el3fak { width: 390px; } .framer-v5RO4 .framer-113jrgr-container { bottom: unset; height: 90vh; } .framer-v5RO4 .framer-8gs3bt { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; justify-content: flex-end; padding: 145px 24px 72px 24px; } .framer-v5RO4 .framer-1pjzlou { flex: none; max-width: 420px; width: 100%; } .framer-v5RO4 .framer-4qrja6 { padding: 0px 24px 0px 0px; will-change: unset; } .framer-v5RO4 .framer-10mgzjc { align-content: flex-start; align-items: flex-start; flex: none; max-width: 390px; width: 100%; will-change: unset; } .framer-v5RO4 .framer-1vcjymv { width: 91%; } .framer-v5RO4 .framer-hslbgn-container, .framer-v5RO4 .framer-1k5jg60-container, .framer-v5RO4 .framer-1n31jok, .framer-v5RO4 .framer-zioi0a, .framer-v5RO4 .framer-12i3pzh, .framer-v5RO4 .framer-1unl4ng, .framer-v5RO4 .framer-8xdfty, .framer-v5RO4 .framer-1f1msei, .framer-v5RO4 .framer-m30gkx, .framer-v5RO4 .framer-r25lrp, .framer-v5RO4 .framer-a7o41b-container, .framer-v5RO4 .framer-1ve974b-container, .framer-v5RO4 .framer-vpcoes, .framer-v5RO4 .framer-1duab7t { flex: 1 0 0px; width: 1px; } .framer-v5RO4 .framer-qpqpjn, .framer-v5RO4 .framer-1jwjig9 { padding: 72px 24px 72px 24px; } .framer-v5RO4 .framer-195lt8z, .framer-v5RO4 .framer-fehaio, .framer-v5RO4 .framer-1xwexj9, .framer-v5RO4 .framer-y7h7a7, .framer-v5RO4 .framer-cj5f2o, .framer-v5RO4 .framer-39ebki, .framer-v5RO4 .framer-kdgkcl { height: min-content; } .framer-v5RO4 .framer-1ve2ozx, .framer-v5RO4 .framer-172xb6g { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex-direction: column; height: min-content; } .framer-v5RO4 .framer-1a70i4s, .framer-v5RO4 .framer-17ajh7s, .framer-v5RO4 .framer-1p62sho, .framer-v5RO4 .framer-1setn95 { flex: none; width: 100%; } .framer-v5RO4 .framer-1dygpl1, .framer-v5RO4 .framer-1rkmx1f, .framer-v5RO4 .framer-mlrto8, .framer-v5RO4 .framer-pzpclr { flex: 1 0 0px; padding: 16px; width: 1px; } .framer-v5RO4 .framer-47k835-container, .framer-v5RO4 .framer-q5xxbe-container { height: var(--framer-aspect-ratio-supported, 92px); width: 40px; } .framer-v5RO4 .framer-a4at1d, .framer-v5RO4 .framer-1obt4c1, .framer-v5RO4 .framer-vz0gd, .framer-v5RO4 .framer-1s4ylug, .framer-v5RO4 .framer-v0kleo, .framer-v5RO4 .framer-q173po, .framer-v5RO4 .framer-pzxgyz, .framer-v5RO4 .framer-1hw3gs9, .framer-v5RO4 .framer-15uucam, .framer-v5RO4 .framer-fa6ru4 { white-space: pre-wrap; word-break: break-word; word-wrap: break-word; } .framer-v5RO4 .framer-9qiyqo, .framer-v5RO4 .framer-1a2l6hl, .framer-v5RO4 .framer-nkfpse, .framer-v5RO4 .framer-ysgxq6 { height: 1px; width: 100%; } .framer-v5RO4 .framer-13wmexr-container, .framer-v5RO4 .framer-1k29pif-container { height: var(--framer-aspect-ratio-supported, 73px); width: 40px; } .framer-v5RO4 .framer-e6ogns, .framer-v5RO4 .framer-5czgbq, .framer-v5RO4 .framer-19t6ke4, .framer-v5RO4 .framer-2yi1ly, .framer-v5RO4 .framer-1xn0cm6, .framer-v5RO4 .framer-p6ords, .framer-v5RO4 .framer-1pxtbqz, .framer-v5RO4 .framer-gnrtcx, .framer-v5RO4 .framer-1kjfxmz { white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; } .framer-v5RO4 .framer-1475va1, .framer-v5RO4 .framer-s573cr { flex: none; padding: 16px; width: 100%; } .framer-v5RO4 .framer-xmx843-container, .framer-v5RO4 .framer-1xh3vlj-container { height: var(--framer-aspect-ratio-supported, 66px); width: 40px; } .framer-v5RO4 .framer-1aqeblf { background: linear-gradient(180deg, var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313) 0%, rgb(12, 14, 14) 100%); gap: 48px; padding: 24px 24px 96px 24px; } .framer-v5RO4 .framer-impv2d { min-height: unset; padding: 0px; position: relative; top: unset; } .framer-v5RO4 .framer-kj70qe, .framer-v5RO4 .framer-1a30e3a, .framer-v5RO4 .framer-tz4w8l, .framer-v5RO4 .framer-134jxqa-container, .framer-v5RO4 .framer-1oz6b9w, .framer-v5RO4 .framer-1kivk59 { width: 100%; } .framer-v5RO4 .framer-1wx93qx { aspect-ratio: unset; flex: none; height: 457px; width: 280px; } .framer-v5RO4 .framer-1yc5b5q { padding: 24px 0px 0px 0px; } .framer-v5RO4 .framer-1sz95bu { height: 17vh; } .framer-v5RO4 .framer-1g2jcom { padding: 72px 24px 0px 24px; } .framer-v5RO4 .framer-1hznfhi { padding: 120px 0px 0px 0px; } .framer-v5RO4 .framer-pyh41r { --border-bottom-width: 1px; --border-color: var(--token-3d248a77-c5e0-4475-b9d7-71b474a8c308, rgba(255, 255, 255, 0.15)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; aspect-ratio: 1 / 1; background: linear-gradient(180deg, #161818 0%, rgb(0, 0, 0) 100%); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex: none; height: var(--framer-aspect-ratio-supported, 200px); will-change: var(--framer-will-change-override, transform); } .framer-v5RO4 .framer-2kfezo, .framer-v5RO4 .framer-ezmqhz, .framer-v5RO4 .framer-cjbdtu, .framer-v5RO4 .framer-1ogioif, .framer-v5RO4 .framer-mvaxtv { height: min-content; top: unset; } .framer-v5RO4 .framer-itvper, .framer-v5RO4 .framer-x9ayjz, .framer-v5RO4 .framer-1729l83, .framer-v5RO4 .framer-16fwn9a { background: linear-gradient(180deg, var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313) 0%, rgb(10, 10, 10) 100%); padding: 16px; } .framer-v5RO4 .framer-4rc1xo, .framer-v5RO4 .framer-19jnzu2, .framer-v5RO4 .framer-f6gwbq, .framer-v5RO4 .framer-1o8ble1 { flex-direction: row; } .framer-v5RO4 .framer-1r3fpww, .framer-v5RO4 .framer-1df55jj, .framer-v5RO4 .framer-nz6yzv, .framer-v5RO4 .framer-16z0fkp { flex: 1 0 0px; order: 0; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; } .framer-v5RO4 .framer-cg41k7, .framer-v5RO4 .framer-1tydgrq, .framer-v5RO4 .framer-1bjbsp1, .framer-v5RO4 .framer-2qt7e0 { order: 1; padding: 8px; width: 48px; } .framer-v5RO4 .framer-1vz1toh-container, .framer-v5RO4 .framer-15vsu08-container, .framer-v5RO4 .framer-1lridl8-container, .framer-v5RO4 .framer-46t9k-container, .framer-v5RO4 .framer-59wmj3-container { height: var(--framer-aspect-ratio-supported, 200px); } .framer-v5RO4 .framer-1a8gwub { flex-direction: row; justify-content: flex-start; } .framer-v5RO4 .framer-17gxm2y, .framer-v5RO4 .framer-1b3ge25 { flex: 1 0 0px; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; } .framer-v5RO4 .framer-18qrakr { width: 48px; } .framer-v5RO4 .framer-xjd7jq, .framer-v5RO4 .framer-1g3x1ve { padding: 16px; } .framer-v5RO4 .framer-1by9knj { padding: 72px 12px 72px 12px; } .framer-v5RO4 .framer-gqh8tw { padding: 72px 24px 24px 24px; } .framer-v5RO4 .framer-9nad4r { flex-direction: column; gap: 63px; justify-content: flex-start; } .framer-v5RO4 .framer-1t1jinl { align-content: center; align-items: center; flex: none; gap: 50px; order: 0; width: 100%; } .framer-v5RO4 .framer-174jrwh { gap: unset; justify-content: space-between; width: 100%; } .framer-v5RO4 .framer-xehm0r { order: 1; width: 100%; }}",
  ],
  vr = Fe(vn, wn, "framer-v5RO4"),
  sl = vr;
vr.displayName = "Page";
vr.defaultProps = { height: 13454.5, width: 2160 };
Ee(
  vr,
  [
    {
      explicitInter: !0,
      fonts: [
        {
          family: "Poppins",
          source: "fontshare",
          style: "normal",
          url: "https://framerusercontent.com/third-party-assets/fontshare/wf/NC2MP33RO4WQTSTEEAWBJLAEXNCNEQVF/7F4U3COKLHQH4WUH3AXPC7N4UELEWJQN/JMWNCAGBH3TLANIVQPVABVAVNV5QERTH.woff2",
          weight: "400",
        },
        {
          family: "Teodor TRIAL Light Italic",
          source: "custom",
          url: "https://framerusercontent.com/assets/CBggf3e10aoW0ovrsOahp6DlNnE.woff2",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/2uIBiALfCHVpWbHqRMZutfT7giU.woff2",
          weight: "400",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/Zwfz6xbVe5pmcWRJRgBDHnMkOkI.woff2",
          weight: "400",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/U9LaDDmbRhzX3sB8g8glTy5feTE.woff2",
          weight: "400",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/tVew2LzXJ1t7QfxP1gdTIdj2o0g.woff2",
          weight: "400",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/DF7bjCRmStYPqSb945lAlMfCCVQ.woff2",
          weight: "400",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/nCpxWS6DaPlPe0lHzStXAPCo3lw.woff2",
          weight: "400",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/vebZUMjGyKkYsfcY73iwWTzLNag.woff2",
          weight: "400",
        },
        {
          family: "Poppins",
          source: "fontshare",
          style: "normal",
          url: "https://framerusercontent.com/third-party-assets/fontshare/wf/K4RHKGAGLQZBXEZQT2O2AGSLKJF2E4YC/JRUTXNFPWLFGIEVSSEYOW7EP7TYM3V6A/UCDYLFFGLZRGCFY5GYDYM5LDB52BAR5M.woff2",
          weight: "500",
        },
        {
          family: "Proxima Nova Semibold",
          source: "custom",
          url: "https://framerusercontent.com/assets/9EZc3EqUJDN5eHJ3N5et42JcFk.woff2",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/I11LrmuBDQZweplJ62KkVsklU5Y.woff2",
          weight: "700",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/UjFZPDy3qGuDktQM4q9CxhKfIa8.woff2",
          weight: "700",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/8exwVHJy2DhJ4N5prYlVMrEKmQ.woff2",
          weight: "700",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/UTeedEK21hO5jDxEUldzdScUqpg.woff2",
          weight: "700",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/Ig8B8nzy11hzIWEIYnkg91sofjo.woff2",
          weight: "700",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/n9CXKI3tsmCPeC6MCT9NziShSuQ.woff2",
          weight: "700",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/qctQFoJqJ9aIbRSIp0AhCQpFxn8.woff2",
          weight: "700",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2",
          weight: "600",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2",
          weight: "600",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/teGhWnhH3bCqefKGsIsqFy3hK8.woff2",
          weight: "600",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2",
          weight: "600",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2",
          weight: "600",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/dHHUz45rhM2KCQpj9zttNVlibk.woff2",
          weight: "600",
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2",
          weight: "600",
        },
        {
          family: "Fragment Mono",
          source: "google",
          style: "normal",
          url: "https://fonts.gstatic.com/s/fragmentmono/v5/4iCr6K5wfMRRjxp0DA6-2CLnN4FNh4UI_1U.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2",
          weight: "500",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2",
          weight: "500",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2",
          weight: "500",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2",
          weight: "500",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2",
          weight: "500",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/d3tHnaQIAeqiE5hGcRw4mmgWYU.woff2",
          weight: "500",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2",
          weight: "500",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/vQyevYAyHtARFwPqUzQGpnDs.woff2",
          weight: "400",
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2",
          weight: "400",
        },
      ],
    },
    ...en,
    ...rn,
    ...tn,
    ...an,
    ...nn,
    ...on,
    ...sn,
    ...ln,
    ...cn,
    ...mn,
    ...Ir(At),
    ...Ir(Ut),
  ],
  { supportsExplicitInterCodegen: !0 }
);
var ll = {
  exports: {
    default: {
      type: "reactComponent",
      name: "FramerCxI6P2w7V",
      slots: [],
      annotations: {
        framerContractVersion: "1",
        framerScrollSections:
          '{"We_nhaeS5":{"pattern":":We_nhaeS5","name":""},"jl28dRtSV":{"pattern":":jl28dRtSV","name":"trigger-2"},"YXuO6pSqf":{"pattern":":YXuO6pSqf","name":"trigger-3"},"kI65K1H_T":{"pattern":":kI65K1H_T","name":"trigger-4"},"ttH8VTrcN":{"pattern":":ttH8VTrcN","name":"trigger-5"},"I2U6Z8cgg":{"pattern":":I2U6Z8cgg","name":"trigger-6"},"AuLRDAYZc":{"pattern":":AuLRDAYZc","name":"trigger-7"},"PZEAe0UZw":{"pattern":":PZEAe0UZw","name":"trigger-8"},"tridU3Nvt":{"pattern":":tridU3Nvt","name":"Fantastic-stack"},"KmDMKExpb":{"pattern":":KmDMKExpb","name":"exit"},"e0S6OV6cB":{"pattern":":e0S6OV6cB","name":"applications"},"cKsgwc8JZ":{"pattern":":cKsgwc8JZ","name":"exit2"},"RCBqaFQ_8":{"pattern":":RCBqaFQ_8","name":"entry2"},"aePH_PGZ6":{"pattern":":aePH_PGZ6","name":"exit3"},"rTWLi7xEg":{"pattern":":rTWLi7xEg","name":"entry-3"},"kAKFIZgVg":{"pattern":":kAKFIZgVg","name":"exit4"},"o9CsaJOBu":{"pattern":":o9CsaJOBu","name":"entry4"},"JW6mpRuXc":{"pattern":":JW6mpRuXc","name":"stat2"}}',
        framerIntrinsicWidth: "2160",
        framerDisplayContentsDiv: "false",
        framerImmutableVariables: "true",
        framerIntrinsicHeight: "13454.5",
        framerResponsiveScreen: "",
        framerColorSyntax: "true",
        framerAutoSizeImages: "true",
        framerCanvasComponentVariantDetails:
          '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"qG46nI6kt":{"layout":["fixed","auto"]},"GNZ1ceztv":{"layout":["fixed","auto"]},"AC1AeZZFw":{"layout":["fixed","auto"]},"vfXmh6fM_":{"layout":["fixed","auto"]},"H3LOnuSm8":{"layout":["fixed","auto"]}}}',
        framerComponentViewportWidth: "true",
        framerAcceptsLayoutTemplate: "true",
      },
    },
    Props: { type: "tsType", annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" },
  },
};
export { ll as __FramerMetadata__, sl as default };
//# sourceMappingURL=5tyx8w0QL8yGaqPOfChAiSpydK0wnMbdzX_ZTDRXubA.B5ZH64SW.mjs.map
