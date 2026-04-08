const SN = ["sim","nao"];

const base = {
  material: ["inox 304","inox 430"],
  cor: ["preto","branco"],
  grelhas: SN,
  lado_grelha: ["esquerdo","direito"],
  firebox: SN,
  firebox_lado: ["esquerdo","direito"],
  volante_ou_manivela: SN,
  lado_volante_manivela: ["esquerdo","direito"]
};

const catalogo = {

  "Rotativa Premium": {
    ...base,
    modelos: ["premium","premium lateral"]
  },

  "Parrilla": {
    ...base,
    modelos: ["LZ 5000","LZ 3000"]
  }

};