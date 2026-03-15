
// PUNTO 1
//Inseriamo in pagina l’immagine della lampadina spenta che trovate in allegato e accanto un bottone con la scritta “Accendi”.
// Al click del bottone, la lampadina dovrà accendersi (dovremo quindi utilizzare l’immagine della lampadina accesa, sempre in allegato)

const imgElement = document.querySelector('.img');
    imgElement.src = './img/white_lamp.png';
    imgElement.alt = 'lamp';

const imgLight = document.querySelector('.imgLight');
    imgLight.src = './img/yellow_lamp.png';
    imgLight.alt = 'light';
    
const btnElement = document.querySelector('.buttonElement')
    console.log(btnElement);


btnElement.addEventListener('click', function() {
     imgElement.classList.add('d-none')
     imgLight.classList.remove('d-none')
     console.log('accendi');
    })
    





// BONUS

// Facciamo accendi e spegni:

// Al primo click la lampadina si accende e nel bottone compare la scritta "Spegni"
// Al secondo click la lampadina si spegne e nel bottone compare la scritta "Accendi"
// E così via...

// Per fare questo bonus potremmo aver bisogno di del metodo string.includes() 😉



const imgElement = document.querySelector('.img');
    imgElement.src = './img/white_lamp.png';
    imgElement.alt = 'lamp';

const imgLight = document.querySelector('.imgLight');
    imgLight.src = './img/yellow_lamp.png';
    imgLight.alt = 'light';
    
const btnElement = document.querySelector('.buttonElement')
    console.log(btnElement);

    btnElement.addEventListener('click',function() {
    console.log('click');
    if (btnElement.innerHTML.includes('Accendi')) {
        console.log('Accendo lampada');
         imgElement.classList.add('d-none');
         imgLight.classList.remove('d-none')
         btnElement.innerHTML= 'Spegni'

          
    }else{
        console.log('Spegni lampada')
    console.log('Spengo lampada');
    imgElement.classList.remove('d-none'); 
    imgLight.classList.add('d-none')
    btnElement.innerHTML = 'Accendi';  
        
    }
       
    })














