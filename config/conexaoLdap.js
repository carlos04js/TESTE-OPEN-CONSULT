const ldap = require('ldapjs-promise')

const client = ldap.createClient({
    url: 'ldap://localhost:389'
});

async function conectarLdap() {
    try{
        await client.bind('cn=admin,dc=desafio,dc=com', 'adminpassword');;
        console.log('conexão com docker realizada')
        return(client);
    }catch(error){
        console.log('Erro na conexão')
        throw error;
    }
}

module.exports = {client, conectarLdap}