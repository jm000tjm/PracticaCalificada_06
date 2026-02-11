  let usuario = "", clave = "" , intentos = 0 ;
  do {
    if( intentos > 0 ) { 
      alert(`Credenciales incorrectas, intente denuevo...\n
      Este es su intento número: ${intentos} le queda(n) ${3-intentos} más.`); 
    }
    usuario = prompt(`
    Bienvenido\n
    Introduzca su nombre de usuario:\n
    `) ;
    clave = prompt(`\n    
    Introduzca su clave:\n
    `) ;  
    intentos++; 
  } while ( usuario != "uuu" && clave != "ccc" && intentos < 3 ) ; 

  let opcion = 0 , saldo = 10000.0 , retiro = 0.0 , deposito = 0.0 ;
  if (usuario == "uuu" && clave == "ccc") {
    do{ 
      do {
        opcion = parseInt( prompt(`
        Bienvenido
        ¿Qué movimiento desea hacer?
        1 - Consulta de Saldo.
        2 - Depósito.
        3 - Retiro.
        4 - Salir.
        `) );
      } while ( opcion!=1 && opcion!=2 && opcion!=3 && opcion!=4 && Number.isNaN(opcion) );

      switch (opcion) {
        case 1: 
          alert(`Su saldo actual es de $ ${saldo.toFixed(2)}`);
          console.log(`Su saldo actual es de $ ${saldo.toFixed(2)}`);
        break;
        case 2:
          deposito = parseFloat( prompt (`Introduzca la cantidad que desea depositar: $ `));
          saldo += deposito;

          alert(`
          Su depósito por $ ${deposito} se ha realizado en forma exitosa.\n
          Su saldo después del depósito es: $ ${saldo.toFixed(2)}`);
          console.log(`Su saldo después del depósito es: $ ${saldo.toFixed(2)}`);
        break;
        case 3:
          retiro = parseFloat( prompt (`Introduzca la cantidad que desea retirar: $ `));
          if( retiro > saldo ){
            alert(`No procede el retiro, por saldo insuficiente.`);
            console.log(`No procede el retiro, por saldo insuficiente.`);
          } else{
            saldo -= retiro;
            alert(`
            Su retiro por $ ${retiro} se ha realizado en forma exitosa.\n
            Su saldo después del retiro es: $ ${saldo.toFixed(2)}`); 
            console.log(`Su retiro por $ ${retiro} se ha realizado en forma exitosa.\n
            Su saldo después del retiro es: $ ${saldo.toFixed(2)}`);       
          }
        break;
      }
    }while( opcion != 4 );  
  } else {
    if( intentos == 3 ) { 
      alert(`ACCESO BLOQUEADO, usted ha llegado al límte de 3 intentos fallidos, inténtelo nuevamente después de 24 horas.`);
      console.log("ACCESO BLOQUEADO, usted ha llegado al límte de 3 intentos fallidos, inténtelo nuevamente después de 24 horas."); 
    }
  }