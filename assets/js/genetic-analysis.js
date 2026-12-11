(() => {
  const form = document.querySelector(".genetic-analysis");
  const fileInput = form.elements.dataFile;
  const drop = form.querySelector(".analysis-drop");
  const run = form.querySelector('button[type="submit"]');
  const example = form.querySelector('[data-action="example"]');
  const cancel = form.querySelector('[data-action="cancel"]');
  const status = form.querySelector("[data-analysis-status]");
  const result = form.querySelector("[data-analysis-result]");
  const download = form.querySelector("[data-analysis-download]");
  const pdf = form.querySelector("[data-analysis-pdf]");
  const preview = form.querySelector("[data-analysis-preview]");
  const popoutPreview = form.querySelector("[data-popout-preview]");
  const popoutDownload = form.querySelector("[data-popout-download]");
  let worker;
  const objectUrls = [];

  function createUrl(data, type) {
    const url = URL.createObjectURL(new Blob([data], { type }));
    objectUrls.push(url);
    return url;
  }

  function clearResult() {
    result.hidden = true;
    form.querySelector("pre").textContent = "";
    objectUrls.splice(0).forEach((url) => URL.revokeObjectURL(url));
    download.removeAttribute("href");
    pdf?.removeAttribute("href");
    preview?.replaceChildren();
    if (popoutDownload) {
      popoutDownload.hidden = true;
      popoutDownload.removeAttribute("href");
      popoutPreview.replaceChildren();
    }
  }

  function showPopoutFigure(points) {
    const caption = document.createElement("figcaption");
    caption.className = "calculator-note";
    if (!window.Chart || points.length < 2) {
      caption.textContent = "The figure is unavailable for this run.";
      popoutPreview.append(caption);
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = 760;
    canvas.height = 420;
    const chart = new Chart(canvas, {
      type: "line",
      data: {
        datasets: [
          {
            label: "Observed mean PRS",
            data: points.map(([x, y]) => ({ x, y })),
            backgroundColor: "#005b7c",
            borderColor: "#005b7c",
            showLine: false,
            pointRadius: points.map(([x]) => (x < 1 || x > 99 ? 5 : 2)),
          },
          {
            label: "Expected mean PRS",
            data: points.map(([x, , y]) => ({ x, y })),
            borderColor: "#91401a",
            borderDash: [6, 4],
            borderWidth: 2,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: false,
        animation: false,
        devicePixelRatio: 2,
        scales: {
          x: { type: "linear", min: 0, max: 100, title: { display: true, text: "Trait percentile" } },
          y: { title: { display: true, text: "Mean polygenic score (SD units)" } },
        },
      },
      plugins: [{
        id: "whiteBackground",
        beforeDraw({ ctx, width, height }) {
          ctx.save();
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, width, height);
          ctx.restore();
        },
      }],
    });
    const image = document.createElement("img");
    image.src = chart.toBase64Image();
    image.alt = "Observed and expected mean polygenic scores across trait percentiles";
    chart.destroy();
    caption.textContent = "Each point is the mean score in a 1% bin of the trait distribution. Larger points mark the lower and upper tails tested by POPout.";
    popoutPreview.append(image, caption);
    popoutDownload.href = image.src;
    popoutDownload.download = "popout-figure.png";
    popoutDownload.hidden = false;
  }

  function finish(message) {
    worker?.terminate();
    worker = undefined;
    form.removeAttribute("aria-busy");
    run.disabled = false;
    example.disabled = false;
    cancel.hidden = true;
    status.textContent = message;
  }

  function analyze(file) {
    if (worker) return;
    clearResult();
    try {
      worker = new Worker(form.dataset.worker);
    } catch {
      finish("This browser could not start the analysis.");
      return;
    }
    form.setAttribute("aria-busy", "true");
    run.disabled = true;
    example.disabled = true;
    cancel.hidden = false;
    status.textContent = "Reading data…";
    worker.addEventListener("error", () => finish("The browser could not load the analysis."));
    worker.addEventListener("message", ({ data }) => {
      if (data.status) {
        status.textContent = data.status;
        return;
      }
      if (data.error) {
        finish(data.error);
        return;
      }
      const name = data.traitName ?? form.dataset.tool;
      download.href = createUrl(data.report, "text/plain");
      download.download = name + "-results.txt";
      if (data.figure) {
        pdf.href = createUrl(data.figure.pdf, "application/pdf");
        pdf.download = name + "-sibarc.pdf";
        const image = document.createElement("img");
        image.src = createUrl(data.figure.png, "image/png");
        image.alt = `sibArc plot and tail statistics for ${name}`;
        preview.append(image);
      }
      if (data.plot) showPopoutFigure(data.plot);
      form.querySelector("pre").textContent = data.report;
      result.hidden = false;
      finish(`Analysis complete · ${data.rows.toLocaleString()} rows`);
    });
    worker.postMessage({ tool: form.dataset.tool, file, normalize: form.elements.normalize?.checked ?? false });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    analyze(fileInput.files[0]);
  });
  example.addEventListener("click", () => analyze(null));
  cancel.addEventListener("click", () => finish("Analysis canceled."));
  fileInput.addEventListener("change", clearResult);
  drop.addEventListener("dragover", (event) => {
    event.preventDefault();
    drop.toggleAttribute("data-dragging", !worker);
  });
  drop.addEventListener("dragleave", () => drop.removeAttribute("data-dragging"));
  drop.addEventListener("drop", (event) => {
    event.preventDefault();
    drop.removeAttribute("data-dragging");
    if (worker) return;
    if (event.dataTransfer.files.length === 1) {
      fileInput.files = event.dataTransfer.files;
      clearResult();
      status.textContent = "";
    } else {
      status.textContent = "Drop one data file at a time.";
    }
  });
})();
