let quests = {
  stuff: [
    {
      "id": "S",
      "name": "Dostań wynik mniejszy niż 1 sekundę 5 razy w maciej hub speedrun",
      "tokens": "3"
    },
    {
      "id": "RM",
      "name": "Traf 4+ mandarynki do kibla w rzucać mandarynki do kibla: THE GRA",
      "tokens": "3"
    },
    {
      "id": "ZNT",
      "name": "Dostań 5+ odświeżen w zepsuć nokie TYCOON",
      "tokens": "3"
    },
    {
      "id": "AS",
      "name": "Dostań wynik 20+ na 3 piosenkach w asmr bułka: THE GRA",
      "tokens": "3"
    },
    {
      "id": "KRT",
      "name": "Zbierz 13+ mystery boxów w <i style=\"color: black;\">censored</i> KART",
      "tokens": "3"
    },
    {
      "id": "ZNS",
      "name": "Zniszcz razem 40+ nokii w zepsuć nokie SIMULATOR",
      "tokens": "3"
    }
  ]
}

let weekly_quests =  {
  stuff: [
    {
      "id": "ZNS",
      "number": "250",
      "name": "Zniszcz razem {number} nokii w zepsuć nokie SIMULATOR",
      "max_daily_progress": "50",
      "tokens": "20"
    },
    {
      "id": "RM",
      "number": "30",
      "name": "Traf {number} mandarynek do kibla w rzucać mandarynki do kibla: THE GRA",
      "max_daily_progress": "6",
      "tokens": "20"
    },
    {
      "id": "KRT",
      "number": "175",
      "name": "Zbierz {number} mystery boxów w <i style=\"color: black;\">censored</i> KART",
      "max_daily_progress": "35",
      "tokens": "20"
    },
    {
      "id": "MCC",
      "number": "10000",
      "name": "Wydaj {number} maciejów w maciej clicker",
      "max_daily_progress": "2000",
      "tokens": "20"
    }
  ]
}

if (isNaN(localStorage.dailyQuestsLeft) || parseInt(localStorage.dailyQuestsLeft) < 0) {
  localStorage.setItem("dailyQuestsLeft", 1);
}
if (!localStorage.dailyQuestsLeft) {
  localStorage.setItem("dailyQuestsLeft", 1);
}

function indexOfQuest(string) {
  let again = true;
  let i = -1;
  quests["stuff"].forEach(function (quest) {
    if (again) {
      i++;
      if (quest["id"] == string) {
        again = false;
      }
    }
  });
  return i;
}

const current_quest = () => localStorage.quest.substring(1, localStorage.quest.length);

if (localStorage.quest) {
  console.log("quest already exists")
} else {
  localStorage.setItem("quest", "nS")
}

let today = new Date();
today.setHours(0, 0, 0, 0);

if (localStorage.lastDayBeen) {
  if (!isNaN(parseInt(localStorage.lastDayBeen.toString()))) {
    localStorage.setItem("lastDayBeen", today.toString());
  }
}

if (localStorage.lastDayBeen !== today.toString()) {
  let last_date_been = new Date(localStorage.lastDayBeen);
  let days_passed = Math.round((today - last_date_been) / (86400000));
  localStorage.setItem("dailyQuestsLeft", parseInt(localStorage.dailyQuestsLeft) + days_passed);
}
localStorage.setItem("lastDayBeen", today.toString());

if (localStorage.questsDoneToday == undefined) {
  localStorage.setItem("questsDoneToday", 0);
}
if (localStorage.questsDone == undefined) {
  localStorage.setItem("questsDone", 0);
}
if (localStorage.questsDone == 0 && localStorage.quest == "nS") {
  localStorage.setItem("quest", "nRM");
}

function getnewquesttype(quest_array) {
  let prevtype = indexOfQuest(current_quest());
  let type = prevtype;
  type += getRandomInt(2) + 1;
  if (type > quest_array["stuff"].length - 1) {
    type -= quest_array["stuff"].length;
  }
  if (type < 0) {
    type += quest_array["stuff"].length;
  }
  return "n" + quest_array["stuff"][type]["id"];
}
async function checkforcompletedquest() {
  if (localStorage.quest.substring(0, 1) == "c") {
    let oldtokens = tokens;
    hidepopup();
    plusanimation2(oldtokens, oldtokens + 5);
    await sleep(2300);
    animationhappening = false;
    localStorage.setItem("quest", localStorage.quest.replace("c", "?"));
    await sleep(400);
    localStorage.setItem("questsDoneToday", parseInt(localStorage.questsDoneToday) + 1);
    localStorage.setItem("dailyQuestsLeft", parseInt(localStorage.dailyQuestsLeft) - 1);
    get("questamount").innerText = `${give_token_string(localStorage.dailyQuestsLeft, "Została", "Zostało", "Zostały")} ci ${localStorage.dailyQuestsLeft} ${give_token_string(localStorage.dailyQuestsLeft, "misja", "misji", "misje")} ${give_token_string(localStorage.dailyQuestsLeft, "normalna", "normalnych", "normalne")}`;
    localStorage.setItem("questsDone", parseInt(localStorage.questsDoneToday) + 1);
    get("questfinished").innerText = "Kliknij na nową misję";
    get("questtitle").innerText = "Nie ma misji";
  } else if (localStorage.quest.substring(0, 1) == "?") {
    if (localStorage.dailyQuestsLeft > 0) {
      localStorage.setItem("quest", getnewquesttype(quests));
      get("questtitle").innerHTML = quests["stuff"][indexOfQuest(current_quest())]["name"];
      await sleep(100);
      get("questfinished").innerText = "Nie skończone";
    } else {
      get("questfinished").innerText = "Dostajesz nic";
      await sleep(1000);
      get("questfinished").innerText = "Kliknij na nic";
    }
  } else {
    get("questfinished").innerText = "Nie skończyłeś misji";
    await sleep(700);
    get("questfinished").innerText = "Nie skończone";
  }
}
function openquests() {
  if (animationhappening == false) {
    showpopup();
    get("questpopup").style.display = "initial";
    get("popuptext").innerHTML = "Misje<br>";
    if (localStorage.dailyQuestsLeft == 0) {
      localStorage.setItem("quest", `?${current_quest()}`);
      get("questtitle").innerText = "Nie ma misji";
      get("questfinished").innerText = "Kliknij na nic";
      get("questamount").innerText = `Zostało ci 0 misji normalnych. Jutro dostaniesz następną`;
      return;
    }
    if (isNaN(localStorage.dailyQuestsLeft)) {
      localStorage.setItem("dailyQuestsLeft", 1)
    }
    get("questtitle").innerHTML = quests["stuff"][indexOfQuest(current_quest())]["name"];
    if (localStorage.quest.substring(0, 1) == "n") {
      get("questfinished").innerText = "Nie skończone";
    } else if ((localStorage.quest.substring(0, 1) == "?")) {
      get("questtitle").innerText = "Nie ma misji";
      get("questfinished").innerText = "Kliknij na nową misję";
    } else if (localStorage.quest.substring(0, 1) == "c") {
      get("questfinished").innerText = "Skończone, kliknij";
    }
    get("questamount").innerText = `${give_token_string(localStorage.dailyQuestsLeft, "Została", "Zostało", "Zostały")} ci ${localStorage.dailyQuestsLeft} ${give_token_string(localStorage.dailyQuestsLeft, "misja", "misji", "misje")} ${give_token_string(localStorage.dailyQuestsLeft, "normalna", "normalnych", "normalne")}`;
  }
}

if (!localStorage.weeklyQuest) {
  localStorage.setItem("weeklyQuest", JSON.stringify({ "id": "ZNS", "status": "uncompleted", "progress": "0", "date_started": date, "last_date_progressed": "XXX"}));
}
let weekly_quest = JSON.parse(localStorage.weeklyQuest);
if (weekly_quest["id"] == "XXX") {
  localStorage.setItem("weeklyQuest", JSON.stringify({ "id": "ZNS", "status": "uncompleted", "progress": "0", "date_started": date, "last_date_progressed": "XXX" }));
}
weekly_quest = JSON.parse(localStorage.weeklyQuest);

if (!localStorage.weeklyQuestsDone) {
  localStorage.setItem("weeklyQuestsDone", 0);
}

let quests_selected = "daily";

function change_quest_type() {
  if (quests_selected == "daily") {
    get("weekly_quests").style.display = "none";
    get("daily_quests").style.display = "inline";
    openquests();
  } else {
    get("weekly_quests").style.display = "inline";
    get("daily_quests").style.display = "none";

    let current_date = new Date();
    current_date.setHours(0, 0, 0, 0);

    let start_date = new Date();
    start_date.setHours(0, 0, 0, 0);
    if (current_date.getDate() < parseInt(weekly_quest["date_started"])) {
      start_date.setMonth(start_date.getMonth() - 1)
    }
    start_date.setDate(parseInt(weekly_quest["date_started"]));

    let end_date = new Date();
    end_date.setHours(0, 0, 0, 0);
    if (current_date.getDate() < parseInt(weekly_quest["date_started"])) {
      end_date.setMonth(end_date.getMonth() - 1)
    }
    end_date.setDate(start_date.getDate() + 7);

    let days_until_next = Math.round((end_date - current_date) / (86400000));

    if (days_until_next < 1) {
      let type = weekly_quests["stuff"].findIndex(quest => quest["id"] === weekly_quest["id"]); // sets type to index of current weekly quest
      type += getRandomInt(2);
      if (type > weekly_quests["stuff"].length - 1) {
        type -= weekly_quests["stuff"].length;
      }
      if (type < 0) {
        type += weekly_quests["stuff"].length;
      }
      console.log(type)
      weekly_quest["id"] = weekly_quests["stuff"][type]["id"];

      weekly_quest["status"] = "uncompleted";
      weekly_quest["progress"] = "0";
      weekly_quest["date_started"] = date;
      weekly_quest["last_date_progressed"] = "XXX";

      days_until_next = 7;
    }

    let quest_data = weekly_quests["stuff"].find(thing => thing["id"] === weekly_quest["id"]);

    if (days_until_next === 1) {
      get("weekly_quests").querySelector("div").innerHTML = `Dostaniesz nową tygodniową misję za 1 dzień`;
    } else {
      get("weekly_quests").querySelector("div").innerHTML = `Dostaniesz nową tygodniową misję za ${days_until_next} dni`;
    }

    get("weekly_quests").querySelector("span").innerHTML = quest_data["name"].replace("{number}", quest_data["number"]);

    if (weekly_quest["status"] !== "claimed" && parseInt(weekly_quest["progress"]) >= parseInt(quest_data["number"])) {
      weekly_quest["status"] = "completed";
    }
    if (weekly_quest["status"] === "claimed") {
      get("weekly_quests").querySelectorAll("span")[1].innerHTML = `Skończone`;
    } else if (weekly_quest["status"] === "completed") {
      get("weekly_quests").querySelectorAll("span")[1].innerHTML = `Kliknij aby skończyć`;
    } else {
      get("weekly_quests").querySelectorAll("span")[1].innerHTML = `${weekly_quest["progress"]}/${quest_data["number"]}`;
    }
    get("weekly_quests").getElementsByClassName("bar")[0].style.width = `${weekly_quest["progress"] / quest_data["number"] * 100}%`;

    if (weekly_quest["last_date_progressed"] != current_date.getDate() && parseInt(weekly_quest["progress"]) < parseInt(quest_data["number"])) {
      get("weekly_quests").innerHTML = get("weekly_quests").innerHTML.replace("{max_daily_progress}", quest_data["max_daily_progress"]);
    } else {
      get("weekly_quests").innerHTML = get("weekly_quests").innerHTML.replace("{max_daily_progress}", "0");
    }

    get("weekly_quests").querySelector("button").addEventListener("click", async function () {
      if (weekly_quest["status"] == "completed") {
        let oldtokens = tokens;
        hidepopup();
        plusanimation2(oldtokens, oldtokens + 20);
        await sleep(2300);
        animationhappening = false;
        weekly_quest["status"] = "claimed";
        localStorage.setItem("weeklyQuest", JSON.stringify(weekly_quest));
        get("weekly_quests").querySelectorAll("span")[1].innerHTML = `Skończone`;
        await sleep(400);
      }
    });
    localStorage.setItem("weeklyQuest", JSON.stringify(weekly_quest));
  }
}

get("daily_quests_button").addEventListener("click", function () {
  get("weekly_quests_button").style.opacity = "0.5";
  get("daily_quests_button").style.opacity = "1";
  quests_selected = "daily";
  change_quest_type();
});

get("weekly_quests_button").addEventListener("click", function () {
  get("daily_quests_button").style.opacity = "0.5";
  get("weekly_quests_button").style.opacity = "1";
  quests_selected = "weekly";
  change_quest_type();
});
