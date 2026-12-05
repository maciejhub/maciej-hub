let done = 0;
let sorting = 0;

get("1").appendChild(get("zepsucnokie"));
get("2").appendChild(get("maciejclicker"));
get("3").appendChild(get("mandarynki"));
get("4").appendChild(get("kart"));
get("5").appendChild(get("nokiatycoon"));
get("6").appendChild(get("zntr"));
get("7").appendChild(get("asmrbulka"));
get("8").appendChild(get("skibidi"));

let screen_orientation = "landscape"

if (screen.orientation) { // this exists because screen.orientation doesn't exist on the gnome web browser (i was using it to test webkit compatibility and noticed this)
  screen_orientation = screen.orientation.type;
}

document.querySelectorAll("iframe").forEach(function(frame) {
  if (frame.src.includes("bottomthing")) {
    return;
  }
  if (screen_orientation.includes("landscape")) {
    frame.style.width = "27rem";
  } else {
    frame.style.width = "90%";
  }

  frame.addEventListener("load", async function() {
    frame.style.height = `${frame.contentDocument.body.scrollHeight}px`;
  });
});

if (localStorage.gamesPlayed == undefined) {
  localStorage.setItem("gamesPlayed", JSON.stringify([0, 0, 0, 0, 0, 0, 0]));
}

const queryString2 = window.location.search;
const urlParams2 = new URLSearchParams(queryString2);
let shared = urlParams2.get("share");
let shared2 = urlParams2.get("share2");

if (shared != null || shared2 != null) {
  if (localStorage.shareVisits) {
    localStorage.setItem("shareVisits", parseInt(localStorage.shareVisits) + 1);
  } else {
    localStorage.setItem("shareVisits", 1);
  }
}

function isNumber(char) {
  return /^\d$/.test(char);
}

if (localStorage.lastCodeEntered) {
  console.log("lastCodeEntered exists");
} else {
  localStorage.setItem("lastCodeEntered", "");
}

function showall() {
  get("maciejclicker").style.display = "initial";
  get("skibidi").style.display = "initial";
  get("zepsucnokie").style.display = "initial";
  get("mandarynki").style.display = "initial";
  get("asmrbulka").style.display = "initial";
  get("kart").style.display = "initial";
  get("nokiatycoon").style.display = "initial";
  get("zntr").style.display = "initial";
  sorting = 3;
  changesorting();
  get("showallbutton").style.display = "none";
  let i = 0;
  document.querySelectorAll("#code_field").forEach(function (code_field) {
    if (i > 0) {
      code_field.style.display = "flex";
    }
    i++;
  });
}

function hidepopup() {
  get("codepopup").style.display = "none";
  get("popup").style.display = "none";
  get("sharepopup").style.display = "none";
}

function showpopup() {
  get("popup").style.display = "initial";
  get("codepopup").style.display = "none";
  get("sharepopup").style.display = "initial";
}

function showcode() {
  get("sharepopup").style.display = "none";
  get("codepopup").style.display = "inline";
  get("popup").style.display = "inline";
}

let shareurl = "mangos";

async function copylink() {
  shareurl = window.location.origin + "/gry/?share=" + get("sharechoose").value;
  navigator.clipboard.writeText(shareurl);
  get("copytext").innerHTML = "Link zkopiowany!";
  await sleep(700);
  get("copytext").innerHTML = "Kopiuj link";
}

function changesorting() {
  sorting += 1;
  if (sorting > 3) {
    sorting = 1;
  }

  if (sorting == 1) {
    get("1").appendChild(get("zepsucnokie"));
    get("2").appendChild(get("maciejclicker"));
    get("3").appendChild(get("mandarynki"));
    get("4").appendChild(get("nokiatycoon"));
    get("5").appendChild(get("kart"));
    get("6").appendChild(get("asmrbulka"));
    get("7").appendChild(get("skibidi"));
    get("8").appendChild(get("zntr"));
    get("sorting_button").innerText = "Sortowanie: Polecane";
  } else if (sorting == 2) {
    get("1").appendChild(get("maciejclicker"));
    get("2").appendChild(get("skibidi"));
    get("3").appendChild(get("zepsucnokie"));
    get("4").appendChild(get("mandarynki"));
    get("5").appendChild(get("asmrbulka"));
    get("6").appendChild(get("kart"));
    get("7").appendChild(get("nokiatycoon"));
    get("8").appendChild(get("zntr"));
    get("sorting_button").innerText = "Sortowanie: Data wydania (od najstarszego do najnowszego)";
  } else if (sorting == 3) {
    get("1").appendChild(get("zntr"));
    get("2").appendChild(get("maciejclicker"));
    get("3").appendChild(get("nokiatycoon"));
    get("4").appendChild(get("zepsucnokie"));
    get("5").appendChild(get("skibidi"));
    get("6").appendChild(get("asmrbulka"));
    get("7").appendChild(get("kart"));
    get("8").appendChild(get("mandarynki"));
    get("sorting_button").innerText = "Sortowanie: Czas tworzenia (od najwięcej do najmniej)";
  }
}

changesorting();

if (shared != null) {
  if (shared != "all") {
    get("showallbutton").style.display = "initial";
    get("maciejclicker").style.display = "none";
    get("skibidi").style.display = "none";
    get("zepsucnokie").style.display = "none";
    get("mandarynki").style.display = "none";
    get("asmrbulka").style.display = "none";
    get("nokiatycoon").style.display = "none";
    get("kart").style.display = "none";
    get("zntr").style.display = "none";
    get(shared).style.display = "initial";
  }
}

if (shared2 != null) {
  get(shared2).style.display = "initial";
}
