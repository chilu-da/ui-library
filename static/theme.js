function preferences() {
  const d = document.documentElement.dataset;
  for (const key of [
    "theme",
    "background",
    "density",
    "motion",
    "contrast",
    "names",
  ]) {
    try {
      d[key] = localStorage.getItem("ui-library:" + key) || "auto";
    } catch {
      d[key] = "auto";
    }
  }
}
preferences();
