// @ts-nocheck
/* eslint-disable */
// Ported from the original owlcast.bond bundle; variable names are kept as in the source.
import * as ReactNS from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { TriangleAlert as d, X as c } from "lucide-react";

const e = { jsx, jsxs, Fragment };

function p({
  open: a,
  title: l = "Confirm Action",
  message: s = "Are you sure you want to continue?",
  confirmLabel: n = "Confirm",
  danger: t = !0,
  onConfirm: o,
  onCancel: i,
}) {
  return a
    ? e.jsx("div", {
        className: "modal-backdrop",
        onClick: i,
        children: e.jsxs("div", {
          className: "modal-panel anim-fade-up",
          style: { maxWidth: 420 },
          onClick: (r) => r.stopPropagation(),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": l,
          children: [
            e.jsxs("div", {
              className: "modal-header",
              style: { marginBottom: 12 },
              children: [
                e.jsxs("div", {
                  style: { display: "flex", alignItems: "center", gap: 10 },
                  children: [
                    e.jsx("div", {
                      style: {
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: t ? "#3A1719" : "#1C2D4D",
                        border: t
                          ? "1px solid rgba(239, 68, 68, 0.35)"
                          : "1px solid #4A83FF",
                        color: t ? "#f87171" : "#60a5fa",
                        flexShrink: 0,
                      },
                      children: e.jsx(d, { size: 17 }),
                    }),
                    e.jsx("h3", {
                      className: "modal-title",
                      style: { margin: 0, fontSize: 17 },
                      children: l,
                    }),
                  ],
                }),
                e.jsx("button", {
                  type: "button",
                  className: "icon-btn",
                  onClick: i,
                  "aria-label": "Close",
                  children: e.jsx(c, { size: 16 }),
                }),
              ],
            }),
            e.jsx("p", {
              style: {
                fontSize: 13.5,
                color: "var(--text-secondary)",
                lineHeight: 1.55,
                margin: "0 0 18px",
              },
              children: s,
            }),
            e.jsxs("div", {
              className: "modal-footer",
              style: { marginTop: 0 },
              children: [
                e.jsx("button", {
                  type: "button",
                  className: "btn btn-secondary",
                  onClick: i,
                  children: "Cancel",
                }),
                e.jsx("button", {
                  type: "button",
                  className: `btn ${t ? "btn-danger" : "btn-primary"}`,
                  onClick: o,
                  children: n,
                }),
              ],
            }),
          ],
        }),
      })
    : null;
}

export { p as ConfirmModal };
