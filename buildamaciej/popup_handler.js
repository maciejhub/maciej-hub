let shop_directory = "contents";

if (!localStorage.bought_icon_parts) {
  localStorage.setItem("bought_icon_parts", JSON.stringify([]));
}

if (!isJSON(localStorage.ikonpng)) {
  localStorage.setItem("ikonpng", JSON.stringify(["normal_maciej", "normal_text", "normal_bg", "nothing_deco"]));
}

let ikonpng = JSON.parse(localStorage.ikonpng);
let bought_icon_parts = JSON.parse(localStorage.bought_icon_parts);
const update_price_text = new Event('updatePriceText');

function enter_folder(folder, popupnumber) { // honestly i barely know how this works but it works just dont look at it im just doing whatever and seeing if it does the thing
  let shop_thing = get("shop-thing").cloneNode(true);
  if (folder !== items) { // makes wstecz
    let item = get("shop_item").cloneNode(true);
    let stuff_inside = item.querySelector("div");
    let price_text = stuff_inside.querySelectorAll("button")[1].querySelector("b")
    stuff_inside.style.display = "flex";
    stuff_inside.style.marginRight = "1.5rem";
    stuff_inside.querySelector("button").querySelector("img").src = "/system/back.png"
    stuff_inside.querySelector("button").querySelector("div").innerText = "Wstecz"
    price_text.innerHTML = "Wstecz";
    item.addEventListener("click", function () {
      shop_directory = `contents`;
      let shop_thing = enter_folder(items, popupnumber);
      get(`popup_content${popupnumber}`).innerHTML = "SKLEP<br><br>";
      get(`popup_content${popupnumber}`).appendChild(shop_thing);
      shop_thing.style.display = "flex";
    });
    shop_thing.appendChild(item);
  }
  folder["contents"].forEach(function (info) {
    let item = get("shop_item").cloneNode(true);
    let stuff_inside = item.querySelector("div");
    let price_text = stuff_inside.querySelectorAll("button")[1].querySelector("b");
    stuff_inside.style.display = "flex";
    stuff_inside.style.marginRight = "1.5rem";
    stuff_inside.querySelector("button").querySelector("img").src = info["icon"];


    stuff_inside.querySelector("button").querySelector("div").innerHTML = info["name"];

    let is_folder = info["type"] == "folder";
    if (is_folder) {
      price_text.innerHTML = "Otwórz";
    } else {
      if (bought_icon_parts.includes(info["id"]) || info["id"].includes("normal") || info["price"] == 0) {
        if (ikonpng.includes(info["id"])) {
          price_text.innerHTML = `Używane`;
        } else {
          price_text.innerHTML = `Kliknij aby zacząć używać`;
        }
      } else {
        price_text.innerHTML = `${info["price"]} ${give_token_string(info["price"], "token", "tokenów", "tokeny")}`;
      }
    }
    document.addEventListener("updatePriceText", function (ignore) {
      if (info["id"] == ignore.ignore || !bought_icon_parts.includes(info["id"])) {
        return;
      }
      price_text.innerText = "Kliknij aby zacząć używać";
    });
    item.addEventListener("click", async function () {
      if (info["type"] == "folder") {
        shop_directory = `contents/${info["name"]}`;
        let shop_thing = enter_folder(items["contents"].find(item => item.name === info["name"]), popupnumber);
        get(`popup_content${popupnumber}`).innerHTML = "SKLEP<br><br>";
        get(`popup_content${popupnumber}`).appendChild(shop_thing);
        shop_thing.style.display = "flex";
      } else {
        if (bought_icon_parts.includes(info["id"]) && info["price"] == 0) {
          if (!ikonpng.includes(info["id"])) {
            if (info["id"].includes("maciej")) {
              ikonpng[0] = info["id"];
            } else if (info["id"].includes("text")) {
              ikonpng[1] = info["id"];
            } else if (info["id"].includes("bg")) {
              ikonpng[2] = info["id"];
            } else if (info["id"].includes("deco")) {
              ikonpng[3] = info["id"];
            }
            price_text.innerHTML = `Używane`;

            update_price_text.ignore = info["id"];
            document.dispatchEvent(update_price_text);
            change_icon(get("preview_icon"), ikonpng);
          }
        } else {
          if (tokens >= info["price"]) {
            add_tokens(parseInt(`-${info["price"]}`))
            bought_icon_parts.push(info["id"]);
            localStorage.setItem("bought_icon_parts", JSON.stringify(bought_icon_parts));
            if (info["id"].includes("maciej")) {
              ikonpng[0] = info["id"];
            } else if (info["id"].includes("text")) {
              ikonpng[1] = info["id"];
            } else if (info["id"].includes("bg")) {
              ikonpng[2] = info["id"];
            } else if (info["id"].includes("deco")) {
              ikonpng[3] = info["id"];
            }
            price_text.innerHTML = `Używane`;

            update_price_text.ignore = info["id"];
            document.dispatchEvent(update_price_text);
            change_icon(get("preview_icon"), ikonpng);
          } else {
            price_text.innerHTML = `Masz za mało tokenów`;
            await sleep(1000);
            price_text.innerHTML = `${info["price"]} tokenów`;
          }
        }
      }
    });
    shop_thing.appendChild(item);
  });
  shop_thing.addEventListener("wheel", (e) => {
    e.preventDefault();
    shop_thing.scrollLeft += e.deltaY;
    shop_thing.scrollLeft += e.deltaX;
  });
  return shop_thing;
}

function open_shop() {
  let popupnumber = createnewpopup("shoppopup", "SKLEP<br><br>", "");
  let shop_thing = enter_folder(items, popupnumber)
  get(`popup_content${popupnumber}`).appendChild(shop_thing);
  shop_thing.style.display = "flex";
  shop_thing.addEventListener("wheel", (e) => {
    e.preventDefault();
    shop_thing.scrollLeft += e.deltaY;
    shop_thing.scrollLeft += e.deltaX;
  });
  if (shop_thing.scrollWidth == shop_thing.clientWidth) {
    shop_thing.style.justifyContent = "center";
  } else {
    shop_thing.style.justifyContent = "left";
  }
}

function set_icon() {
  change_icon(get("topicon_container"), ikonpng);
  localStorage.setItem("ikonpng", JSON.stringify(ikonpng));
}

change_icon(get("preview_icon"), ikonpng);

function download_icon() {
  let fake_preview_icon = get("preview_icon").cloneNode(true);
  if (window.screen.width > 256) {
    fake_preview_icon.style.backgroundColor = "#222222";
    fake_preview_icon.style.width = "256px";
    fake_preview_icon.style.height = "256px";
    fake_preview_icon.querySelector("div").style.width = "256px";
    fake_preview_icon.querySelector("div").style.height = "256px";
    fake_preview_icon.querySelectorAll("img").forEach(function (thing) {
      if (thing.style.width === "14rem") {
        thing.style.width = "256px";
      } else {
        thing.style.width = "228px";
        thing.style.top = "161px";
      }
    });
  }
  window.scrollTo(0, 0);
  document.body.appendChild(fake_preview_icon);
  html2canvas(fake_preview_icon, { scale: 1 }).then(
    function (canvas) {
      fake_preview_icon.remove();
      canvas.style.marginBottom = "-1rem";
      let popupnumber = createnewpopup("shoppopup", "", "<button class='centerpopupbutton'>Pobierz</button>");
      get(`popup_content${popupnumber}`).appendChild(canvas);
      get(`secondpopupbutton${popupnumber}`).querySelector("button").onclick = () => {
        const link = document.createElement('a');
        link.download = "Mój ikon.png";
        link.href = canvas.toDataURL('image/png');
        link.click();
        link.remove()
      };
    }
  );
}
