Não há exigência formal de `README.md` se o enunciado da avaliação do professor Rossini não pedir explicitamente, mas **ter um `README.md` enxuto e claro na raiz do repositório é uma ótima prática** — ajuda quem for avaliar (ou você mesmo no futuro) a rodar o projeto sem precisar abrir os arquivos de configuração para descobrir portas, bancos ou rotas.

### O que vale colocar num `README.md` curto e direto

* **Título e objetivo:** nome do sistema (`Centro de Atividades — Reserva de Equipamentos`) e breve descrição da arquitetura híbrida (MySQL + MongoDB).
* **Tecnologias utilizadas:** Node.js, Express, Handlebars (`hbs`), Sequelize (MySQL), Mongoose (MongoDB) e Bootstrap 5.
* **Pré-requisitos e bancos de dados:**
* Node.js instalado.
* Instâncias de MySQL (porta `3306`, banco `reservas_equipamentos`) e MongoDB (porta `27017`, banco `reservas_equipamentos`) em execução (por exemplo, via Docker).


* **Como executar:**
1. `npm install`
2. `npm start`
3. Acessar `http://localhost:3000/povoamento` (uma única vez, com os bancos vazios) para criar as tabelas e carregar os dados iniciais.


* **Principais rotas:** `/` (home e pesquisa), `/equipamento/dashboard`, `/equipamento/detalhes/:id`, `/equipamento/quantidade/:id`, `/equipamento/reservar/:id` e `/reserva`.

