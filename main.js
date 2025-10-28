let gatti = 44;
let filagatti = 5;

 let file = Math.floor (gatti / filagatti);
 let mancanti = gatti % filagatti;
 let nuovafila = Math.ceil(mancanti / filagatti)

console.log(`Ci sono ${file} file di gatti e ne mancano ${nuovafila} per una nuova fila, con un avanzo di ${mancanti} gatti.`);

