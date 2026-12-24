const stage = document.querySelector(".stage");
const scan = stage.querySelector("img");
const minus = document.querySelector("#minus");
const plus = document.querySelector("#plus");
const sheet = document.querySelector("#sheet");

function fit() {
  stage.classList.remove("zoomed");
  scan.style.width = "";
  minus.disabled = true;
  plus.disabled = !scan.naturalWidth;
}

// Keep the same point on the scan under the pointer or the center of the viewer.
function zoom(factor, point) {
  if (!scan.naturalWidth) return;
  const bounds = stage.getBoundingClientRect();
  const x = point?.clientX ?? bounds.left + stage.clientWidth / 2;
  const y = point?.clientY ?? bounds.top + stage.clientHeight / 2;
  const before = scan.getBoundingClientRect();
  const max = scan.naturalWidth * 2;
  const width = Math.min(before.width * factor, max);
  const fitWidth = Math.min(bounds.width, bounds.height * scan.naturalWidth / scan.naturalHeight, scan.naturalWidth);
  if (width <= fitWidth + 1) return fit();
  stage.classList.add("zoomed");
  scan.style.width = width + "px";
  const after = scan.getBoundingClientRect();
  stage.scrollLeft += after.left + (x - before.left) * after.width / before.width - x;
  stage.scrollTop += after.top + (y - before.top) * after.height / before.height - y;
  minus.disabled = false;
  plus.disabled = width >= max;
}

document.querySelector("#fit").onclick = fit;
plus.onclick = () => zoom(1.5);
minus.onclick = () => zoom(1 / 1.5);
scan.ondblclick = event => zoom(2, event);
scan.onload = fit;
window.addEventListener("resize", fit);
fit();

// Touch and keyboard users can scroll the viewer natively.
let drag;
stage.addEventListener("pointerdown", event => {
  if (event.pointerType !== "mouse" || event.button !== 0 || !stage.classList.contains("zoomed")) return;
  drag = { x: event.clientX + stage.scrollLeft, y: event.clientY + stage.scrollTop };
  scan.setPointerCapture(event.pointerId);
});
stage.addEventListener("pointermove", event => {
  if (!drag) return;
  stage.scrollTo(drag.x - event.clientX, drag.y - event.clientY);
});
scan.addEventListener("lostpointercapture", () => { drag = null; });

if (sheet) {
  const sides = document.querySelectorAll(".sides button");
  function showSheet(side) {
    for (const button of sides) button.setAttribute("aria-pressed", button.value === side);
    scan.alt = "Counter sheet " + sheet.value.toUpperCase() + ", " + side;
    scan.src = "counters/" + sheet.value + "-" + side + ".jpg";
    document.querySelector("#original").href = scan.src;
    fit();
  }
  // Keep the selected scan when returning from the original JPG.
  function selectSide(side) {
    history.replaceState(null, "", "#" + sheet.value + "-" + side);
    showSheet(side);
  }
  function restoreSheet() {
    const match = location.hash.match(/^#([123][ab])-(front|rear)$/);
    sheet.value = match?.[1] ?? "1a";
    showSheet(match?.[2] ?? "front");
  }
  for (const button of sides) button.onclick = () => selectSide(button.value);
  sheet.onchange = () => selectSide(document.querySelector(".sides [aria-pressed=true]").value);
  window.addEventListener("hashchange", restoreSheet);
  restoreSheet();
}
