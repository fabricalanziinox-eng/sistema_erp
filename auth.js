const usuarios = [
  {user:"teylisson pereira araujo", senha:"a1b2c3", tipo:"vendedor"},
  {user:"rosicler aparecida pergher", senha:"d4e5f6", tipo:"vendedor"},
  {user:"gabrielle rodrigues", senha:"g7h8i9", tipo:"vendedor"},
  {user:"fabiano lanzi", senha:"j1k2l3", tipo:"gestor"},
  {user:"jessica pires", senha:"m4n5o6", tipo:"gestor"},
  {user:"tiago", senha:"p7q8r9", tipo:"gestor"},
  {user:"richard couto", senha:"admin1", tipo:"adm"}
];

function login(){
  const user = usuario.value.toLowerCase();
  const senha = senhaInput.value;

  const u = usuarios.find(x=>x.user===user && x.senha===senha);

  if(u){
    localStorage.setItem("user", u.user);
    localStorage.setItem("tipo", u.tipo);
    location.href="index.html";
  } else {
    alert("Login inválido");
  }
}