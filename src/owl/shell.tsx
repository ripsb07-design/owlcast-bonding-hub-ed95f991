// @ts-nocheck
/* eslint-disable */
import { jsx, jsxs } from "react/jsx-runtime";
const c = { jsx, jsxs };

export function OwlLogo({ size = 30 }: { size?: number }) {
  return (
    <img
      src="/smart.png"
      alt="Owlcast"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        borderRadius: Math.max(6, Math.round(size * 0.22)),
        display: "block",
        flexShrink: 0,
      }}
    />
  );
}

export function OwlLoader({ label: o = "Loading", maxWidth: x = 460 }) {
  return c.jsx("div", {
    className: "cb-loader-wrap",
    children: c.jsx("div", {
      className: "cb-loader",
      style: { maxWidth: x },
      children: c.jsxs("svg", {
        viewBox: "0 0 800 500",
        xmlns: "http://www.w3.org/2000/svg",
        role: "img",
        "aria-label": o,
        children: [
          c.jsxs("defs", {
            children: [
              c.jsxs("linearGradient", {
                id: "cbChipGradient",
                x1: "0",
                y1: "0",
                x2: "0",
                y2: "1",
                children: [
                  c.jsx("stop", { offset: "0%", stopColor: "#2d2d2d" }),
                  c.jsx("stop", { offset: "100%", stopColor: "#0f0f0f" }),
                ],
              }),
              c.jsxs("linearGradient", {
                id: "cbTextGradient",
                x1: "0",
                y1: "0",
                x2: "0",
                y2: "1",
                children: [
                  c.jsx("stop", { offset: "0%", stopColor: "#eeeeee" }),
                  c.jsx("stop", { offset: "100%", stopColor: "#888888" }),
                ],
              }),
              c.jsxs("linearGradient", {
                id: "cbPinGradient",
                x1: "1",
                y1: "0",
                x2: "0",
                y2: "0",
                children: [
                  c.jsx("stop", { offset: "0%", stopColor: "#bbbbbb" }),
                  c.jsx("stop", { offset: "50%", stopColor: "#888888" }),
                  c.jsx("stop", { offset: "100%", stopColor: "#555555" }),
                ],
              }),
            ],
          }),
          c.jsxs("g", {
            children: [
              c.jsx("path", {
                d: "M100 100 H200 V210 H326",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M100 100 H200 V210 H326",
                className: "cb-trace-flow cb-purple",
              }),
              c.jsx("path", {
                d: "M80 180 H180 V230 H326",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M80 180 H180 V230 H326",
                className: "cb-trace-flow cb-blue",
              }),
              c.jsx("path", {
                d: "M60 260 H150 V250 H326",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M60 260 H150 V250 H326",
                className: "cb-trace-flow cb-yellow",
              }),
              c.jsx("path", {
                d: "M100 350 H200 V270 H326",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M100 350 H200 V270 H326",
                className: "cb-trace-flow cb-green",
              }),
              c.jsx("path", {
                d: "M700 90 H560 V210 H474",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M700 90 H560 V210 H474",
                className: "cb-trace-flow cb-blue",
              }),
              c.jsx("path", {
                d: "M740 160 H580 V230 H474",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M740 160 H580 V230 H474",
                className: "cb-trace-flow cb-green",
              }),
              c.jsx("path", {
                d: "M720 250 H590 V250 H474",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M720 250 H590 V250 H474",
                className: "cb-trace-flow cb-red",
              }),
              c.jsx("path", {
                d: "M680 340 H570 V270 H474",
                className: "cb-trace-bg",
              }),
              c.jsx("path", {
                d: "M680 340 H570 V270 H474",
                className: "cb-trace-flow cb-yellow",
              }),
            ],
          }),
          c.jsx("rect", {
            x: "330",
            y: "190",
            width: "140",
            height: "100",
            rx: "20",
            ry: "20",
            fill: "url(#cbChipGradient)",
            stroke: "#222",
            strokeWidth: "3",
            className: "cb-chip-body",
          }),
          c.jsxs("g", {
            children: [
              c.jsx("rect", {
                x: "322",
                y: "205",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
              c.jsx("rect", {
                x: "322",
                y: "225",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
              c.jsx("rect", {
                x: "322",
                y: "245",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
              c.jsx("rect", {
                x: "322",
                y: "265",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
            ],
          }),
          c.jsxs("g", {
            children: [
              c.jsx("rect", {
                x: "470",
                y: "205",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
              c.jsx("rect", {
                x: "470",
                y: "225",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
              c.jsx("rect", {
                x: "470",
                y: "245",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
              c.jsx("rect", {
                x: "470",
                y: "265",
                width: "8",
                height: "10",
                fill: "url(#cbPinGradient)",
                rx: "2",
                className: "cb-chip-pin",
              }),
            ],
          }),
          c.jsx("text", {
            x: "400",
            y: "240",
            fontFamily: "Arial, sans-serif",
            fontSize: "22",
            fill: "url(#cbTextGradient)",
            textAnchor: "middle",
            dominantBaseline: "middle",
            className: "cb-chip-text",
            children: o,
          }),
          c.jsx("circle", { cx: "100", cy: "100", r: "5", fill: "black" }),
          c.jsx("circle", { cx: "80", cy: "180", r: "5", fill: "black" }),
          c.jsx("circle", { cx: "60", cy: "260", r: "5", fill: "black" }),
          c.jsx("circle", { cx: "100", cy: "350", r: "5", fill: "black" }),
          c.jsx("circle", { cx: "700", cy: "90", r: "5", fill: "black" }),
          c.jsx("circle", { cx: "740", cy: "160", r: "5", fill: "black" }),
          c.jsx("circle", { cx: "720", cy: "250", r: "5", fill: "black" }),
          c.jsx("circle", { cx: "680", cy: "340", r: "5", fill: "black" }),
        ],
      }),
    }),
  });
}