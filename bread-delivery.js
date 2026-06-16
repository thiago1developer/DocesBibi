/* ==================================
   ENTREGA DE PÃES
================================== */

function cartHasBread(){

  if(!Array.isArray(cart)){
    return false;
  }

  return cart.some(
    item => item.category === "pao"
  );

}

/* ==================================
   CRIA AVISO ABAIXO DA DATA
================================== */

function createBreadWarning(){

  const deliveryInput =
  document.getElementById(
    "deliveryDate"
  );

  if(
    !deliveryInput ||
    document.getElementById(
      "breadDateWarning"
    )
  ){
    return;
  }

  const warning =
  document.createElement("small");

  warning.id =
  "breadDateWarning";

  warning.textContent =
  "Os pães são produzidos apenas aos sábados e domingos.";

  warning.style.display =
  "none";

  warning.style.color =
  "#dc3545";

  warning.style.fontWeight =
  "600";

  warning.style.marginTop =
  "8px";

  warning.style.display =
  "block";

  warning.style.visibility =
  "hidden";

  deliveryInput.insertAdjacentElement(
    "afterend",
    warning
  );

}

/* ==================================
   VERIFICA SE A DATA É FIM DE SEMANA
================================== */

function isWeekendDate(dateString){

  if(!dateString){
    return false;
  }

  const date =
  new Date(
    dateString +
    "T12:00:00"
  );

  const day =
  date.getDay();

  return day === 0 || day === 6;

}

/* ==================================
   VALIDA DATA DE ENTREGA
================================== */

function validateBreadDate(){

  const deliveryInput =
  document.getElementById(
    "deliveryDate"
  );

  if(!deliveryInput){
    return true;
  }

  if(!cartHasBread()){
    return true;
  }

  return isWeekendDate(
    deliveryInput.value
  );

}

/* ==================================
   MOSTRAR / ESCONDER AVISO
================================== */

function updateBreadWarning(){

  const warning =
  document.getElementById(
    "breadDateWarning"
  );

  const deliveryInput =
  document.getElementById(
    "deliveryDate"
  );

  if(
    !warning ||
    !deliveryInput
  ){
    return;
  }

  if(
    cartHasBread() &&
    deliveryInput.value &&
    !validateBreadDate()
  ){

    warning.style.visibility =
    "visible";

  }else{

    warning.style.visibility =
    "hidden";

  }

}

/* ==================================
   MONITORA ALTERAÇÃO DA DATA
================================== */

function setupBreadDateValidation(){

  const deliveryInput =
  document.getElementById(
    "deliveryDate"
  );

  if(!deliveryInput){
    return;
  }

  deliveryInput.addEventListener(
    "change",
    updateBreadWarning
  );

  deliveryInput.addEventListener(
    "input",
    updateBreadWarning
  );

}

/* ==================================
   FUNÇÃO PARA CHAMAR NO SUBMIT
================================== */

/* function validateBreadOrder(){

  if(
    cartHasBread() &&
    !validateBreadDate()
  ){

    alert(
      "Os pães são produzidos apenas aos sábados e domingos. Escolha uma data de final de semana."
    );

    return false;

  }

  return true;

} */

/* ==================================
   INICIALIZAÇÃO
================================== */

document.addEventListener(
  "DOMContentLoaded",
  function(){

    createBreadWarning();

    setupBreadDateValidation();

  }
);