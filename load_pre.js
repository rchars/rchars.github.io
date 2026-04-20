document.querySelectorAll("pre[data-src]").forEach(async (el) => {
    try {
        const res = await fetch(el.dataset.src);
        el.textContent = await res.text();
    } catch {
        el.textContent = "Error loading file";
    }
});
