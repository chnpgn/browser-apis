const dialog = document.querySelector("#dialog");

document.querySelector("#openDialog").onclick = () => dialog.showModal();

document.querySelector("#copy").onclick = async () => {
  await navigator.clipboard.writeText("Copied from Clipboard API!");

  alert("Copied!");
};

document.querySelector("#fullscreen").onclick = () => {
  document.documentElement.requestFullscreen();
};

document.querySelector("#share").onclick = async () => {
  if (navigator.share) {
    await navigator.share({
      title: "Modern Browser APIs",
      text: "Look at this demo!",
      url: location.href,
    });
  }
};

document.querySelector("#file").onchange = (e) => {
  const file = e.target.files[0];

  document.querySelector("#filename").textContent = file?.name;
};

document.querySelector("#theme").onclick = () => {
  if (document.startViewTransition) {
    document.startViewTransition(() => {
      document.body.classList.toggle("dark");
    });
  } else {
    document.body.classList.toggle("dark");
  }
};

document.querySelector("#eyedropper").onclick = async () => {
  if (!window.EyeDropper) {
    alert("Not supported");

    return;
  }

  const eye = new EyeDropper();

  const result = await eye.open();

  document.querySelector("#color").textContent = result.sRGBHex;
};

const browser = document.querySelector("#browser");

browser.textContent = JSON.stringify(
  {
    language: navigator.language,

    platform: navigator.userAgentData?.platform ?? navigator.platform,

    mobile: navigator.userAgentData?.mobile,

    online: navigator.onLine,

    hardware: navigator.hardwareConcurrency,

    memory: navigator.deviceMemory,
  },
  null,
  2,
);
