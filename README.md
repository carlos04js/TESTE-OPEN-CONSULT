# TESTE-OPEN-CONSULT

# 🏢 Sistema de Integração de Identidades OpenLDAP (Node.js)

Olá! Sou o Carlos Augusto e este é o meu projeto de gerenciamento de usuários e grupos em uma base LDAP, desenvolvido como uma esteira automatizada de dados a partir de instruções em arquivos XML.

---

## 🎯 1. O Desafio e Regras de Negócio

O objetivo principal do projeto é a criação de scripts em JavaScript capazes de ler arquivos XML de forma dinâmica, interpretar suas intenções (metadados), higienizar as informações e refletir essas mudanças em um servidor OpenLDAP rodando via Docker.

A esteira de execução simula o seguinte cenário cronológico real:

1. **Criação de Usuário (`add_user.xml`):** Cadastrar o usuário `teste1` estruturando suas informações nativas e vinculando-o inicialmente aos grupos **Grupo1** e **Grupo2**.
2. **Criação de Grupo Isolado (`AddGrupo3.xml`):** Registrar dinamicamente novas entidades de grupos na árvore de diretórios baseando-se em tags de identificação customizadas.
3. **Modificação de Usuário (`ModifyUsuario.xml`):** Alterar o estado do usuário na base, removendo-o do **Grupo2** e realocando-o no **Grupo3**, mantendo o seu pertencimento intacto ao **Grupo1**.

---

## 📂 2. Arquitetura e Estrutura do Projeto

```text
desafio-ldap/
├── config/
│   └── conexaoLdap.js
├── services/
│   ├── xmlParse.js
│   └── ldapService.js
├── dados_xml/
│   ├── AddUsuario1 (1).xml
│   ├── AddGrupo3 (1).xml
│   └── ModifyUsuario (1).xml
├── index.js
```

---

## 🛠️ 3. Como Rodar o Projeto

Certifique-se de que o seu container Docker do OpenLDAP está ativo.

Na raiz do projeto, instale as dependências necessárias do Node.js:

```bash
npm install
```

Execute o orquestrador para processar toda a esteira de arquivos XML de uma só vez:

```bash
node index.js
```

---

## 📋 4. Fluxo de Processamento

O orquestrador (`index.js`) executa automaticamente a sequência de processamento dos arquivos XML, garantindo que as operações sejam aplicadas na ordem correta:

1. Criação do usuário e associação inicial aos grupos.
2. Criação de novos grupos identificados nos metadados XML.
3. Atualização das associações de grupos do usuário conforme as instruções de modificação.

Esse fluxo simula um cenário corporativo de integração e manutenção de identidades em diretórios LDAP.

---

## 🖥️ 5. Validação Visual na Interface Gráfica (phpLDAPadmin)

Para auditar e testar o resultado final das inserções e da transferência de grupos executada pelo script, siga o guia de acesso:

1. Abra o seu navegador de internet e acesse:

   👉 http://localhost:8080

2. No menu lateral esquerdo, clique em **Login**.

3. No campo **Login DN**, preencha com as credenciais do administrador do ambiente:

   ```text
   cn=admin,dc=desafio,dc=com
   ```

4. No campo **Password**, insira a senha definida no container:

   ```text
   adminpassword
   ```

5. Expanda a árvore de diretórios clicando nos ícones de **+** na barra lateral.

6. Navegue pela estrutura LDAP para validar:

   * A criação do usuário `teste1`;
   * A existência dos grupos `Grupo1`, `Grupo2` e `Grupo3`;
   * A remoção do usuário do `Grupo2`;
   * A inclusão do usuário no `Grupo3`;
   * A permanência do vínculo com o `Grupo1`.

Essa validação permite comprovar visualmente que todas as regras de negócio definidas nos arquivos XML foram corretamente aplicadas no OpenLDAP.
