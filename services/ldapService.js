const {client} = require('../config/conexaoLdap')

async function criarUsuario(dados) {
    const {login, nome, telefone} = dados

    const userDN = `uid=${login},ou=users,dc=desafio,dc=com`;

    const entradaDados = {
        objectClass: ['top','person', 'organizationalPerson', 'inetOrgPerson'],
        cn: nome,
        sn: nome.split(' ').pop() || login,
        uid: login,
        telephoneNumber: telefone
    }


    try {
        await client.add(userDN, entradaDados);
        console.log(`✅  Usuário '${login}' criado com sucesso na ou=users.`);
    } catch (error) {
        if (error.name === 'EntryAlreadyExistsError') {
            console.warn(`⚠️  Usuário '${login}' já existe na base. Pulando criação.`);
        } else {
            throw error;
        }
    }   
}


async function criarGrupo(nomeGrupo, loginUsuario = null) {
    const grupoDN = `cn=${nomeGrupo},ou=groups,dc=desafio,dc=com`;

    const membros = ['cn=admin,dc=desafio,dc=com'];

    if (loginUsuario) {
        membros.push(`uid=${loginUsuario},ou=users,dc=desafio,dc=com`);
    }

    const entradaGrupo = {
        objectClass: ['top', 'groupOfNames'],
        cn: nomeGrupo,
        member: membros
    };

    try {
        await client.add(grupoDN, entradaGrupo);
        console.log(`✅ Grupo '${nomeGrupo}' verificado/criado com sucesso na ou=groups.`);
    } catch (error) {
        if (error.name === 'EntryAlreadyExistsError') {            if (loginUsuario) {
                try {
                    const operacaoAdicionar = {
                        operation: 'add',
                        modification: { member: [`uid=${loginUsuario},ou=users,dc=desafio,dc=com`] }
                    };
                    await client.modify(grupoDN, operacaoAdicionar);
                } catch (e) { /* Ignora se ele já for membro */ }
            }
        } else {
            throw error;
        }
    }
}

async function modificarGrupoUsuario(loginUsuario, grupoOrigem, grupoDestino) {
    const userDN = `uid=${loginUsuario},ou=users,dc=desafio,dc=com`;
    const grupoOrigemDN = `cn=${grupoOrigem},ou=groups,dc=desafio,dc=com`;
    const grupoDestinoDN = `cn=${grupoDestino},ou=groups,dc=desafio,dc=com`;

    const ldap = require('ldapjs-promise');

    try {
        
        const operacaoRemover = new ldap.Change({
            operation: 'delete',
            modification: new ldap.Attribute({
                type: 'member',
                vals: [userDN]
            })
        });
        
        await client.modify(grupoOrigemDN, operacaoRemover);
        console.log(`   🔧 [LDAP-SERVICE] Usuário '${loginUsuario}' REMOVIDO do grupo [${grupoOrigem}].`);

        const operacaoAdicionar = new ldap.Change({
            operation: 'add',
            modification: new ldap.Attribute({
                type: 'member',
                vals: [userDN]
            })
        });

        await client.modify(grupoDestinoDN, operacaoAdicionar);
        console.log(`   🔧 [LDAP-SERVICE] Usuário '${loginUsuario}' ADICIONADO ao grupo [${grupoDestino}].`);

    } catch (error) {
        console.error(`❌ [LDAP-SERVICE] Erro ao mover usuário de grupo:`, error.message);
        throw error;
    }
}

module.exports = {
    criarUsuario,
    criarGrupo,
    modificarGrupoUsuario
};