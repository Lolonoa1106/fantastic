import { a as T } from "./chunk-6EXR2XKY.mjs";
import {
  A as ce,
  Aa as N,
  B as Z,
  C as z,
  Ca as Pe,
  E as me,
  F as le,
  G as P,
  H as fe,
  I as pe,
  J as ue,
  K as J,
  M as K,
  N as he,
  O as ye,
  P as ge,
  R as ve,
  S as xe,
  U as V,
  V as we,
  X as F,
  Y as be,
  c as oe,
  da as Ve,
  e as x,
  ea as k,
  f as q,
  fa as ke,
  ga as H,
  h as ie,
  ha as Ie,
  ia as Ce,
  j as se,
  ka as Te,
  l as _,
  m as de,
  ma as Re,
  n as j,
  oa as Be,
  pa as qe,
  q as r,
  qa as _e,
  r as g,
  t as M,
  ta as je,
  u as D,
  v as h,
  ya as De,
  za as W,
} from "./chunk-YQF4XZU7.mjs";
import "./chunk-HZL4YIMB.mjs";
import { c as i } from "./chunk-A3IIQ6X3.mjs";
var Je = "default" in Z ? ce : Z,
  Q = {},
  Fe = Je;
Q.createRoot = Fe.createRoot;
Q.hydrateRoot = Fe.hydrateRoot;
var He = Q.createRoot,
  We = Q.hydrateRoot;
var Ge = N(T),
  Xe = ["ddnImIUxs", "BWgOkQX6p", "yKJftTQW7", "GM8Uuya2T"],
  Ae = "framer-YVVx3",
  $e = {
    BWgOkQX6p: "framer-v-1grzjvy",
    ddnImIUxs: "framer-v-6gtqqw",
    GM8Uuya2T: "framer-v-17nxcmu",
    yKJftTQW7: "framer-v-k1vvqg",
  };
function y(t, ...n) {
  let a = {};
  return n?.forEach((e) => e && Object.assign(a, t[e])), a;
}
var et = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" },
  A = { delay: 0, duration: 0.6, ease: [0.44, 0, 0.56, 1], type: "tween" },
  tt = ({ value: t, children: n }) => {
    let a = se(M),
      e = t ?? a.transition,
      d = de(() => ({ ...a, transition: e }), [JSON.stringify(e)]);
    return r(M.Provider, { value: d, children: n });
  },
  rt = h.create(oe),
  at = {
    "Phone - closed": "BWgOkQX6p",
    "Phone - open": "yKJftTQW7",
    "Variant 4": "GM8Uuya2T",
    Desktop: "ddnImIUxs",
  },
  nt = ({ height: t, id: n, width: a, ...e }) => ({
    ...e,
    variant: at[e.variant] ?? e.variant ?? "ddnImIUxs",
  }),
  ot = (t, n) =>
    t.layoutDependency ? n.join("-") + t.layoutDependency : n.join("-"),
  it = q(function (t, n) {
    let a = j(null),
      e = n ?? a,
      d = _(),
      { activeLocale: l, setLocale: f } = P(),
      o = Ve(),
      { style: w, className: s, layoutId: C, variant: v, ...b } = nt(t),
      {
        baseVariant: c,
        classNames: B,
        clearLoadingGesture: O,
        gestureHandlers: p,
        gestureVariant: m,
        isLoading: bt,
        setGestureState: Vt,
        setVariant: L,
        variants: re,
      } = je({
        cycleOrder: Xe,
        defaultVariant: "ddnImIUxs",
        ref: e,
        variant: v,
        variantClassNames: $e,
      }),
      u = ot(t, re),
      { activeVariantCallback: S, delay: kt } = Be(c),
      ae = S(async (...ne) => {
        L("yKJftTQW7");
      }),
      Ee = S(async (...ne) => {
        L("BWgOkQX6p");
      }),
      E = S(async (...ne) => {
        L("BWgOkQX6p");
      }),
      Me = V(Ae, ...[]),
      Ze = () => !!["BWgOkQX6p", "yKJftTQW7", "GM8Uuya2T"].includes(c),
      ze = () => !["BWgOkQX6p", "GM8Uuya2T"].includes(c);
    return r(D, {
      id: C ?? d,
      children: r(rt, {
        animate: re,
        initial: !1,
        children: r(tt, {
          value: et,
          ...y(
            {
              BWgOkQX6p: { value: A },
              GM8Uuya2T: { value: A },
              yKJftTQW7: { value: A },
            },
            c,
            m
          ),
          children: r(h.nav, {
            ...b,
            ...p,
            className: V(Me, "framer-6gtqqw", s, B),
            "data-framer-name": "Desktop",
            layoutDependency: u,
            layoutId: "ddnImIUxs",
            ref: e,
            style: {
              "--border-bottom-width": "0px",
              "--border-color": "rgba(0, 0, 0, 0)",
              "--border-left-width": "0px",
              "--border-right-width": "0px",
              "--border-style": "solid",
              "--border-top-width": "0px",
              backgroundColor: "rgba(0, 0, 0, 0)",
              ...w,
            },
            variants: {
              BWgOkQX6p: { backgroundColor: "rgba(0, 0, 0, 0)" },
              GM8Uuya2T: {
                "--border-bottom-width": "0px",
                "--border-left-width": "0px",
                "--border-right-width": "0px",
                "--border-top-width": "0px",
                backgroundColor:
                  "var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, rgb(17, 19, 19))",
              },
              yKJftTQW7: {
                "--border-bottom-width": "1px",
                "--border-color": "rgb(31, 31, 31)",
                "--border-left-width": "1px",
                "--border-right-width": "0px",
                "--border-style": "solid",
                "--border-top-width": "0px",
                backgroundColor:
                  "var(--token-be85bbc4-4af2-4c87-a7bb-dbec1a8e6bf6, rgb(0, 0, 0))",
              },
            },
            ...y(
              {
                BWgOkQX6p: { "data-framer-name": "Phone - closed" },
                GM8Uuya2T: { "data-framer-name": "Variant 4" },
                yKJftTQW7: {
                  "data-border": !0,
                  "data-framer-name": "Phone - open",
                },
              },
              c,
              m
            ),
            children: g(h.div, {
              className: "framer-191jl56",
              "data-framer-name": "Navbar Content",
              layoutDependency: u,
              layoutId: "oDokFGxh9",
              children: [
                g(h.div, {
                  className: "framer-aoekt1",
                  "data-framer-name": "Logo and Icon",
                  layoutDependency: u,
                  layoutId: "YgEjLOqqJ",
                  children: [
                    Ze() &&
                      g(h.div, {
                        className: "framer-1mlw93f",
                        "data-framer-name": "Icon",
                        layoutDependency: u,
                        layoutId: "EuiJwGjY3",
                        ...y(
                          {
                            BWgOkQX6p: { "data-highlight": !0, onTap: ae },
                            GM8Uuya2T: { "data-highlight": !0, onTap: ae },
                            yKJftTQW7: { "data-highlight": !0, onTap: Ee },
                          },
                          c,
                          m
                        ),
                        children: [
                          r(h.div, {
                            className: "framer-s59a8v",
                            "data-framer-name": "Bottom",
                            layoutDependency: u,
                            layoutId: "Cc4EZ9asC",
                            style: {
                              backgroundColor: "rgb(153, 153, 153)",
                              borderBottomLeftRadius: 10,
                              borderBottomRightRadius: 10,
                              borderTopLeftRadius: 10,
                              borderTopRightRadius: 10,
                              rotate: 0,
                            },
                            variants: {
                              GM8Uuya2T: { rotate: 0 },
                              yKJftTQW7: { rotate: -45 },
                            },
                          }),
                          r(h.div, {
                            className: "framer-xtyqro",
                            "data-framer-name": "Top",
                            layoutDependency: u,
                            layoutId: "XnWHJdobU",
                            style: {
                              backgroundColor: "rgb(153, 153, 153)",
                              borderBottomLeftRadius: 10,
                              borderBottomRightRadius: 10,
                              borderTopLeftRadius: 10,
                              borderTopRightRadius: 10,
                              rotate: 0,
                            },
                            variants: {
                              GM8Uuya2T: { rotate: 0 },
                              yKJftTQW7: { rotate: 45 },
                            },
                          }),
                        ],
                      }),
                    r(De, {
                      className: "framer-1gevg3o",
                      "data-framer-name": "Fantastic desktop_logo",
                      fill: "black",
                      intrinsicHeight: 50,
                      intrinsicWidth: 319,
                      layoutDependency: u,
                      layoutId: "u8mHz0ktE",
                      svg: '<svg width="319" height="50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M77.976 48.085c11.929 0 18.413-4.514 18.413-12.626 0-6.832-4.894-11.04-14.743-12.688l-6.85-1.098c-5.078-.793-7.403-2.257-7.403-5.49 0-2.989 3.487-5.367 9.788-5.367h.978c6.362 0 10.461 2.561 11.134 7.136h7.098a.746.746 0 0 0 .747-.853C95.913 9.064 89.019 4.167 77.67 4.167c-12.48 0-17.862 6.039-17.862 12.382 0 7.503 4.22 10.797 13.825 12.444l6.668 1.098c6.117.976 8.502 2.806 8.502 5.734 0 3.294-2.997 5.612-10.399 5.612h-.979c-7.218 0-11.806-2.684-12.05-8.052h-7.166a.75.75 0 0 0-.755.793c.581 9.234 8.266 13.907 20.522 13.907Zm42.5-.609v-5.323a.775.775 0 0 0-.772-.777h-5.182c-1.835 0-2.447-.61-2.447-2.44V22.893h7.558a.775.775 0 0 0 .772-.777v-4.164h-8.33V7.872a.775.775 0 0 0-.772-.777h-6.446v10.857h-6.814a.775.775 0 0 0-.772.778v4.163h7.586v17.873c0 4.27 2.385 6.71 7.402 6.71h8.217Zm15.389.609c5.75 0 9.848-2.683 11.256-5.428 0 .267.093 2.594.322 4.192.053.366.37.627.738.627h6.097c-.245-2.135-.428-4.88-.428-6.71v-12.81c0-6.77-5.261-11.59-15.11-11.59-7.721 0-13.238 3.736-14.304 8.965-.092.453.268.856.728.856h6.48c.367-2.562 3.058-3.965 6.668-3.965h.979c4.71 0 7.524 1.83 7.524 5.368v.793l-10.95.732c-6.974.427-12.418 3.172-12.418 9.943 0 5.246 4.404 9.027 12.418 9.027Zm.611-5.855c-4.098 0-5.75-1.464-5.75-3.782 0-2.257 1.835-3.782 7.096-4.148l8.993-.55v2.136c0 4.392-4.955 6.344-9.482 6.344h-.857Zm27.207 5.246V32.104c0-5.917 4.588-9.882 9.421-9.882h.857c4.71 0 6.851 3.355 6.851 8.174v16.302c0 .43.346.778.772.778h6.446V28.932c0-7.259-4.465-12.566-13.091-12.566-5.75 0-9.237 2.501-11.256 5.307v-3.92a.774.774 0 0 0-.772-.777h-6.446v29.722c0 .43.346.778.772.778h6.446Zm43.376.609c4.772 0 9.238-1.83 11.501-4.697v4.088h6.446a.774.774 0 0 0 .772-.778V4.777h-6.446a.775.775 0 0 0-.772.777v15.692c-1.958-2.684-6.117-4.88-11.623-4.88-9.115 0-16.15 5.43-16.15 15.86 0 9.882 6.974 15.86 16.272 15.86Zm.551-5.855c-5.567 0-9.543-3.538-9.543-10.004 0-6.466 3.976-10.004 9.543-10.004h.856c5.69 0 10.094 3.538 10.094 10.004 0 6.466-4.404 10.004-10.094 10.004h-.856Zm33.916 5.855c5.75 0 9.849-2.683 11.256-5.428 0 .267.094 2.594.323 4.192.052.366.37.627.737.627h6.097c-.245-2.135-.428-4.88-.428-6.71v-12.81c0-6.77-5.261-11.59-15.11-11.59-7.721 0-13.238 3.736-14.304 8.965-.092.453.268.856.728.856h6.48c.367-2.562 3.059-3.965 6.668-3.965h.979c4.71 0 7.524 1.83 7.524 5.368v.793l-10.95.732c-6.973.427-12.418 3.172-12.418 9.943 0 5.246 4.404 9.027 12.418 9.027Zm.612-5.855c-4.099 0-5.75-1.464-5.75-3.782 0-2.257 1.835-3.782 7.096-4.148l8.992-.55v2.136c0 4.392-4.955 6.344-9.482 6.344h-.856Zm28.481 5.246V32.165c0-5.673 2.937-8.6 8.136-8.6h5.506v-6.589h-5.078c-5.016 0-7.402 2.013-8.87 6.04v-5.262a.774.774 0 0 0-.772-.778h-6.14v29.722c0 .43.346.778.772.778h6.446Zm29.475.609c4.772 0 9.237-1.83 11.5-4.697v4.088h6.447a.775.775 0 0 0 .772-.778V4.777h-6.446a.775.775 0 0 0-.773.777v15.692c-1.957-2.684-6.117-4.88-11.622-4.88-9.115 0-16.15 5.43-16.15 15.86 0 9.882 6.974 15.86 16.272 15.86Zm.551-5.855c-5.567 0-9.543-3.538-9.543-10.004 0-6.466 3.976-10.004 9.543-10.004h.856c5.689 0 10.093 3.538 10.093 10.004 0 6.466-4.404 10.004-10.093 10.004h-.856Z" fill="#fff"/><path d="M26.988 45.542a2.554 2.554 0 0 1-2.564 2.543H0v-2.553L.068 23.92a2.554 2.554 0 0 1 2.564-2.544h24.356v24.166Zm-5.127-2.544V26.464H5.196v16.534H21.86Zm8.979-41.72c1.34 0 2.44 1.046 2.536 2.372l.007.192v27.775c0 1.417-1.139 1.079-2.543 1.079a2.552 2.552 0 0 1-2.537-2.373l-.007-.191V2.372c0-1.417 1.14-1.094 2.544-1.094Z" fill="#CF0"/><path d="M41.455 5.417a2.553 2.553 0 0 1 .307 3.46l-.122.147s-9.033 10.549-9.977 11.604c-.945 1.055-1.568.044-2.614-.893a2.553 2.553 0 0 1-.308-3.46l.123-.147S37.886 5.59 38.83 4.535c.944-1.055 1.577-.055 2.624.882Z" fill="#CF0"/><path d="M19.636 5.976a2.552 2.552 0 0 1 3.47-.146l.141.129 19.808 19.47c1.01.993-.03 1.568-1.014 2.57a2.552 2.552 0 0 1-3.47.146l-.142-.13L18.633 8.558c-1.01-.993.018-1.58 1.003-2.581Z" fill="#CF0"/><path d="M15.131 16.862a2.552 2.552 0 0 1 2.393-2.517l.191-.006 27.772.223c1.416.011 1.07 1.147 1.058 2.552a2.552 2.552 0 0 1-2.393 2.518l-.191.005-27.757-.222c-1.416-.012-1.084-1.148-1.073-2.553Z" fill="#CF0"/></svg>',
                      withExternalLayout: !0,
                    }),
                  ],
                }),
                ze() &&
                  g(h.div, {
                    className: "framer-13hy0up",
                    "data-framer-name": "Links",
                    layoutDependency: u,
                    layoutId: "BQefTCwuk",
                    children: [
                      r(k, {
                        height: 46,
                        y:
                          (o?.y || 0) +
                          (24 + ((o?.height || 94.5) - 48 - 46) / 2) +
                          0 +
                          0,
                        ...y(
                          {
                            yKJftTQW7: {
                              width: `calc(${o?.width || "100vw"} - 48px)`,
                              y:
                                (o?.y || 0) +
                                16 +
                                (((o?.height || 200) - 64 - 262) / 2 + 0 + 0) +
                                0 +
                                92 +
                                0 +
                                0,
                            },
                          },
                          c,
                          m
                        ),
                        children: r(H, {
                          className: "framer-1wszgx5-container",
                          "data-framer-name": "Docs Button",
                          layoutDependency: u,
                          layoutId: "dVyVr3h9O-container",
                          name: "Docs Button",
                          nodeId: "dVyVr3h9O",
                          rendersWithMotion: !0,
                          scopeId: "dbRHj9Js0",
                          children: r(T, {
                            height: "100%",
                            id: "dVyVr3h9O",
                            layoutId: "dVyVr3h9O",
                            name: "Docs Button",
                            variant: "a5T9vblTP",
                            width: "100%",
                            y_FE1ngpF: "https://docs.Fantasticweb3.com",
                            yeUaVaHcq: "Docs",
                            ...y(
                              {
                                yKJftTQW7: {
                                  style: { width: "100%" },
                                  W75yJwqQ1: E,
                                },
                              },
                              c,
                              m
                            ),
                          }),
                        }),
                      }),
                      r(k, {
                        height: 46,
                        y:
                          (o?.y || 0) +
                          (24 + ((o?.height || 94.5) - 48 - 46) / 2) +
                          0 +
                          0,
                        ...y(
                          {
                            yKJftTQW7: {
                              width: `calc(${o?.width || "100vw"} - 48px)`,
                              y:
                                (o?.y || 0) +
                                16 +
                                (((o?.height || 200) - 64 - 262) / 2 + 0 + 0) +
                                0 +
                                92 +
                                0 +
                                62,
                            },
                          },
                          c,
                          m
                        ),
                        children: r(H, {
                          className: "framer-dydjqu-container",
                          "data-framer-name": "Docs Button",
                          layoutDependency: u,
                          layoutId: "sXVQ6j8NR-container",
                          name: "Docs Button",
                          nodeId: "sXVQ6j8NR",
                          rendersWithMotion: !0,
                          scopeId: "dbRHj9Js0",
                          children: r(T, {
                            height: "100%",
                            id: "sXVQ6j8NR",
                            layoutId: "sXVQ6j8NR",
                            name: "Docs Button",
                            variant: "zt4R9B6vU",
                            width: "100%",
                            y_FE1ngpF:
                              "https://Fantastic-testnet.explorer.alchemy.com/",
                            yeUaVaHcq: "Testnet",
                            ...y(
                              {
                                yKJftTQW7: {
                                  style: { width: "100%" },
                                  W75yJwqQ1: E,
                                },
                              },
                              c,
                              m
                            ),
                          }),
                        }),
                      }),
                      r(k, {
                        height: 46,
                        y:
                          (o?.y || 0) +
                          (24 + ((o?.height || 94.5) - 48 - 46) / 2) +
                          0 +
                          0,
                        ...y(
                          {
                            yKJftTQW7: {
                              width: `calc(${o?.width || "100vw"} - 48px)`,
                              y:
                                (o?.y || 0) +
                                16 +
                                (((o?.height || 200) - 64 - 262) / 2 + 0 + 0) +
                                0 +
                                92 +
                                0 +
                                124,
                            },
                          },
                          c,
                          m
                        ),
                        children: r(H, {
                          className: "framer-jyiy2d-container",
                          "data-framer-name": "CTA Button",
                          layoutDependency: u,
                          layoutId: "HS0pnqDx9-container",
                          name: "CTA Button",
                          nodeId: "HS0pnqDx9",
                          rendersWithMotion: !0,
                          scopeId: "dbRHj9Js0",
                          children: r(T, {
                            height: "100%",
                            id: "HS0pnqDx9",
                            layoutId: "HS0pnqDx9",
                            name: "CTA Button",
                            variant: "xs4skEaAn",
                            width: "100%",
                            y_FE1ngpF: "https://testnet.Fantasticweb3.com",
                            yeUaVaHcq: "Launch App",
                            ...y(
                              {
                                yKJftTQW7: {
                                  style: { width: "100%" },
                                  W75yJwqQ1: E,
                                },
                              },
                              c,
                              m
                            ),
                          }),
                        }),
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
  st = [
    "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
    ".framer-YVVx3.framer-1nspluz, .framer-YVVx3 .framer-1nspluz { display: block; }",
    ".framer-YVVx3.framer-6gtqqw { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 24px 45px 24px 45px; position: relative; width: 1200px; }",
    ".framer-YVVx3 .framer-191jl56 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }",
    ".framer-YVVx3 .framer-aoekt1 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 1px; }",
    ".framer-YVVx3 .framer-1mlw93f { flex: none; height: 44px; overflow: hidden; position: relative; width: 44px; }",
    ".framer-YVVx3 .framer-s59a8v { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(62.50000000000002% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }",
    ".framer-YVVx3 .framer-xtyqro { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(37.50000000000002% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }",
    ".framer-YVVx3 .framer-1gevg3o { aspect-ratio: 6.38 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 20px); position: relative; width: 125px; }",
    ".framer-YVVx3 .framer-13hy0up { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }",
    ".framer-YVVx3 .framer-1wszgx5-container, .framer-YVVx3 .framer-dydjqu-container, .framer-YVVx3 .framer-jyiy2d-container { flex: none; height: auto; position: relative; width: auto; }",
    ".framer-YVVx3.framer-v-1grzjvy.framer-6gtqqw, .framer-YVVx3.framer-v-17nxcmu.framer-6gtqqw { flex-direction: column; gap: 24px; justify-content: flex-start; padding: 16px 24px 16px 24px; width: 340px; }",
    ".framer-YVVx3.framer-v-1grzjvy .framer-191jl56, .framer-YVVx3.framer-v-k1vvqg .framer-aoekt1, .framer-YVVx3.framer-v-17nxcmu .framer-191jl56 { flex: none; width: 100%; }",
    ".framer-YVVx3.framer-v-1grzjvy .framer-1mlw93f, .framer-YVVx3.framer-v-k1vvqg .framer-1mlw93f, .framer-YVVx3.framer-v-17nxcmu .framer-1mlw93f { cursor: pointer; order: 1; }",
    ".framer-YVVx3.framer-v-1grzjvy .framer-1gevg3o, .framer-YVVx3.framer-v-k1vvqg .framer-1gevg3o, .framer-YVVx3.framer-v-17nxcmu .framer-1gevg3o { order: 0; }",
    ".framer-YVVx3.framer-v-k1vvqg.framer-6gtqqw { flex-direction: column; gap: 0px; padding: 16px 24px 48px 24px; width: 340px; }",
    ".framer-YVVx3.framer-v-k1vvqg .framer-191jl56 { flex: none; flex-direction: column; gap: 48px; justify-content: flex-start; width: 100%; }",
    ".framer-YVVx3.framer-v-k1vvqg .framer-s59a8v { top: 21px; }",
    ".framer-YVVx3.framer-v-k1vvqg .framer-xtyqro { bottom: 21px; height: unset; top: 21px; }",
    ".framer-YVVx3.framer-v-k1vvqg .framer-13hy0up { flex-direction: column; width: 100%; }",
    ".framer-YVVx3.framer-v-k1vvqg .framer-1wszgx5-container, .framer-YVVx3.framer-v-k1vvqg .framer-dydjqu-container, .framer-YVVx3.framer-v-k1vvqg .framer-jyiy2d-container { width: 100%; }",
    '.framer-YVVx3[data-border="true"]::after, .framer-YVVx3 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }',
  ],
  R = F(it, st, "framer-YVVx3"),
  $ = R;
R.displayName = "Navigation";
R.defaultProps = { height: 94.5, width: 1200 };
ve(R, {
  variant: {
    options: ["ddnImIUxs", "BWgOkQX6p", "yKJftTQW7", "GM8Uuya2T"],
    optionTitles: ["Desktop", "Phone - closed", "Phone - open", "Variant 4"],
    title: "Variant",
    type: ye.Enum,
  },
});
W(R, [{ explicitInter: !0, fonts: [] }, ...Ge], {
  supportsExplicitInterCodegen: !0,
});
var dt = N($),
  ct = {
    KBYypUymC: "(max-width: 809px)",
    qc3q4WjDH: "(min-width: 810px) and (max-width: 1199px)",
    znna_8ZHo: "(min-width: 1200px)",
  };
var mt = "framer-PiB1h",
  lt = {
    KBYypUymC: "framer-v-r9wjjz",
    qc3q4WjDH: "framer-v-m3y1gn",
    znna_8ZHo: "framer-v-1gq0ys7",
  },
  Y = {},
  Qe = Object.keys(Y),
  Ye = [
    "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
    ".framer-PiB1h.framer-pv82na, .framer-PiB1h .framer-pv82na { display: block; }",
    ".framer-PiB1h.framer-1gq0ys7 { align-content: center; align-items: center; background-color: var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, #111313); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }",
    ".framer-PiB1h .framer-17vum8c-container { flex: none; height: auto; left: 0px; position: var(--framer-canvas-fixed-position, fixed); right: 0px; top: 0px; z-index: 10; }",
    ".framer-PiB1h .framer-s3y88g { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: calc(0 * -1px); position: relative; width: 0px; }",
    '[data-layout-template="true"] > #overlay { margin-bottom: calc(0 * -1px); }',
    "@supports (background: -webkit-named-image(i)) and (not (scale:1)) { .framer-PiB1h.framer-1gq0ys7 { gap: 0px; } .framer-PiB1h.framer-1gq0ys7 > * { margin: 0px; margin-bottom: calc(0px / 2); margin-top: calc(0px / 2); } .framer-PiB1h.framer-1gq0ys7 > :first-child { margin-top: 0px; } .framer-PiB1h.framer-1gq0ys7 > :last-child { margin-bottom: 0px; } }",
  ],
  ft = {
    KBYypUymC: "(max-width: 809px)",
    qc3q4WjDH: "(min-width: 810px) and (max-width: 1199px)",
    znna_8ZHo: "(min-width: 1200px)",
  },
  pt = ({ value: t }) =>
    Te()
      ? null
      : r("style", {
          dangerouslySetInnerHTML: { __html: t },
          "data-framer-html-style": "",
        }),
  ut = { Desktop: "znna_8ZHo", Phone: "KBYypUymC", Tablet: "qc3q4WjDH" },
  ht = ({ height: t, id: n, width: a, ...e }) => ({
    ...e,
    variant: ut[e.variant] ?? e.variant ?? "znna_8ZHo",
  }),
  yt = q(function (t, n) {
    let a = j(null),
      e = n ?? a,
      d = _(),
      { activeLocale: l, setLocale: f } = P(),
      {
        style: o,
        className: w,
        layoutId: s,
        variant: C,
        children: v,
        ...b
      } = ht(t),
      [c, B] = qe(C, ct, !1),
      O = void 0,
      m = V(mt, ...[]);
    return (
      Ie({}),
      r(we.Provider, {
        value: {
          isLayoutTemplate: !0,
          primaryVariantId: "znna_8ZHo",
          variantClassNames: lt,
        },
        children: g(D, {
          id: s ?? d,
          children: [
            r(pt, {
              value:
                ":root body { background: var(--token-4730ad05-b530-4554-bcc6-de367a5d1a5b, rgb(17, 19, 19)); }",
            }),
            g(h.div, {
              ...b,
              className: V(m, "framer-1gq0ys7", w),
              "data-layout-template": !0,
              ref: e,
              style: { ...o },
              children: [
                r(k, {
                  height: 98,
                  width: "100vw",
                  y: 0,
                  children: r(ke, {
                    className: "framer-17vum8c-container",
                    layoutScroll: !0,
                    nodeId: "gboU63saH",
                    scopeId: "jF3ZGz68H",
                    children: r(be, {
                      breakpoint: c,
                      overrides: { KBYypUymC: { variant: "BWgOkQX6p" } },
                      children: r($, {
                        height: "100%",
                        id: "gboU63saH",
                        layoutId: "gboU63saH",
                        style: { width: "100%" },
                        variant: "ddnImIUxs",
                        width: "100%",
                      }),
                    }),
                  }),
                }),
                v,
                r("div", { className: "framer-s3y88g" }),
              ],
            }),
            r("div", { id: "template-overlay" }),
          ],
        }),
      })
    );
  }),
  gt = (t) =>
    t === K.canvas || t === K.export
      ? [
          ...Ye,
          ...Qe.flatMap((a) => {
            let e = Y[a];
            return Y[a].map((d) => `${e} {${d}}`);
          }),
        ]
      : [...Ye, ...Qe.map((a) => `@media ${ft[a]} { ${Y[a].join(" ")} }`)],
  U = F(yt, gt, "framer-PiB1h"),
  Ue = U;
U.displayName = "Template";
U.defaultProps = { height: 1e3, width: 1200 };
W(U, [{ explicitInter: !0, fonts: [] }, ...dt], {
  supportsExplicitInterCodegen: !0,
});
var I = {
    CxI6P2w7V: {
      elements: {
        aePH_PGZ6: "exit3",
        AuLRDAYZc: "trigger-7",
        cKsgwc8JZ: "exit2",
        e0S6OV6cB: "applications",
        I2U6Z8cgg: "trigger-6",
        jl28dRtSV: "trigger-2",
        JW6mpRuXc: "stat2",
        kAKFIZgVg: "exit4",
        kI65K1H_T: "trigger-4",
        KmDMKExpb: "exit",
        o9CsaJOBu: "entry4",
        PZEAe0UZw: "trigger-8",
        RCBqaFQ_8: "entry2",
        rTWLi7xEg: "entry-3",
        tridU3Nvt: "Fantastic-stack",
        ttH8VTrcN: "trigger-5",
        YXuO6pSqf: "trigger-3",
      },
      page: z(() =>
        import("./5tyx8w0QL8yGaqPOfChAiSpydK0wnMbdzX_ZTDRXubA.B5ZH64SW.mjs")
      ),
      path: "/",
    },
  },
  ee = [{ code: "en", id: "default", name: "English", slug: "" }],
  te = {},
  Le = "fac57b5fb41108987f5f5da3297ce497acd974875b11f0fee0a08537d009a0e2";
function vt({ routeId: t, children: n, style: a, ...e }) {
  let l = {}[t] ?? {};
  switch (t) {
    case "CxI6P2w7V":
      return x(Ue, { ...l, key: "Template1", routeId: t, style: a }, n(!0));
    default:
      return n(!1);
  }
}
function Et(t) {
  switch (t) {
    case "CxI6P2w7V":
      return [
        { hash: "1gq0ys7", mediaQuery: "(min-width: 1200px)" },
        {
          hash: "m3y1gn",
          mediaQuery: "(min-width: 810px) and (max-width: 1199px)",
        },
        { hash: "r9wjjz", mediaQuery: "(max-width: 809px)" },
      ];
    default:
      return;
  }
}
async function xt({ routeId: t, pathVariables: n, localeId: a }) {
  let e = I[t].page.preload(),
    d = x(Re, {
      isWebsite: !0,
      routeId: t,
      pathVariables: n,
      routes: I,
      collectionUtils: te,
      framerSiteId: Le,
      notFoundPage: z(() => import("./SitesNotFoundPage.js@1.4-57KAFWKB.mjs")),
      isReducedMotion: void 0,
      localeId: a,
      locales: ee,
      preserveQueryParams: void 0,
      siteCanonicalURL: "https://www.Fantasticweb3.com",
      LayoutTemplate: vt,
    }),
    l = x(xe, {
      children: d,
      value: {
        editorBarDisableFrameAncestorsSecurity: !1,
        editorBarOnPageEditing: !1,
        motionDivToDiv: !1,
        motionDivToDivBackgroundImage: !1,
        pauseOffscreen: !0,
        replaceNestedLinks: !0,
        yieldOnTap: !1,
      },
    }),
    f = x(Ce, { children: l }),
    o = x(le, { children: f, value: { routes: {} } });
  return await e, o;
}
var Se = typeof document < "u";
if (Se) {
  (i.__framer_importFromPackage = (n, a) => () =>
    x(he, {
      error: 'Package component not supported: "' + a + '" in "' + n + '"',
    })),
    (i.process = {
      ...i.process,
      env: { ...(i.process ? i.process.env : void 0), NODE_ENV: "production" },
    }),
    (i.__framer_events = i.__framer_events || []),
    ge();
  let t = document.getElementById("main");
  "framerHydrateV2" in t.dataset ? Oe(!0, t) : Oe(!1, t);
}
function wt() {
  Se && i.__framer_events.push(arguments);
}
async function Oe(t, n) {
  function a(e, d, l = !0) {
    if (e.caught || i.__framer_hadFatalError) return;
    let f = d?.componentStack;
    if (l) {
      if (
        (console.warn(
          `Recoverable error has happened. Please check any custom code or code overrides to fix server/client mismatches:
`,
          e,
          f
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Fatal crash has happened. If you are the author of this website, please report this issue to the Framer team via https://www.framer.community/:
`,
        e,
        f
      );
    wt(
      l ? "published_site_load_recoverable_error" : "published_site_load_error",
      {
        message: String(e),
        componentStack: f,
        stack: f
          ? void 0
          : e instanceof Error && typeof e.stack == "string"
          ? e.stack
          : null,
      }
    );
  }
  try {
    let e, d, l, f;
    if (t) {
      let s = JSON.parse(n.dataset.framerHydrateV2);
      (e = s.routeId),
        (d = s.localeId),
        (l = s.pathVariables),
        (f = s.breakpoints),
        (e = J(I, e));
    } else {
      J(I, void 0);
      let s = ue(I, decodeURIComponent(location.pathname), !0, ee);
      (e = s.routeId), (d = s.localeId), (l = s.pathVariables);
    }
    let o = xt({ routeId: e, localeId: d, pathVariables: l });
    typeof i < "u" &&
      (async () => {
        let s = I[e],
          C = "default",
          v = ee.find(({ id: p }) => (d ? p === d : p === C)).code,
          b = null;
        if (s?.collectionId && te) {
          let p = await te[s.collectionId]?.(),
            [m] = Object.values(l);
          p &&
            typeof m == "string" &&
            (b = (await p.getRecordIdBySlug(m, v || void 0)) ?? null);
        }
        let c = Intl.DateTimeFormat().resolvedOptions(),
          B = c.timeZone,
          O = c.locale;
        await new Promise((p) => {
          document.prerendering
            ? document.addEventListener("prerenderingchange", p, { once: !0 })
            : p();
        }),
          i.__framer_events.push([
            "published_site_pageview",
            {
              framerSiteId: Le ?? null,
              routePath: s?.path || "/",
              collectionItemId: b,
              framerLocale: v || null,
              webPageId: s?.abTestingVariantId ?? e,
              abTestId: s?.abTestId,
              referrer: document.referrer || null,
              url: i.location.href,
              hostname: i.location.hostname || null,
              pathname: i.location.pathname || null,
              hash: i.location.hash || null,
              search: i.location.search || null,
              timezone: B,
              locale: O,
            },
            "eager",
          ]),
          await me({
            priority: "background",
            ensureContinueBeforeUnload: !0,
            continueAfter: "paint",
          }),
          document.dispatchEvent(
            new CustomEvent("framer:pageview", {
              detail: { framerLocale: v || null },
            })
          );
      })();
    let w = await o;
    t
      ? (Pe("framer-rewrite-breakpoints", () => {
          _e(f), i.__framer_onRewriteBreakpoints?.(f);
        }),
        ie(() => {
          pe(), fe(), We(n, w, { onRecoverableError: a });
        }))
      : He(n, { onRecoverableError: a }).render(w);
  } catch (e) {
    throw (a(e, void 0, !1), e);
  }
}
export { Et as getLayoutTemplateBreakpoints, xt as getPageRoot };
//# sourceMappingURL=script_main.E6SODPYZ.mjs.map
