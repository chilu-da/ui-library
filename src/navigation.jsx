import React from "react";
import { CaretLeft } from "@phosphor-icons/react";
import { nav } from "./model";

const pageUrl = value => new URL(value, location.href);
// Filters, result count, sample tabs and variants belong to the same screen.
// An opened item, a collection, a category chooser, and each settings page do not.
function screenKey(url) {
  const p = url.searchParams;
  const s = Object.hasOwn(nav, p.get("s")) ||
    ["search", "settings", "menu", "compare"].includes(p.get("s"))
      ? p.get("s") : p.get("id") ? "C" : "D";
  return JSON.stringify([
    s, p.get("book"), s === "compare" ? null : p.get("id"),
    p.get("part"), p.get("group"), p.get("animation"), p.get("page"),
    Boolean(p.get("menu")),
  ]);
}

function depthOf(state) {
  return Number.isSafeInteger(state?.catalogDepth) ? state.catalogDepth : 0;
}
function originOf(state) {
  const origin = state?.catalogOrigin;
  const steps = origin && depthOf(state) - origin.depth;
  if (!origin || !Number.isSafeInteger(steps) || steps <= 0) return null;
  if (pageUrl(origin.href).origin !== location.origin) return null;
  return { ...origin, steps };
}
function plainClick(e) {
  return !e.defaultPrevented && e.button === 0 &&
    !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey;
}

export function go(to, { replace = false, forgetOrigin = false, categoryChoice = false } = {}) {
  const state = history.state || {};
  const depth = depthOf(state);
  const here = pageUrl(location.href), next = pageUrl(to);
  const previous = originOf(state);

  // Choosing a category closes its temporary picker, not a new navigation level.
  // Choosing the existing category restores its original URL and scroll position.
  if (categoryChoice) {
    replace = true;
    if (previous) {
      const opening = pageUrl(previous.href);
      if (screenKey(opening) === screenKey(next) &&
        (opening.searchParams.get("cat") || "") === (next.searchParams.get("cat") || "")) {
        history.go(-previous.steps);
        return;
      }
    }
  }

  const origin = forgetOrigin ? null :
    categoryChoice || screenKey(here) === screenKey(next) ? state.catalogOrigin :
    { href: here.pathname + here.search + here.hash,
      title: document.querySelector("main h1")?.textContent || "一覧", depth };
  if (!replace) history.replaceState({ ...state, catalogDepth: depth, top: scrollY }, "", here);
  history[replace ? "replaceState" : "pushState"]({
    catalogDepth: depth + (replace ? 0 : 1), catalogOrigin: origin,
  }, "", next);
  window.dispatchEvent(new Event("route"));
}

document.addEventListener("click", e => {
  const a = e.target.closest("a[data-route]");
  if (!a || !plainClick(e)) return;
  e.preventDefault();
  go(a.href, {categoryChoice: a.hasAttribute("data-category-choice")});
});
history.scrollRestoration = "manual";

export function Back({ to, children }) {
  const origin = originOf(history.state);
  const href = origin?.href || to;
  return (
    <a className="back" href={href} onClick={e => {
      if (!plainClick(e)) return;
      e.preventDefault();
      if (origin) history.go(-origin.steps);
      else go(to, { replace: true, forgetOrigin: true });
    }}>
      <CaretLeft aria-hidden="true" />{origin?.title || children}
    </a>
  );
}
