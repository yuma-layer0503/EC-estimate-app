function getCaptureTarget() {
  return document.getElementById("captureTarget");
}

async function copyScreenshot() {
  const target = getCaptureTarget();
  if (!target) {
    alert("キャプチャ対象が見つかりません。");
    return;
  }

  try {
    const canvas = await html2canvas(target, {
      scale: window.devicePixelRatio || 2,
      useCORS: true,
      backgroundColor: null
    });
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("スクリーンショットの生成に失敗しました。");

    const clipboardItem = new ClipboardItem({ "image/png": blob });
    await navigator.clipboard.write([clipboardItem]);
    alert("スクリーンショットをクリップボードにコピーしました。");
  } catch (err) {
    console.error(err);
    alert("コピーに失敗しました。ブラウザの対応状況をご確認ください。");
  }
}

function wireCapture() {
  const btn = document.getElementById("captureButton");
  if (!btn) return;
  btn.addEventListener("click", copyScreenshot);
}

document.addEventListener("DOMContentLoaded", wireCapture);

