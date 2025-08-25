//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
function adicionarAmigo() {
            let nomeAmigo = document.getElementById('amigo').value;
            let listaAmigos = document.getElementById('listaAmigos');

            if (nomeAmigo.trim() === "") {
                alert("Por favor, digite um nome válido.");
                return;
            }

            let li = document.createElement('li');
            li.textContent = nomeAmigo.trim();
            listaAmigos.appendChild(li);

            document.getElementById('amigo').value = '';
            document.getElementById('amigo').focus();
        }

        function sortearAmigo() {
            let amigos = document.querySelectorAll('#listaAmigos li');
            amigos = Array.from(amigos).map(li => li.textContent);

            if (amigos.length < 4) {
                alert("Adicione pelo menos 4 amigos para o sorteio funcionar corretamente.");
                return;
            }

            let amigosSorteio = [...amigos];
            let recebedores = [...amigos];
            let sorteioBemSucedido = false;
            let resultado = [];

            while (!sorteioBemSucedido) {
                sorteioBemSucedido = true;
                recebedores.sort(() => Math.random() - 0.5);
                resultado = [];

                for (let i = 0; i < amigosSorteio.length; i++) {
                    let doador = amigosSorteio[i];
                    let recebedor = recebedores[i];

                    if (doador === recebedor) {
                        sorteioBemSucedido = false;
                        break;
                    }
                    resultado.push(`🎁 ${doador} --> ${recebedor} 🎁`);
                }
            }

            let resultadoUL = document.getElementById('resultado');
            resultadoUL.innerHTML = '';

            resultado.forEach(par => {
                let li = document.createElement('li');
                li.textContent = par;
                resultadoUL.appendChild(li);
            });
        }