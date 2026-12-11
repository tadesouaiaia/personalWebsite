(() => {
  const form = document.querySelector("#tracktools-calculator");
  const result = document.querySelector("#tracktools-result");
  const options = document.querySelector("#tracktools-options");
  const defaults = document.querySelector("#tracktools-defaults");
  const { track, distance, time, start, turns, frontLane, backLane, frontExtra, backExtra } = form.elements;
  const diagram = document.querySelector("#tracktools-diagram");
  const canvas = diagram.querySelector("canvas");
  const ink = canvas.getContext("2d");
  const athletePath = document.querySelector("#tracktools-athlete-path");
  const counterfactualPath = document.querySelector("#tracktools-counterfactual-path");
  const diagramDescription = document.querySelector("#tracktools-diagram-description");

  // Speed-adjusted calculation from trackTools/calibrateByStagger.py.
  const outdoorLaneAdvantage = 0.0152;
  const outdoorCalibrationSpeed = 200 / 21.084;
  const indoorCalibrationSpeed = 9.09;
  const indoorLaneOneRadius = 17.496;
  const indoorCalibrationLaneWidth = 1;
  const indoorRaceLaneWidth = 1.07;

  // Table 2 uses the same two Hocker comparisons for the indoor 1000 m, mile, and 2000 m.
  const indoorComparison = {
    frontLane: 4,
    backLane: (2.0 + 2.7) / 2,
    backExtra: (4 + 10) / 2,
    source: "Table 2 compares this race with Hocker’s indoor 2000 m waterfall and Millrose two-mile back-group starts. The default averages those two comparisons.",
  };
  const presets = {
    outdoor: {
      1000: {
        frontLane: 5,
        backLane: 2,
        backExtra: 3.75,
        source: "The outdoor 1000 m uses Wanyonyi’s effective lane and Ngeny’s 1999 waterfall start for the comparison.",
      },
      1609.344: {
        frontLane: 5,
        backLane: ((2.1 + 2.4 + 2.3) / 3).toFixed(2),
        backExtra: ((4.5 + 5.5 + 6) / 3).toFixed(2),
        source: "The outdoor mile uses Kerr’s effective lane and averages the video estimates from the Ingebrigtsen, Myers, and El Guerrouj waterfall starts.",
      },
    },
    indoor: {
      800: {
        frontLane: 5,
        backLane: 1,
        backExtra: 0,
        source: "The indoor 800 m compares Hoey’s two-turn lane stagger with a traditional one-turn lane stagger. Both have 0 m of extra distance.",
      },
      1000: indoorComparison,
      1609.344: indoorComparison,
      2000: indoorComparison,
      3218.688: {
        backLane: 2.7,
        backExtra: 10,
        source: "Appendix Table 3 supplies Hocker’s Millrose two-mile back-group values. A front-group lane of 0 uses the extra-distance adjustment alone. Enter an effective lane to include the curve adjustment.",
      },
    },
  };

  function parseTime(value) {
    const text = value.trim();
    if (!/^\d+(?::\d{1,2}){0,2}(?:\.\d+)?$/.test(text)) return NaN;
    const parts = text.split(":").map(Number);
    if (parts.slice(1).some((part) => part >= 60)) return NaN;
    return parts.reduce((seconds, part) => seconds * 60 + part, 0);
  }

  function formatTime(seconds) {
    const hundredths = Math.round(seconds * 100);
    const minutes = Math.floor(hundredths / 6000);
    const remainder = ((hundredths % 6000) / 100).toFixed(2).padStart(5, "0");
    return `${minutes}:${remainder}`;
  }

  function indoorRadius(lane, laneWidth) {
    return indoorLaneOneRadius + (lane - 1) * laneWidth;
  }

  // Delecluse's lane 6 versus lane 2 and lane 6 versus lane 4 time differences.
  const calibrationRadius = (lane) => indoorRadius(lane, indoorCalibrationLaneWidth);
  const contrast62 = 2 / calibrationRadius(2) - 2 / calibrationRadius(6);
  const contrast64 = 2 / calibrationRadius(4) - 2 / calibrationRadius(6);
  const indoorCoefficient = (0.23 * contrast62 + 0.10 * contrast64) / (contrast62 ** 2 + contrast64 ** 2);

  function clearResult() {
    result.hidden = true;
  }

  function setDefaults() {
    const preset = presets[track.value][distance.value];
    frontLane.min = preset?.frontLane === undefined ? "0" : "1";
    frontLane.value = preset?.frontLane ?? "0";
    frontLane.setCustomValidity("");
    frontExtra.value = "0";
    backLane.value = preset?.backLane ?? "";
    backExtra.value = preset?.backExtra ?? "";
    defaults.textContent = preset?.source ?? "Enter the back-group lane and extra distance from your race data. Leave the front-group lane at 0 to use the extra-distance adjustment alone.";
    if (!preset) options.open = true;
    clearResult();
  }

  function validateFrontLane() {
    const lane = frontLane.valueAsNumber;
    const invalid = frontLane.min === "0" && lane > 0 && lane < 1;
    frontLane.setCustomValidity(invalid ? "Enter 0 for an unknown lane or a lane of at least 1." : "");
  }

  function signedSeconds(seconds) {
    return `${seconds >= 0 ? "+" : ""}${seconds.toFixed(2)} s`;
  }

  function calculate() {
    result.hidden = false;
    const observedTime = parseTime(time.value);
    if (!Number.isFinite(observedTime) || observedTime <= 0) {
      result.textContent = "Enter a positive finish time, such as 2:11.83 or 131.83 seconds.";
      return;
    }

    const raceDistance = Number(distance.value);
    const speed = raceDistance / observedTime;
    const indoor = track.value === "indoor";
    // For an indoor 800 m, the two-turn stagger adds one turn to the traditional start.
    const creditedTurns = indoor && raceDistance !== 800 ? Number(turns.value) : 1;
    const effectiveFrontLane = frontLane.valueAsNumber;
    const frontRadius = indoorRadius(effectiveFrontLane, indoorRaceLaneWidth);
    const backRadius = indoorRadius(backLane.valueAsNumber, indoorRaceLaneWidth);
    const empiricalGeometry = indoor
      ? indoorCoefficient * creditedTurns * (1 / backRadius - 1 / frontRadius)
      : outdoorLaneAdvantage * (effectiveFrontLane - backLane.valueAsNumber);
    const calibrationSpeed = indoor ? indoorCalibrationSpeed : outdoorCalibrationSpeed;
    const geometry = effectiveFrontLane === 0 ? 0 : empiricalGeometry * (speed / calibrationSpeed) ** 3;
    const path = (backExtra.valueAsNumber - frontExtra.valueAsNumber) / speed;
    const fromFront = start.value === "front";
    const direction = fromFront ? 1 : -1;
    const adjustment = direction * (geometry + path);
    const correctedTime = observedTime + adjustment;

    if (!Number.isSafeInteger(Math.round(correctedTime * 100)) || correctedTime <= 0) {
      result.textContent = "These inputs fall outside the model’s usable range.";
      return;
    }

    const alternateGroup = fromFront ? "back group / waterfall" : "front group";
    result.textContent = `Estimated time from the ${alternateGroup} ${formatTime(correctedTime)} (${signedSeconds(adjustment)})`;
  }

  function drawDiagram() {
    if (!ink) return;

    // Use the dimensions of the canvas at half resolution for crisp lines on high-DPI displays.
    const center = 96;
    const indoor = track.value === "indoor";
    const twoTurns = turns.value === "2";
    const laneStagger = indoor && distance.value === "800";
    const left = indoor ? 153 : 108;
    const right = 460 - left;
    const innerRail = indoor ? 43 : 46;
    const outerRail = indoor ? 68 : 79;
    const inside = innerRail + 5;
    const outside = outerRail - 7;
    const frontStartAngle = -Math.PI / 3;
    const backStart = right - (indoor ? 47 : 68);
    const fromFront = start.value === "front";
    const styles = getComputedStyle(diagram);
    const athleteColor = styles.getPropertyValue("--track-athlete-path").trim();
    const counterfactualColor = styles.getPropertyValue("--track-counterfactual-path").trim();

    // Flip the vertical axis so the paths run counterclockwise.
    ink.setTransform(2, 0, 0, -2, 0, canvas.height);
    ink.clearRect(0, 0, 460, 192);
    ink.lineCap = "round";
    ink.lineJoin = "round";

    function oval(radius) {
      ink.beginPath();
      ink.moveTo(left, center - radius);
      ink.arc(right, center, radius, -Math.PI / 2, Math.PI / 2);
      ink.arc(left, center, radius, Math.PI / 2, 3 * Math.PI / 2);
      ink.closePath();
    }

    oval((outerRail + innerRail) / 2);
    ink.strokeStyle = indoor ? "#a5a8ad" : "#deb2a0";
    ink.lineWidth = outerRail - innerRail;
    ink.stroke();
    oval(innerRail);
    ink.fillStyle = indoor ? "#e1e3e7" : "#dce9d7";
    ink.fill();
    ink.strokeStyle = "#fffaf3";
    ink.lineWidth = 1;
    const lanes = indoor ? 6 : 8;
    for (let lane = 0; lane <= lanes; lane++) {
      oval(innerRail + (lane * (outerRail - innerRail)) / lanes);
      ink.stroke();
    }

    function drawPath(front, observed) {
      const radius = front ? outside : inside;
      const entryRadius = front || laneStagger ? radius : radius + 7;
      const firstX = front ? right + radius * Math.cos(frontStartAngle) : backStart;
      const firstY = front ? center + radius * Math.sin(frontStartAngle) : center - entryRadius;
      const endX = twoTurns ? left + 58 : right - 52;
      const endY = center + (twoTurns ? -inside : inside);
      const color = observed ? athleteColor : counterfactualColor;
      ink.beginPath();
      ink.moveTo(firstX, firstY);
      if (front || laneStagger) {
        ink.arc(right, center, radius, front ? frontStartAngle : -Math.PI / 2, Math.PI / 2);
      } else {
        ink.arc(right, center, entryRadius, -Math.PI / 2, -Math.PI / 4);
        ink.quadraticCurveTo(right + radius, center - radius * 0.42, right + radius, center);
        ink.arc(right, center, radius, 0, Math.PI / 2);
      }
      if (twoTurns) {
        ink.arc(left, center, radius, Math.PI / 2, 3 * Math.PI / 2);
        ink.quadraticCurveTo(left + 30, center - radius, endX, endY);
      } else {
        ink.quadraticCurveTo(right - 27, center + radius, endX, endY);
      }
      ink.strokeStyle = color;
      ink.lineWidth = 3.5;
      ink.setLineDash(observed ? [] : [6, 5]);
      ink.stroke();
      ink.setLineDash([]);

      ink.beginPath();
      ink.arc(firstX, firstY, 4.5, 0, 2 * Math.PI);
      ink.fillStyle = color;
      ink.fill();
      ink.strokeStyle = "#fffaf3";
      ink.lineWidth = 1.25;
      ink.stroke();

      // The arrow follows the direction of travel at the point where the paths meet.
      const direction = twoTurns ? 1 : -1;
      ink.beginPath();
      ink.moveTo(endX - direction * 7, endY - 4);
      ink.lineTo(endX, endY);
      ink.lineTo(endX - direction * 7, endY + 4);
      ink.strokeStyle = color;
      ink.lineWidth = 2;
      ink.stroke();
    }

    drawPath(!fromFront, false);
    drawPath(fromFront, true);

    const frontLabel = laneStagger ? "outer lane" : "front group";
    const backLabel = laneStagger ? "inner lane" : "back group / waterfall";
    athletePath.textContent = `Athlete’s path (${fromFront ? frontLabel : backLabel})`;
    counterfactualPath.textContent = `Counterfactual path (${fromFront ? backLabel : frontLabel})`;
    const venue = indoor ? "Indoor track" : "Outdoor track";
    const stagger = twoTurns ? "two turns" : "one turn";
    const merge = laneStagger ? `lane-stagger comparison over ${stagger}` : `front group merges after ${stagger}`;
    diagramDescription.textContent = `${venue}, ${merge}. Dots mark the starts and arrows show counterclockwise travel. ${laneStagger ? "" : "The waterfall path starts wide and moves to the rail. "}Schematic.`;
    diagram.hidden = false;
  }

  function setTrack() {
    const indoor = track.value === "indoor";
    if (!indoor && distance.selectedOptions[0]?.hasAttribute("data-indoor-only")) distance.value = "1609.344";
    for (const option of distance.querySelectorAll("[data-indoor-only]")) {
      option.hidden = !indoor;
      option.disabled = !indoor;
    }
    turns.options[1].disabled = !indoor;
    turns.value = indoor ? "2" : "1";
    setDefaults();
  }

  track.addEventListener("change", setTrack);
  distance.addEventListener("change", setDefaults);
  frontLane.addEventListener("input", validateFrontLane);
  form.addEventListener("input", clearResult);
  form.addEventListener("change", (event) => {
    if ([track, distance, start, turns].includes(event.target)) drawDiagram();
  });
  form.addEventListener("invalid", (event) => {
    if (options.contains(event.target)) options.open = true;
  }, true);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });
  setTrack();
  drawDiagram();
  form.querySelector("button").disabled = false;
})();
