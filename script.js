
alert("-----------HOLA DARI :v -----------");


const Cajas = document.querySelector('#caja2');
Cajas.style.transition = 'transition 0.4s';

Cajas.addEventListener('mouseover', () =>{
    Cajas.style.transform = 'scale(1.2)';
});

Cajas.addEventListener('mouseout', () => {
    Cajas.style.transform = 'scale(1)';
});

//-------------------------------------------------------------
const Caja3 = document.querySelector('#caja3');
Caja3.style.transition = 'transition 0.4s';

Caja3.addEventListener('mouseover', () =>{
    Caja3.style.transform = 'scale(1.2)';
});

Caja3.addEventListener('mouseout', () => {
    Caja3.style.transform = 'scale(1)';
});

//-------------------------------------------------------------

const Caja4 = document.querySelector('#caja4');
Caja4.style.transition = 'transition 0.4s';

Caja4.addEventListener('mouseover', () =>{
    Caja4.style.transform = 'scale(1.2)';
});

Caja4.addEventListener('mouseout', () => {
    Caja4.style.transform = 'scale(1)';
});

//-------------------------------------------------------------
const Caja5 = document.querySelector('#caja5');
Caja5.style.transition = 'transition 0.4s';

Caja5.addEventListener('mouseover', () =>{
    Caja5.style.transform = 'scale(1.2)';
});

Caja5.addEventListener('mouseout', () => {
    Caja5.style.transform = 'scale(1)';
});
//--------------------------------------------------------------
const cambio = document.querySelectorAll('.caja2, .caja3, .caja4, .caja5');

const mensajes = {
    caja2: "TE " + "\u2764\uFE0F",
    caja3: "Quiero" + "\u2728",
    caja4: "MUCHO " + "\uD83D\uDE00" ,
    caja5: "DARI "+ "\u2764\uFE0F"
};

cambio.forEach(caja => {

    let texto = caja.querySelector('p');
    let textoOriginal = texto.textContent;

    caja.addEventListener('click', () => {

        if(texto.textContent === textoOriginal){
            texto.textContent = mensajes[caja.id];
        }else{
            texto.textContent = textoOriginal;
        }

    });

});

//-----------------------------------------------------------------
const cajas = document.querySelectorAll(".caja");

cajas.forEach(caja => {

    caja.addEventListener("touchstart", () => {
        caja.classList.add("touch");
    });

    caja.addEventListener("touchend", () => {
        caja.classList.remove("touch");
    });

});