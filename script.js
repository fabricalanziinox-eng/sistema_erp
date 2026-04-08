if (!localStorage.getItem("user")) {
  localStorage.setItem("user","admin");
}

const linha = document.getElementById("linha");
const campos = document.getElementById("campos");

window.onload = () => carregarLinhas();

// MENU
function mostrar(tela) {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("pedido").style.display = "none";
  document.getElementById(tela).style.display = "block";
}

// LINHAS
function carregarLinhas() {
  linha.innerHTML = "";

  Object.keys(catalogo).forEach(l => {
    let o = document.createElement("option");
    o.value = l;
    o.innerText = l;
    linha.appendChild(o);
  });

  carregarOpcoes();
}

// CAMPOS
function criarCampo(campo, config) {

  let wrap = document.createElement("div");
  wrap.className = "campo";
  wrap.id = "wrap_" + campo;

  let label = document.createElement("label");
  label.innerText = campo;

  wrap.appendChild(label);

  if (Array.isArray(config)) {

    if (config === SN) {
      let div = document.createElement("div");
      div.className = "toggle";
      div.id = campo;
      div.setAttribute("data-value","nao");

      let sim = document.createElement("button");
      sim.innerText = "Sim";

      let nao = document.createElement("button");
      nao.innerText = "Não";
      nao.classList.add("ativo");

      sim.onclick = () => setToggle(div, sim, nao, "sim");
      nao.onclick = () => setToggle(div, nao, sim, "nao");

      div.append(sim,nao);
      wrap.appendChild(div);

    } else {
      let select = document.createElement("select");
      select.id = campo;

      config.forEach(op => {
        let o = document.createElement("option");
        o.value = op;
        o.innerText = op;
        select.appendChild(o);
      });

      select.onchange = aplicarRegras;
      wrap.appendChild(select);
    }
  }

  let hint = document.createElement("div");
  hint.className = "hint";
  hint.id = "hint_" + campo;

  wrap.appendChild(hint);

  return wrap;
}

// GERAR
function carregarOpcoes() {

  campos.innerHTML = "";
  const dados = catalogo[linha.value];

  Object.entries(dados).forEach(([campo, config]) => {
    campos.appendChild(criarCampo(campo, config));
  });

  aplicarRegras();
}

// GET
function getValor(campo) {
  let el = document.getElementById(campo);

  if (!el) return null;

  if (el.classList.contains("toggle")) {
    return el.getAttribute("data-value");
  }

  return el.value;
}

// SET
function setValor(campo, valor, motivo="") {

  let el = document.getElementById(campo);
  let wrap = document.getElementById("wrap_" + campo);

  if (!el) return;

  if (el.classList.contains("toggle")) {
    el.setAttribute("data-value", valor);
  } else {
    el.value = valor;
  }

  wrap.classList.add("auto");
  document.getElementById("hint_"+campo).innerText = motivo;
}

// REGRAS
function aplicarRegras() {

  document.querySelectorAll(".campo").forEach(c => c.classList.remove("auto"));

  let g = getValor("lado_grelha");

  if (g) {
    let oposto = g === "direito" ? "esquerdo" : "direito";
    setValor("firebox_lado", oposto, "Definido pela grelha");
  }

  let f = getValor("firebox_lado");

  if (f) {
    let oposto = f === "direito" ? "esquerdo" : "direito";
    setValor("lado_volante_manivela", oposto, "Definido pelo firebox");
  }
}

// MOCK
function enviar() {
  alert("Pedido salvo com sucesso 🚀");
}