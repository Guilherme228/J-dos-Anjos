function login() {
      const email = document.getElementById('email').value;
      const senha = document.getElementById('senha').value;

      if(email === '' || senha === '') {
        alert('Preencha todos os campos!');
        return;
      }

      if(email === 'admin@empresa.com' && senha === '1234') {
        alert('Login realizado com sucesso!');
      } else {
        alert('Email ou senha incorretos!');
      }
    }