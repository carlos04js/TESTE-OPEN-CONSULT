const fs = require("fs");
const { DOMParser } = require("xmldom");
const xpath = require("xpath");

function extrairDadosDoXml(caminhoArquivo) {
  const xmlString = fs.readFileSync(caminhoArquivo, "utf-8");
  const doc = new DOMParser().parseFromString(xmlString, "text/xml");

  const acao = xpath.select("name(/*)", doc); 
  const tipoObj = xpath.select("string(/*/@class-name)", doc); 

  let nomeFinal = "";
  let loginLimpo = "";
  let grupoRemover = "";
  let grupoAdicionar = "";
  let grupos = [];
  if (acao === "modify" && tipoObj === "Usuario") {
    const loginRaw = xpath.select("string(//association)", doc);
    loginLimpo = loginRaw ? loginRaw.trim().toLowerCase() : "";

    grupoRemover = xpath.select("string(//modify-attr[@attr-name='Grupo']/remove-value/value)", doc).trim();

    grupoAdicionar = xpath.select("string(//modify-attr[@attr-name='Grupo']/add-value/value)", doc).trim();
  } 
  else if (tipoObj === "Grupo") {
    nomeFinal = xpath.select("string(//add-attr[@attr-name='Identificador']/value)", doc).trim();
  } 
  else {
    nomeFinal = xpath.select("string(//add-attr[@attr-name='Nome Completo']/value)", doc).trim();
    
    const loginRaw = xpath.select("string(//add-attr[@attr-name='Login']/value)", doc);
    loginLimpo = loginRaw ? loginRaw.trim().toLowerCase() : "";

    const telefoneRaw = xpath.select("string(//add-attr[@attr-name='Telefone']/value)", doc);
    const telefoneLimpo = telefoneRaw ? telefoneRaw.replace(/\D/g, "") : ""; 

    const nósDeGrupos = xpath.select("//add-attr[@attr-name='Grupo']/value/text()", doc);
    grupos = nósDeGrupos.map((nó) => nó.nodeValue.trim());
    
    return {
      operacao: acao,
      entidade: tipoObj,
      dados: { nome: nomeFinal, login: loginLimpo, telefone: telefoneLimpo, grupos }
    };
  }

  return {
    operacao: acao,
    entidade: tipoObj,
    dados: {
      nome: nomeFinal,
      login: loginLimpo,
      grupoOrigem: grupoRemover,   
      grupoDestino: grupoAdicionar 
    },
  };
}

module.exports = { extrairDadosDoXml };