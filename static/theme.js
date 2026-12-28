function preferences() {
  const d = document.documentElement.dataset;
  d.theme = 'dark';
  document.documentElement.classList.add('dark');
  for (const key of [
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
