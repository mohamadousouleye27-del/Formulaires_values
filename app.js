const form = document.querySelector('#form');
const nom = document.querySelector('#nom');
const email = document.querySelector('#email');
const age = document.querySelector('#age');
const message = document.querySelector('#message');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    message.style.color = 'red';

    let nomSaisi = nom.value.trim();
    let emailSaisi = email.value.trim();
    let ageSaisi = age.value.trim();

    if (nomSaisi === '') {
        message.textContent = 'le nom est obligatoire.';
    }
    if (!emailSaisi.includes('@')) {
        message.textContent = 'Veuillez entrer une adresse email valide.';
    }
    if(ageSaisi<18){  
        message.textContent = 'Vous devez avoir au moins 18 ans.';
    }
    if (nomSaisi !== '' && emailSaisi.includes('@') && ageSaisi >= 18) {
        message.style.color = 'green';
        message.textContent = ' Bienvenue ' + nomSaisi + ' ! Votre inscription est confirmée. !';

        console.log(
            {
                "nom": nomSaisi,
                "email": emailSaisi,
                "age": ageSaisi
            });
    }
        form.reset();
        nom.focus();

    })    
