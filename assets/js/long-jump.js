(() => {
  const form = document.querySelector("#long-jump-calculator");
  const result = document.querySelector("#long-jump-result");
  const { mark, observedVenue, observedWind, targetVenue, targetWind } = form.elements;

  // Table 3 of Souaiaia and Mureika (2012), in cm relative to Los Angeles at 0 m/s.
  // The five entries for each venue are at -4, -2, 0, +2, and +4 m/s.
  const corrections = {
    "Los Angeles": [-31.9, -15.9, 0, 12.1, 20.1],
    "Mexico City": [-14.9, -1, 9.1, 18.1, 26.1],
    Hammerfest: [-33.9, -17.9, -1.9, 11.1, 13.1],
  };

  function correction(venue, wind) {
    const position = (wind + 4) / 2;
    const lower = Math.floor(position);
    const fraction = position - lower;
    const values = corrections[venue];
    return values[lower] * (1 - fraction) + values[Math.ceil(position)] * fraction;
  }

  const distanceFormat = new Intl.NumberFormat(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const adjustmentFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1, signDisplay: "exceptZero" });

  form.addEventListener("input", () => {
    result.hidden = true;
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const observedCorrection = correction(observedVenue.value, observedWind.valueAsNumber);
    const targetCorrection = correction(targetVenue.value, targetWind.valueAsNumber);
    const adjustment = targetCorrection - observedCorrection;
    const predictedMark = mark.valueAsNumber + adjustment / 100;
    result.textContent = predictedMark > 0
      ? `Estimated distance ${distanceFormat.format(predictedMark)} m (${adjustmentFormat.format(adjustment)} cm)`
      : "The selected correction would put the distance at or below zero.";
    result.hidden = false;
  });
  form.querySelector("button").disabled = false;
})();
