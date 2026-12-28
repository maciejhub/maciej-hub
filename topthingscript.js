// universal script for everything

let rem = parseInt(getComputedStyle(document.documentElement).fontSize);

const display_mode = window.matchMedia('(display-mode: standalone)');
let is_pwa = display_mode.matches;

display_mode.addEventListener('change', function () {
  window.location.reload();
});

let path = window.location.pathname;
window.parent.postMessage(window.location.pathname);
let tokens2 = parseInt(localStorage.casinoTokens);

const old_icon_shop = {
  "stuff": [
    {
      "id": "star",
      "price": "75"
    },
    {
      "id": "pubikon",
      "price": "5"
    },
    {
      "id": "plikon",
      "price": "5",
    },
    {
      "id": "bdikon",
      "price": "25",
    },
    {
      "id": "znikon",
      "price": "10"
    },
    {
      "id": "rmikon",
      "price": "20"
    },
    {
      "id": "ogikon",
      "price": "15"
    },
    {
      "id": "randomikon",
      "price": "5"
    },
  ]
}

if (localStorage.boughtItems && window.location.pathname == "/buildamaciej/" || localStorage.boughtItems && window.location.pathname == "/kasyno/") {
  let boughtItems = JSON.parse(localStorage.boughtItems);
  let refund_amount = 0;
  let for_deletion = [];
  boughtItems.forEach(function (item) {
    if (old_icon_shop["stuff"].find(tung => tung["id"] == item)) {
      let omg = old_icon_shop["stuff"].find(tung => tung["id"] == item);
      console.log(boughtItems.indexOf(item))
      refund_amount += parseInt(omg["price"]);
      for_deletion.push(item);
    }
  });
  if (refund_amount > 0) {
    createnewpopup("tokenpopup", `System kupowania ikonów został zmieniony, więc zostało ci zwrócone ${refund_amount} tokenów. Teraz się kupuje części ikony w build-a-maciej.`, "");
    for_deletion.forEach(function (skibidi) {
      boughtItems.splice(boughtItems.indexOf(skibidi), 1);
    });
    localStorage.setItem("boughtItems", JSON.stringify(boughtItems))
    localStorage.casinoTokens = parseInt(localStorage.casinoTokens) + refund_amount;
  }
}

function change_icon(icon_container, ikon_array) {
  // i tried to make what was here earlier better with qwen3.5-9b and it made something mid that didnt even work so i just fixed it myself
  const wrapper = icon_container.querySelector("div");
  wrapper.innerHTML = "";
  wrapper.style.position = "relative";
  wrapper.style.isolation = "isolate";
  wrapper.style.width = "14rem";
  wrapper.style.height = "14rem";

  const sorted_ikon_array = [ikon_array[2], ikon_array[0], ikon_array[1], ikon_array[3]]; // this is done because html2canvas likes it this way

  sorted_ikon_array.forEach(name => {
    const type = name.split("_")[1].replace(".png", "");
    const img = document.createElement("img");

    if (name.includes("random")) {
      let bought_parts = JSON.parse(localStorage.bought_icon_parts);
      console.log(bought_parts)
      let my_parts = [];
      bought_parts.forEach(function (id) {
        if (id.includes(type) && !id.includes("random")) {
          my_parts.push(id);
        }
      });
      console.log(my_parts)
      if (type == "deco") {
        if (!JSON.stringify(my_parts).includes("nothing")) {
          my_parts.push(`nothing_${type}`);
        }
      } else {
        if (!JSON.stringify(my_parts).includes("normal")) {
          my_parts.push(`normal_${type}`, `nothing_${type}`);
        }
      }
      let random_id = my_parts[Math.floor(Math.random() * my_parts.length)];
      console.log(`/ikony/${type}/${random_id}.png`)
      img.src = random_id.includes("nothing") ? "/ikony/nothing.png" : `/ikony/${type}/${random_id}.png`;
    } else {
      // this is just an if else (made by haiku 5.5)
      img.src = name.includes("nothing") ? "/ikony/nothing.png" : `/ikony/${type}/${name}.png`;
    }
    img.style.position = "absolute";
    img.style.top = "0";
    img.style.left = "0";
    img.style.width = "14rem";
    img.style.pointerEvents = "none";

    if (type === "text") {
      img.style.width = "12.3rem";
      img.style.top = "8.8rem";
      img.style.left = "50%";
      img.style.transform = "translateX(-50%)";
    }

    wrapper.appendChild(img);
  });
}

if (!localStorage.ikonpng) {
  localStorage.setItem("ikonpng", "/ikon.png");
}
let icon = localStorage.ikonpng;

function isJSON(string) {
    try {
        JSON.parse(string);
        return true;
    } catch (e) {
        return false;
    }
}

if (!isJSON(localStorage.ikonpng)) {
  localStorage.setItem("ikonpng", JSON.stringify(["normal_maciej", "normal_text", "normal_bg", "nothing_deco"]));
}

if (document.getElementById("topthing")) {
  document.getElementById("topthing").innerHTML = `<div style='margin-bottom: -1.6rem; font-size: 1rem;' class=center><div style="display: flex; justify-content: center;"><div id="topicon_container" style="margin-top: 1rem; width: 14rem; height: 14rem;"><div style="display: grid;"></div></div></div><hr width='100%' color='#38393f' size='3'><div style='font-size: 1.7rem'><div style='margin: 1rem; transform: translateY(0.2rem);' id='topthingthings'><a style='margin-left: 7px;' id='wiersz' href='/wiersz'>Wiersz</a><a style='margin-left: 7px;' id='extra' href='/extra'>Różne fajne rzeczy</a><a style='margin-left: 7px;' id='gry/' href='/gry/'>Fajne gry</a><a style='margin-left: 7px;' id='kasyno/' href='/kasyno'>Kasyno</a><a style='margin-left: 7px;' id='system/' href='/system/'>Ciekawy system</a><a style='margin-left: 7px;' id='buildamaciej/' href='/buildamaciej/'>Build-a-maciej</a></div><hr width='100%;' color='#38393f' size='3'><i style='color: gray;'> NAD TYM SĄ PRZYCISKI DO PRZYCIŚNIĘCIA</i></div></div><br>`; // topicon_container used to use justify-self but that didn't work on gecko so i had to create a new div around it with justify-content
  if (document.getElementById(path.substring(1, path.length))) {
    document.getElementById(path.substring(1, path.length)).remove();
  } else {
    console.log("id " + window.location.pathname + " doesn't exist");
  }
  change_icon(get("topicon_container"), JSON.parse(localStorage.ikonpng));
} else {
  console.log("no topthing");
}

if (!localStorage.quest) {
  localStorage.setItem("quest", "");
}

if (!localStorage.boughtItems) {
  localStorage.setItem("boughtItems", "[\"none\"]");
}

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
let thing = urlParams.get("s");
let cameFromQr = false;
if (queryString.includes("qr")) {
  cameFromQr = true;
  localStorage.setItem("lastQrType", "gen" + urlParams.get("gen"));
  if (localStorage.qrVisits) {
    localStorage.setItem("qrVisits", parseInt(localStorage.qrVisits) + 1);
  } else {
    localStorage.setItem("qrVisits", 1);
  }
}
function check() {
  if (document.getElementById("topthing")) {
    if (thing == "f") {
      document.getElementById("topthing").style.display = "none";
      if (document.getElementById("bottomthing")) {
        document.getElementById("bottomthing").style.display = "none";
      }
    } else {
      document.getElementById("topthing").style.display = "initial";
    }
  }
}
check();
// session counter
if (localStorage.cameFromQr == undefined) {
  if (cameFromQr) {
    localStorage.setItem("cameFromQr", "gen" + urlParams.get("gen"));
  } else {
    localStorage.setItem("cameFromQr", false);
  }
}
if (localStorage.sessions) {
} else {
  localStorage.setItem("sessions", "0");
}
function getCookie(name) {
  // stolen
  let value = "; " + document.cookie; // Use var instead of const
  let parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
}

let sessions = localStorage.getItem("sessions");

if (getCookie("firstVisitInSession") == "false") {
  console.log("Same session");
} else {
  console.log("New session");
  sessions = parseInt(sessions) + 1;
  localStorage.setItem("sessions", sessions);

  //fetch("http://192.168.123.63:8888/getrandom", {
	//	cache: 'no-cache'
	//})
	//.then(response => response.text())
  //.then(data => {
  //  console.log("Added visit to server");

  //})
  //.catch(console.log("<b>Serwer zepsuty pewnie wyłączony</b>"));
}

document.addEventListener("visibilitychange", function () {
  document.cookie =
    "firstVisitInSession=false; SameSite=lax; max-age=30; path=/";
});

function removeTags(str) {
  return str.replace(/<[^>]+>/g, "");
}

setTimeout(function () {
  document.querySelectorAll("iframe").forEach(async function (iframe) {
    if (iframe.src.includes("bottomthing")) {
      let allVersions = JSON.parse(await fetch_mch_file("/versions.json"));
      let manifest_ver = "";
      if (is_pwa && sessionStorage.pwa_version) {
        manifest_ver = `${sessionStorage.getItem("pwa_version")}-`;
      }

      iframe.height = iframe.scrollHeight + 150;
      iframe.style.overflow = "hidden";
      iframe.scrollable = "no";
      let frame_document = iframe.contentWindow.document
      let version_text = frame_document.getElementById("version_text");
      let version = `${allVersions[allVersions.length - 1].split(" ")[0]}`;
      let string = `wersja ${manifest_ver}${version}`;
      if (!localStorage.lastVersionSeen) {
        localStorage.setItem("lastVersionSeen", version);
      }
      if (version != localStorage.lastVersionSeen) {
        let old_array = localStorage.lastVersionSeen.split(".");
        let new_array = version.split(".");
        if (new_array[0] > old_array[0]) {
          string = `Nowa duża wersja! Kliknij aby sprawdzić`;
        } else if (new_array[1] > old_array[1]) {
          string = `Nowa mała wersja! Kliknij aby sprawdzić`;
        } else if (new_array[2] > old_array[2]) {
          string = `Nowa malutka wersja! Kliknij aby sprawdzić`;
        }
      }
      localStorage.setItem("lastVersionSeen", version);
      frame_document.getElementById("licenses").addEventListener("click", function () {
        window.location.href = "/licenses";
        //createnewpopup("licensepopup", `<iframe src='/licenses.html' scrolling='yes' id='versionthing' frameborder='0'></iframe>`, "", "false");
        //get("licensepopup").querySelector("iframe").style.width = `${get("licensepopup").clientWidth}px`
        //get("licensepopup").querySelector("iframe").style.height = `${get("licensepopup").querySelector("iframe").clientHeight + 75}px`
      });
      version_text.innerText = string;
      version_text.addEventListener("click", function () {
        createnewpopup("versionpopup", "<iframe src='/iframes/versionthing' style='margin-left: 1rem; margin-right: 1rem;' scrolling='yes' id='versionthing' frameborder='0'></iframe>", "");
        get("versionpopup").querySelector("iframe").style.width = `${get("versionpopup").clientWidth - 20}px`
        get("versionpopup").querySelector("iframe").style.height = `${get("versionpopup").querySelector("iframe").clientHeight + 15}px`
      });
    }
  });
}, 500);

let old_domain_text = "https://maciejhub.github.io";
let new_domain_text = "https://maciej.pub";
let old_window = undefined;

function fuck() {
  console.log("fuck")
    console.log("Transferring data...")

    window.addEventListener("message", function (e) {
      if (e.origin == old_domain_text) {
        let data = JSON.parse(e.data);
        localStorage.clear();

        for (const key in data) {
          localStorage.setItem(key, data[key]);
        }

        if (localStorage.sessions < 1 || !localStorage.sessions) {
          localStorage.setItem("sessions", 1)
        }
        old_window.close();
        get("fuck").remove();
        localStorage.setItem("movedData", true);
      }
    });

    old_window = window.open(`${old_domain_text}/data-mover`, '', 'width=0,height=0');
}

if (!localStorage.movedData) {
  createnewpopup("fuck", "maciej hub ma nową domenę! Teraz zamiast <a href='https://maciejhub.github.io'>maciejhub.github.io</a> jest <a href='https://maciej.pub'>maciej.pub</a>. Czy chcesz przenieść danę ze starej domeny?", "<button class='centerpopupbutton' onclick='fuck()'>Tak</button>")
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js');
}
