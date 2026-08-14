const openButton = document.querySelector("#open-envelope");
const letterMessage = document.querySelector("#letter-message");
const questionStage = document.querySelector("#question-stage");
const acceptedStage = document.querySelector("#accepted-stage");
const yesButton = document.querySelector("#yes-button");
const noButton = document.querySelector("#no-button");
const playfulNote = document.querySelector("#playful-note");
const inviteCard = document.querySelector(".invite-card");
const startNoodleChoice = document.querySelector("#start-noodle-choice");
const noodleStage = document.querySelector("#noodle-stage");
const noodleOptions = [...document.querySelectorAll(".noodle-option")];
const noodleNext = document.querySelector("#noodle-next");
const scheduleTeaser = document.querySelector("#schedule-teaser");
const chosenNoodleTitle = document.querySelector("#chosen-noodle-title");
const chosenNoodleNote = document.querySelector("#chosen-noodle-note");
const meetingDate = document.querySelector("#meeting-date");
const timeOptions = [...document.querySelectorAll(".time-option")];
const customTimeInput = document.querySelector("#custom-time");
const timeSummary = document.querySelector("#time-summary");
const dateNext = document.querySelector("#date-next");
const locationStage = document.querySelector("#location-stage");
const locationOptions = [...document.querySelectorAll(".location-option")];
const generateInviteButton = document.querySelector("#generate-invite");
const finalStage = document.querySelector("#final-stage");
const posterNoodle = document.querySelector("#poster-noodle");
const posterDate = document.querySelector("#poster-date");
const posterTime = document.querySelector("#poster-time");
const posterPlace = document.querySelector("#poster-place");
const saveInviteButton = document.querySelector("#save-invite");
const shareInviteButton = document.querySelector("#share-invite");
const shareStatus = document.querySelector("#share-status");
const inviteCanvas = document.querySelector("#invite-canvas");
const copyResultButton = document.querySelector("#copy-result");
const copyStatus = document.querySelector("#copy-status");

const refusalSteps = [
  { label: "再想想嘛", note: "这道题可以重选一次" },
  { label: "真的吗？", note: "狄狄端着面碗看着你……" },
  { label: "再考虑下", note: "这个按钮开始有自己的想法了" },
  { label: "点不到～", note: "差一点点，再试试？" },
  { label: "给面子嘛", note: "面条都快等凉啦" },
  { label: "就一次嘛", note: "愿意呀，其实就在旁边 ♥" },
];

const dodgePositions = [
  { x: -70, y: 70 },
  { x: 48, y: 78 },
  { x: -35, y: 92 },
  { x: 64, y: 64 },
  { x: -80, y: 88 },
  { x: 14, y: 76 },
];

let refusalCount = 0;
let lastDodgeTime = 0;
let selectedNoodle = "";
let selectedDate = "";
let selectedTime = "";
let selectedPlace = "";

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatMeetingDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(date);
}

meetingDate.min = getLocalDateString();

function updateRefusal() {
  const stepIndex = Math.max(0, refusalCount - 1) % refusalSteps.length;
  const step = refusalSteps[stepIndex];
  noButton.textContent = step.label;
  playfulNote.textContent = step.note;
  yesButton.classList.toggle("extra-inviting", refusalCount >= 3);
}

function dodgeNoButton() {
  const position = dodgePositions[refusalCount % dodgePositions.length];
  noButton.style.transform = `translate(${position.x}px, ${position.y}px)`;
  refusalCount += 1;
  updateRefusal();
}

openButton.addEventListener("click", () => {
  if (openButton.classList.contains("opened")) return;

  openButton.classList.add("opened");
  openButton.setAttribute("aria-expanded", "true");
  openButton.setAttribute("aria-label", "信封已打开");

  window.setTimeout(() => {
    letterMessage.hidden = false;
  }, 650);
});

noButton.addEventListener("click", dodgeNoButton);

noButton.addEventListener("pointerenter", (event) => {
  const now = Date.now();
  const canDodge = event.pointerType === "mouse" && refusalCount >= 2;
  if (canDodge && now - lastDodgeTime > 280) {
    lastDodgeTime = now;
    dodgeNoButton();
  }
});

yesButton.addEventListener("click", () => {
  questionStage.hidden = true;
  acceptedStage.hidden = false;
  acceptedStage.focus?.();
});

startNoodleChoice.addEventListener("click", () => {
  acceptedStage.hidden = true;
  inviteCard.classList.add("flow-view");
  noodleStage.hidden = false;
});

noodleOptions.forEach((option) => {
  option.addEventListener("click", () => {
    selectedNoodle = option.dataset.noodle;

    noodleOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-checked", String(isSelected));
    });

    noodleNext.disabled = false;
    noodleNext.textContent = `选好了 · ${selectedNoodle}`;
  });
});

noodleNext.addEventListener("click", () => {
  if (!selectedNoodle) return;

  noodleStage.hidden = true;
  chosenNoodleTitle.textContent = "什么时候和狄狄见面？";
  chosenNoodleNote.textContent = `已经选好 ${selectedNoodle}，再挑一个刚刚好的时间`;
  scheduleTeaser.hidden = false;
});

function updateDateStep() {
  selectedDate = meetingDate.value;
  const complete = Boolean(selectedDate && selectedTime);
  dateNext.disabled = !complete;
  timeSummary.textContent = complete
    ? `${formatMeetingDate(selectedDate)} · ${selectedTime}`
    : selectedDate
      ? `${formatMeetingDate(selectedDate)} · 还差一个时间`
      : "请选择日期和时间";
}

meetingDate.addEventListener("change", updateDateStep);

timeOptions.forEach((option) => {
  option.addEventListener("click", () => {
    selectedTime = option.dataset.time;
    customTimeInput.value = selectedTime;
    timeOptions.forEach((item) => {
      item.classList.toggle("selected", item === option);
    });
    updateDateStep();
  });
});

customTimeInput.addEventListener("input", () => {
  selectedTime = customTimeInput.value;
  timeOptions.forEach((item) => {
    item.classList.toggle("selected", item.dataset.time === selectedTime);
  });
  updateDateStep();
});

dateNext.addEventListener("click", () => {
  if (!selectedDate || !selectedTime) return;
  scheduleTeaser.hidden = true;
  locationStage.hidden = false;
});

locationOptions.forEach((option) => {
  option.addEventListener("click", () => {
    selectedPlace = option.dataset.place;
    locationOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-checked", String(isSelected));
    });
    generateInviteButton.disabled = false;
  });
});

function fillPixelRect(context, x, y, width, height, color) {
  context.fillStyle = color;
  context.fillRect(x, y, width, height);
}

function drawInvitationCanvas() {
  const context = inviteCanvas.getContext("2d");
  const width = inviteCanvas.width;
  const height = inviteCanvas.height;
  const ink = "#482b2d";
  const red = "#d94d48";
  const darkRed = "#a73538";
  const cream = "#fff4dc";
  const paper = "#fffdf4";
  const yellow = "#f1c461";
  const muted = "#835c56";

  context.clearRect(0, 0, width, height);
  context.fillStyle = cream;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "rgba(217,77,72,.11)";
  context.lineWidth = 2;
  for (let x = 0; x <= width; x += 32) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 0; y <= height; y += 32) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  fillPixelRect(context, 78, 70, 924, 1300, ink);
  fillPixelRect(context, 90, 82, 900, 1276, paper);
  fillPixelRect(context, 102, 94, 876, 1252, red);
  fillPixelRect(context, 110, 102, 860, 1236, paper);
  fillPixelRect(context, 110, 1320, 860, 18, yellow);

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = muted;
  context.font = '700 24px "Microsoft YaHei", sans-serif';
  context.fillText("A LITTLE NOODLE DATE", width / 2, 160);

  context.fillStyle = red;
  context.font = '900 66px "Microsoft YaHei", sans-serif';
  context.fillText("狄狄的嗦面邀约", width / 2, 245);
  context.fillStyle = ink;
  context.font = '700 30px "Microsoft YaHei", sans-serif';
  context.fillText("致：我最想约的人", width / 2, 315);

  fillPixelRect(context, 390, 375, 300, 22, ink);
  fillPixelRect(context, 415, 397, 250, 120, red);
  fillPixelRect(context, 435, 425, 210, 18, yellow);
  fillPixelRect(context, 455, 460, 170, 16, yellow);
  fillPixelRect(context, 435, 517, 210, 14, ink);
  fillPixelRect(context, 462, 352, 12, 45, "#f7b4ad");
  fillPixelRect(context, 600, 340, 12, 57, "#f7b4ad");

  const rows = [
    ["吃什么", selectedNoodle],
    ["哪一天", formatMeetingDate(selectedDate)],
    ["几点见", selectedTime],
    ["去哪里", selectedPlace],
  ];
  let rowY = 610;
  rows.forEach(([label, value]) => {
    fillPixelRect(context, 190, rowY - 32, 700, 4, "#ead9c8");
    context.textAlign = "left";
    context.fillStyle = muted;
    context.font = '700 27px "Microsoft YaHei", sans-serif';
    context.fillText(label, 210, rowY + 12);
    context.textAlign = "right";
    context.fillStyle = ink;
    context.font = '900 32px "Microsoft YaHei", sans-serif';
    context.fillText(value, 870, rowY + 12);
    rowY += 132;
  });

  fillPixelRect(context, 300, 1130, 480, 82, yellow);
  fillPixelRect(context, 288, 1118, 480, 82, ink);
  fillPixelRect(context, 296, 1126, 464, 66, yellow);
  context.textAlign = "center";
  context.fillStyle = ink;
  context.font = '900 29px "Microsoft YaHei", sans-serif';
  context.fillText("把周末留给一碗面，和两个人 ♥", width / 2, 1159);
  context.fillStyle = darkRed;
  context.font = '900 28px ui-monospace, monospace';
  context.fillText("FROM  狄狄", width / 2, 1265);

  context.fillStyle = red;
  context.font = '900 46px ui-monospace, monospace';
  context.fillText("♥", 160, 155);
  context.fillText("♥", 920, 155);
}

function showFinalInvitation() {
  posterNoodle.textContent = selectedNoodle;
  posterDate.textContent = formatMeetingDate(selectedDate);
  posterTime.textContent = selectedTime;
  posterPlace.textContent = selectedPlace;
  drawInvitationCanvas();
  locationStage.hidden = true;
  finalStage.hidden = false;
}

generateInviteButton.addEventListener("click", () => {
  if (!selectedPlace) return;
  showFinalInvitation();
});

function buildChoiceMessage() {
  return [
    `我愿意和狄狄一起吃${selectedNoodle}！`,
    `日期：${formatMeetingDate(selectedDate)}`,
    `时间：${selectedTime}`,
    `地点：${selectedPlace}`,
    "",
    "把周末留给一碗面，和两个人 ♥",
  ].join("\n");
}

function fallbackCopyText(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand("copy");
  textArea.remove();
  return copied;
}

copyResultButton.addEventListener("click", async () => {
  const message = buildChoiceMessage();
  copyStatus.textContent = "";

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(message);
    } else if (!fallbackCopyText(message)) {
      throw new Error("copy unavailable");
    }
    copyResultButton.classList.add("copied");
    copyResultButton.textContent = "复制好啦，去发给狄狄 ♥";
    copyStatus.textContent = "已复制面、日期、时间和地点，粘贴到微信即可。";
  } catch (error) {
    copyStatus.textContent = "浏览器没有允许复制，请长按邀请函保存图片后发送。";
  }
});

function canvasToBlob() {
  return new Promise((resolve) => inviteCanvas.toBlob(resolve, "image/png"));
}

saveInviteButton.addEventListener("click", async () => {
  const blob = await canvasToBlob();
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "狄狄的嗦面邀请函.png";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  shareStatus.textContent = "邀请函图片已保存 ♥";
});

shareInviteButton.addEventListener("click", async () => {
  const blob = await canvasToBlob();
  const file = blob ? new File([blob], "狄狄的嗦面邀请函.png", { type: "image/png" }) : null;

  try {
    if (file && navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        title: "狄狄的嗦面邀约",
        text: "周末一起去嗦面吗？",
        files: [file],
      });
      shareStatus.textContent = "邀请已经送出去啦 ♥";
      return;
    }

    if (navigator.share) {
      await navigator.share({
        title: "狄狄的嗦面邀约",
        text: "周末一起去嗦面吗？",
        url: window.location.href,
      });
      shareStatus.textContent = "邀请已经送出去啦 ♥";
      return;
    }

    shareStatus.textContent = "当前浏览器不支持直接分享，请保存图片后发送 ♥";
  } catch (error) {
    shareStatus.textContent = error.name === "AbortError"
      ? "已取消分享，可以稍后再试"
      : "分享没有成功，请保存图片后发送 ♥";
  }
});
