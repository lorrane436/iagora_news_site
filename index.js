function register(){
    window.location.href = '/auth/login.html'
}

function sendRegister(){
    const nome = document.getElementById('nomeRegister').value
    const email = document.getElementById('emailRegister').value
    const password = document.getElementById('passwordRegister').value
    const passwordConfirm = document.getElementById('passwordConfirm').value
    const check = document.getElementById('check').checked
    if(check){
        if(nome.trim() !== '' && email.trim() !== '' && password.trim() !== '' && passwordConfirm.trim() !== ''){
            if(password === passwordConfirm){
                window.location.href = '/index.html'
            }else{
                alert('Senhas não batem...')
            }
        }else{
            alert('Não deixe campos em branco...')
        }
    }else{
        alert('Concorde com os termos antes de continuar...')
    }
}

function sendLogin(){
    const email = document.getElementById('emailLogin').value
    const password = document.getElementById('passwordLogin').value
    if(email.trim() !== '' && password.trim() !== ''){
        window.location.href = '/index.html'
    }else{
        alert('Não deixe campos em branco')
    }
}