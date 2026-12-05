

function quest_id_to_id(quest_id) {
  let thing = "";
  if (quest_id == "RM") {
    thing = "mandarynki";
  } else if (quest_id == "ZNT") {
    thing = "nokiatycoon";
  } else if (quest_id == "AS") {
    thing = "asmrbulka";
  } else if (quest_id == "KRT") {
    thing = "kart";
  } else if (quest_id == "ZNS") {
    thing = "zepsucnokie";
  } else if (quest_id == "MCC") {
    thing = "maciejclicker";
  }
  return thing;
}

function id_to_id(poop_id) {
  let id = undefined;
  id = poop_id.substring(1, poop_id.length);
  return quest_id_to_id(id);
}

let quest_element = get(id_to_id(localStorage.quest));
let quest = localStorage.quest;
let daily_quest_id = () => localStorage.quest.substring(1, localStorage.quest.length)
let code_field = undefined;

let weekly_quest = { "id": "XXX", "status": "XXX", "progress": "XXX", "date_started": "XXX", "last_date_progressed": "XXX" }
if (localStorage.weeklyQuest) {
  weekly_quest = JSON.parse(localStorage.weeklyQuest);
}
let weekly_quest_element = undefined;
if (get(quest_id_to_id(weekly_quest["id"]))) {
  weekly_quest_element = get(quest_id_to_id(weekly_quest["id"]));
}


if (localStorage.quest.charAt(0) == "n" && daily_quest_id() !== "S") {
  code_field = get("code_field").cloneNode(true);

  quest_element.addEventListener("load", function () {
    let iframe_width = quest_element.contentWindow.document.body.clientWidth - 2 * rem;
    quest_element.parentElement.appendChild(code_field);
    quest_element.parentElement.style.display = "flex";
    quest_element.parentElement.style.alignItems = "center";
    quest_element.parentElement.style.flexDirection = "column";
    if (shared === null || shared === "all") {
      code_field.style.display = "flex";
    }
    let button_width = code_field.querySelector("button").clientWidth;
    code_field.querySelector("input").style.width = `${iframe_width - (button_width)}px`;
    code_field.querySelector("button").addEventListener("click", function () {
      checkcode(code_field.querySelector("input"), false);
    });
    code_field.addEventListener("keydown", function(e) {
        if (e.key == "Enter") {
            checkcode(code_field.querySelector("input"), false);
        }
    });
  });
}

let same_uncompleted_quests = weekly_quest["id"] === daily_quest_id();
if (same_uncompleted_quests === true) { // i dont konw what im doing with this honestly
  if (localStorage.quest.charAt(0) === "n") {
    same_uncompleted_quests = false;
  }
}
if (daily_quest_id() === "S") {
  same_uncompleted_quests = true;
}

let new_code_field = undefined;

if (weekly_quest["status"] == "uncompleted" && !same_uncompleted_quests && weekly_quest["last_date_progressed"] != new Date().getDate()) {
  new_code_field = get("code_field").cloneNode(true);

  weekly_quest_element.addEventListener("load", function () {
    let iframe_width = weekly_quest_element.contentWindow.document.body.clientWidth - 2 * rem;
    weekly_quest_element.parentElement.appendChild(new_code_field);
    weekly_quest_element.parentElement.style.display = "flex";
    weekly_quest_element.parentElement.style.alignItems = "center";
    weekly_quest_element.parentElement.style.flexDirection = "column";
    if (shared === null || shared === "all") {
      new_code_field.style.display = "flex";
    }
    let button_width = new_code_field.querySelector("button").clientWidth;
    new_code_field.querySelector("input").style.width = `${iframe_width - (button_width)}px`;
    new_code_field.querySelector("button").addEventListener("click", function () {
      checkcode(new_code_field.querySelector("input"), false);
    });
    new_code_field.addEventListener("keydown", function(e) {
        if (e.key == "Enter") {
            checkcode(new_code_field.querySelector("input"), false);
        }
    });
  });
}

let lettertonumber = ["error", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

function letter(of, which) {
  return of.toString().substring(which - 1, which)
}

// let fart_dookie_dingaling_skibidi_sussy = false;

async function checkcode(input, do_stupid_things) {
  let code = input.value;
  let dates = new Date();
  let hour = dates.getHours().toString().padStart(2, "0").toString();
  let date = dates.getDate().toString().padStart(2, "0").toString();
  let weekly = false;

  let offset = Number(code.charAt(0));
  let number_code_array = code.split("");

  if (!isNaN(code.charAt(0)) && !isNaN(code.charAt(4))) {
    if (isNaN(offset) || isNumber(code.substring(1, 2)) || isNumber(code.substring(3, 4)) || !isNumber(code.substring(2, 3)) || !isNumber(code.substring(4, 5))) {
      input.value = "";
      input.placeholder = "Nie poprawny kod";
      return;
    }
  } else {
    let last_character = number_code_array[4];
    let first_character = number_code_array[0];
    // swap first and last letter
    if (do_stupid_things) {
      number_code_array[0] = last_character;
      number_code_array[4] = first_character;
    }

    // turn them both into numbers
    number_code_array[0] = lettertonumber.findIndex(thing => thing == number_code_array[0]).toString();
    number_code_array[4] = lettertonumber.findIndex(thing => thing == number_code_array[4]).toString();

    // turn second and fourth into letters
    number_code_array[1] = lettertonumber[number_code_array[1]];
    number_code_array[3] = lettertonumber[number_code_array[3]];

    // turn third into a number
    number_code_array[2] = lettertonumber.findIndex(thing => thing == number_code_array[2]).toString();

    // convert array and offset
    code = number_code_array.toString().replaceAll(",", "")
    offset = Number(code.charAt(0));
    weekly = true;
  }

  number_code_array[1] = lettertonumber.indexOf(letter(code, 2))
  number_code_array[3] = lettertonumber.indexOf(letter(code, 4))

  let date_array = [];
  let hour_array = [];

  date_array.push(number_code_array[1] - offset);
  date_array.push(number_code_array[3] - (offset + 2));
  if (date_array[0] + 9 == letter(date, 1)) {
    date_array[0] = date_array[0] + 9
  }
  if (date_array[1] + 9 == letter(date, 2)) {
    date_array[1] = date_array[1] + 9
  }

  let new_date = date_array.toString().replaceAll(",", "")

  hour_array.push(Number(letter(code, 3)) - (offset + 1));
  hour_array.push(Number(letter(code, 5)) - (offset + 3));
  if (hour_array[0] + 9 == letter(hour, 1)) {
    hour_array[0] = hour_array[0] + 9;
  }
  if (hour_array[1] + 9 == letter(hour, 2)) {
    hour_array[1] = hour_array[1] + 9;
  }

  let new_hour = hour_array.toString().replaceAll(",", "");

  //console.log(`date: ${new_date} vs ${date}`);
  //console.log(`hour: ${new_hour} vs ${hour}`);

  let finish_weekly_quest = () => {
    let weekly_quest = JSON.parse(localStorage.weeklyQuest);
    if (weekly_quest["id"] == "ZNS") {
      weekly_quest["progress"] = parseInt(weekly_quest["progress"]) + 50;
    } else if (weekly_quest["id"] == "RM") {
      weekly_quest["progress"] = parseInt(weekly_quest["progress"]) + 6;
    } else if (weekly_quest["id"] === "KRT") {
      weekly_quest["progress"] = parseInt(weekly_quest["progress"]) + 35;
    } else if (weekly_quest["id"] === "MCC") {
      weekly_quest["progress"] = parseInt(weekly_quest["progress"]) + 2000;
    }
    weekly_quest["last_date_progressed"] = new Date().getDate();
    localStorage.setItem("weeklyQuest", JSON.stringify(weekly_quest));
    localStorage.setItem("quest", localStorage.quest.replace("n", "c"));
    input.value = "";
  }

  if (code == localStorage.lastCodeEntered) {
    input.value = "";
    input.placeholder = "Wygeneruj nowy kod";
  } else if (date == new_date && hour == new_hour) {
    console.log(`${weekly_quest["id"]} vs ${localStorage.quest.substring(1, localStorage.quest.length)}`)
    if (weekly_quest["id"] === localStorage.quest.substring(1, localStorage.quest.length)) {
      finish_weekly_quest();
      input.placeholder = `Skończono obydwie misje!`;
    } else if (weekly) {
      finish_weekly_quest();
      input.placeholder = "Skończono kawałek tygodniowej misji!";
    } else {
      input.value = "";
      input.placeholder = "Skończone! Zobacz normalne misję w kasynie";
      localStorage.setItem("quest", localStorage.quest.replace("n", "c"));
    }

    localStorage.setItem("lastCodeEntered", code);
    await sleep(3000);
    if (weekly) {
      new_code_field.remove();
    } else {
      code_field.remove();
    }
  } else {
    if (weekly && !do_stupid_things) {
      checkcode(input, true);
      return;
    }
    input.value = "";
    input.placeholder = "Nie poprawny kod                                                                         ROBERT EINSTEIN: THOSE WHO KNOW";
  }
}
