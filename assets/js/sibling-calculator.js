(() => {
  const calculator = document.querySelector("#sibling-calculator");
  const conditioning = document.querySelector("#sibling-conditioning");
  const siblingInputs = document.querySelector("#sibling-inputs");
  const siblings = document.querySelector("#sibling-percentiles");
  const parents = document.querySelector("#sibling-parents");
  const heritability = document.querySelector("#sibling-heritability");
  const results = document.querySelector("#sibling-results");
  const resultLabel = document.querySelector("#sibling-result-label");
  const result = document.querySelector("#sibling-result");
  const error = document.querySelector("#sibling-error");
  const addSibling = document.querySelector("#sibling-add");
  const removeSibling = document.querySelector("#sibling-remove");
  const siblingTemplate = document.querySelector("#sibling-percentile-template");

  function normalCdf(z) {
    // Integrate the standard normal density from 0 to z with Simpson's rule.
    const intervals = 64;
    const width = z / intervals;
    let sum = 1 + Math.exp(-0.5 * z * z);
    for (let i = 1; i < intervals; i++) {
      const position = i * width;
      sum += (i % 2 === 0 ? 2 : 4) * Math.exp(-0.5 * position * position);
    }
    return 0.5 + (width * sum) / (3 * Math.sqrt(2 * Math.PI));
  }

  function normalQuantile(probability) {
    // ±4 brackets every percentile accepted by the calculator.
    let lower = -4;
    let upper = 4;
    for (let i = 0; i < 40; i++) {
      const mid = (lower + upper) / 2;
      if (normalCdf(mid) < probability) lower = mid;
      else upper = mid;
    }
    return (lower + upper) / 2;
  }

  const format = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });
  const formatPercentile = (z) => format.format(100 * normalCdf(z));

  function update() {
    const useParents = conditioning.value === "parents";
    siblingInputs.hidden = useParents;
    parents.hidden = !useParents;
    removeSibling.hidden = siblings.childElementCount === 1;

    const percentiles = Array.from((useParents ? parents : siblings).querySelectorAll("input"));
    const valid = heritability.validity.valid && percentiles.every((input) => input.validity.valid);
    error.textContent = valid ? "" : "Enter percentiles from 0.01 to 99.99 and a heritability from 0 to 1.";
    error.hidden = valid;
    results.hidden = !valid;
    if (!valid) return;

    const h2 = heritability.valueAsNumber;
    const sumZ = percentiles.reduce((sum, input) => sum + normalQuantile(input.valueAsNumber / 100), 0);
    const count = percentiles.length;
    const r = h2 / 2;
    // Full siblings have pairwise covariance r. Independently sampled parents have covariance zero.
    const weight = useParents ? r : r / (1 + (count - 1) * r);
    const predictedZ = weight * sumZ;

    resultLabel.textContent = useParents ? "Most likely child trait value (percentile)" : "Most likely sibling trait value (percentile)";
    result.textContent = formatPercentile(predictedZ);
  }

  addSibling.addEventListener("click", () => {
    const sibling = siblingTemplate.content.firstElementChild.cloneNode(true);
    sibling.querySelector("span").textContent = `Sibling ${siblings.childElementCount + 1} percentile`;
    const input = sibling.querySelector("input");
    input.value = 50;
    siblings.append(sibling);
    update();
    input.focus();
    input.select();
  });
  removeSibling.addEventListener("click", () => {
    siblings.lastElementChild.remove();
    update();
    if (removeSibling.hidden) addSibling.focus();
  });
  calculator.addEventListener("input", update);
  update();
})();
