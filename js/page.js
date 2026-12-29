// この日時より前は画像を読み込まない（日本時間）
const IMAGE_RELEASE_DATE = new Date("2027-01-01T00:00:00+09:00");

function main() {
  const mainElement = document.querySelector("main");

  if (Date.now() < IMAGE_RELEASE_DATE.getTime()) {
    document.title = "ようこそ";
    return;
  }

  document.title = "あけおめ";

  document.getElementById("deleteAtNYD").textContent = "";

  const image = document.createElement("img");
  image.src = "./images/top.png";
  image.alt = "";

  mainElement.appendChild(image);
}

main();
