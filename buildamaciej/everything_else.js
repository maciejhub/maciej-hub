if (!localStorage.casinoTokens) {
  localStorage.setItem("casinoTokens", 1)
}
let tokens = parseInt(localStorage.casinoTokens);

function add_tokens(value) {
  if (typeof(value) !== "number") {
    console.log("add_tokens was given a non-number");
    return;
  }
  tokens += value;
  get("tokencounter").innerText = `${tokens} ${give_token_string(tokens, "token", "tokenów", "tokeny")}`;
  localStorage.setItem("casinoTokens", tokens)
}



add_tokens(0);
