import PlayQuiz from './src/assets/img/Playquiz.png'
import Relogio from './src/assets/img/Relogio.png'
import ToDoList from './src/assets/img/Todolist.png'
import InovaIf from './src/assets/img/Inovaif.png'
import Breve from './src/assets/img/Breve.png'
import AdviNumero from './src/assets/img/Adivinhenumero.png'
import Instituto from './src/assets/img/Instituto.png'
import Portifolio3 from './src/assets/img/Portifolio3.png'
import AdminBook from './src/assets/img/Adminbook.png'

const projetos = [
    {
        id: 1,
        img: PlayQuiz,
        pt: {
            titulo: 'Jogo: Play Quiz',
            tecnologias: 'HTML, CSS3, JAVASRIPT, JQUERY E API',
            descricao: 'Play Quiz desenvolvido com HTML5, CSS3 e JavaScript com framework JQuery.O jogo tem usabilidade simples. O usuário inicia o jogo, lê a pergunta e escolha uma das alternativas disponivel. A cada alternativa certa o jogador acumala 250 pontos a sua pontuação e 0 (zero) a cada alternativa escolhida errada. No back-end é utilizado JavaScript que utiliza o metodo GET para fazer requesição ao um API de perguntas e respotas que devolve objetos JSON e é tratado de maneira especifica. Cada vez que o usuário reinicia, ganha ou perde, o jogo traz novas perguntas o tornando-o ainda mais desafiador. OBS: O jogo está em inglês por não se ter encotrado uma API adequando de perguntas e resposta.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/play-quiz-game' },
                { label: 'Jogar', link: 'https://fernanda-borg3s.github.io/play-quiz-game/' },
            ],
        },
        en: {
            titulo: 'Game: Play Quiz',
            tecnologias: 'HTML, CSS3, JAVASCRIPT, JQUERY AND API',
            descricao: "Play Quiz built with HTML5, CSS3, and JavaScript using the jQuery framework. The game has simple usability: the player starts the game, reads the question, and chooses one of the available options. Each correct answer adds 250 points to the player's score, while each wrong answer adds 0 (zero). On the back end, JavaScript uses the GET method to request a questions-and-answers API that returns JSON objects, which are handled specifically for this game. Each time the player restarts, wins, or loses, new questions are loaded, making the game even more challenging. Note: The game is in English because no suitable API with questions and answers in Portuguese was found.",
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/play-quiz-game' },
                { label: 'Play', link: 'https://fernanda-borg3s.github.io/play-quiz-game/' },
            ],
        },
    },
    {
        id: 2,
        img: Relogio,
        pt: {
            titulo: 'Relógio Digital',
            tecnologias: 'HTML, CSS3 E JAVASRIPT',
            descricao: 'Relógio Digital para testar funções da classe Date do JavaScript. Foi utilizado o metódo getHours, getMinutes, getSeconds no qual com os valores retornados foi possível formatar em HH:MM:SS, além de, utilizando elementos DOM foi possível alterar a imagem de acordo com a hora.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/relogio-digital' },
            ],
        },
        en: {
            titulo: 'Digital Clock',
            tecnologias: 'HTML, CSS3 AND JAVASCRIPT',
            descricao: "Digital clock built to practice JavaScript's Date class methods. The getHours, getMinutes, and getSeconds methods were used, and the returned values were formatted as HH:MM:SS. DOM elements were also used to change the image according to the time of day.",
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/relogio-digital' },
            ],
        },
    },
    {
        id: 3,
        img: Instituto,
        pt: {
            titulo: 'Página Institucional',
            tecnologias: 'HTML, CSS3 E JAVASRIPT',
            descricao: 'Página Institucional completa desenvolvida para praticar HTML5, CSS3 e algumas funções básicas de JavaScript puro.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/web-page' },
            ],
        },
        en: {
            titulo: 'Institutional Website',
            tecnologias: 'HTML, CSS3 AND JAVASCRIPT',
            descricao: 'Complete institutional website developed to practice HTML5, CSS3, and some basic plain JavaScript functions.',
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/web-page' },
            ],
        },
    },
    {
        id: 4,
        img: ToDoList,
        pt: {
            titulo: 'Lista de Tarefas',
            tecnologias: 'HTML, CSS3 E JAVASRIPT',
            descricao: 'Lista de tarefas (To do List) desenvolvido com HTML5, CSS3 e JavaScript puro. Esse site permite colocar atividades que o usuário planeja fazer no dia a dia, marcar como concluída e depois excluir todos os itens da lista que foram adicionados. Na principal função do site, que é o armazenamento de dados (atividades digitadas pelo o usuário), foi utilizado, para praticar, a funcionalidade localStorage que permite adicionar, armazenar e excluir dados localmente em um navegador web.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/to-do-list' },
                { label: 'Site', link: 'https://fernanda-borg3s.github.io/to-do-list/' },
            ],
        },
        en: {
            titulo: 'To-Do List',
            tecnologias: 'HTML, CSS3 AND JAVASCRIPT',
            descricao: 'To-do list developed with HTML5, CSS3, and plain JavaScript. This site lets users add daily activities, mark them as completed, and delete all items from the list. To practice data storage (activities entered by the user), the localStorage feature was used, allowing data to be added, stored, and deleted locally in a web browser.',
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/to-do-list' },
                { label: 'Website', link: 'https://fernanda-borg3s.github.io/to-do-list/' },
            ],
        },
    },
    {
        id: 5,
        img: AdviNumero,
        pt: {
            titulo: 'Jogo: Adivinhe o Número',
            tecnologias: 'HTML, CSS3 E JAVASRIPT',
            descricao: 'Jogo desenvolvido com HTML5, CSS3 e JavaScript puro.Esse jogo conta com cinco fases distintas, cada qual, com comandos e regras específicas. O jogador passa para a próxima fase, com uma dificuldade maior, quando este acerta o número sorteado. Vence o jogo acertando todos os números sorteados da cincos fases, mas volta para o início quando se excede o número de tentativas disponíveis ou quando o tempo acaba.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/Qual-numero-game' },
                { label: 'Jogar', link: 'https://fernanda-borg3s.github.io/Qual-numero-game/' },
            ],
        },
        en: {
            titulo: 'Game: Guess the Number',
            tecnologias: 'HTML, CSS3 AND JAVASCRIPT',
            descricao: 'Game developed with HTML5, CSS3, and plain JavaScript. It has five distinct phases, each with its own commands and rules. The player moves on to the next, more difficult phase by guessing the drawn number. You win by guessing all the numbers in the five phases, but you go back to the start if you exceed the available attempts or run out of time.',
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/Qual-numero-game' },
                { label: 'Play', link: 'https://fernanda-borg3s.github.io/Qual-numero-game/' },
            ],
        },
    },
    {
        id: 6,
        img: InovaIf,
        pt: {
            titulo: 'Inova IF',
            tecnologias: 'HTML, CSS3, JAVASRIPT, VITE, REACT, BOOSTRAP, EXPRESS, AXIOS, FULLCALENDAR',
            descricao: 'Trabalho de conclusão de curso apresentado à banca de qualificação do Curso Superior de Tecnologia em Sistemas para Internet do Instituto Federal de Brasília – Campus Brasília. O Curso Técnico em Eventos Integrado ao Ensino Médio do IFB, campus Brasília, apresenta um plano pedagógico inovador que permite que alunas, com auxílio das professoras, definam prioridades e roteiros individuais de estudo, que podem ser cumpridos através de estudos autônomos, em grupo, participação em oficinas ou projetos. Devido ao modelo diferenciado, foi identificada a necessidade de desenvolvimento de um sistema que tornasse possível melhorar o processo de cadastro de aulas e oficinas pelas professoras e a inscrição das alunas de todas as séries, facilitando seu acompanhamento. Dessa forma, foi desenvolvida essa aplicação em arquitetura web em camadas a partir da aplicação de metodologias de desenvolvimento de software e utilizando tecnologias como JavaScript, React, PostgreSQL, Express, Axios e entre outros, visando atender às demandas específicas do curso. A aplicação desenvolvida permitiu criar um site para que atrizes com papéis distintos (professora e aluna) e atuação de acordo (cadastro e inscrição) com regras de negócio definidas na análise de requisitos.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/front-end_inova_IF' },
                { label: 'Site', link: 'https://inovaif.netlify.app/' },
            ],
        },
        en: {
            titulo: 'Inova IF',
            tecnologias: 'HTML, CSS3, JAVASCRIPT, VITE, REACT, BOOTSTRAP, EXPRESS, AXIOS, FULLCALENDAR',
            descricao: 'Final project presented to the qualifying examination board of the Higher Education Course in Internet Systems at the Federal Institute of Brasília – Brasília campus. The Technical Course in Events Integrated with High School at IFB, Brasília campus, offers an innovative pedagogical plan that allows students, with the help of their teachers, to define priorities and individual study paths, which can be completed through independent study, group work, workshops, or projects. Because of this distinctive model, there was a need for a system to improve the process of registering classes and workshops by teachers and the enrollment of students from all grades, making it easier to track their progress. To address this, the application was developed using a layered web architecture, applying software development methodologies and technologies such as JavaScript, React, PostgreSQL, Express, Axios, and others to meet the specific needs of the course. The resulting website allows users with different roles (teacher and student) to act accordingly (registration and enrollment), following business rules defined during requirements analysis.',
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/front-end_inova_IF' },
                { label: 'Website', link: 'https://inovaif.netlify.app/' },
            ],
        },
    },
    {
        id: 7,
        img: Portifolio3,
        pt: {
            titulo: 'Portifólio 3.0',
            tecnologias: 'HTML, CSS3, JAVASRIPT, REACT, BOOSTRAP, VITE, PARTICLES.JS',
            descricao: 'Este portfólio foi criado utilizando HTML5, CSS3 e Bootstrap para design responsivo que garante a compatibilidade com diversos dispositivos. A interatividade foi implementada com JavaScript e React, oferecendo uma navegação dinâmica e eficiente. Para otimização de performance e gerenciamento de dependências, o projeto foi construído com Vite, resultando em carregamento rápido e uma experiência de usuário aprimorada.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/portifolio' },
            ],
        },
        en: {
            titulo: 'Portfolio 3.0',
            tecnologias: 'HTML, CSS3, JAVASCRIPT, REACT, BOOTSTRAP, VITE, PARTICLES.JS',
            descricao: 'This portfolio was built with HTML5, CSS3, and Bootstrap for responsive design that works across different devices. Interactivity was implemented with JavaScript and React, providing dynamic and efficient navigation. To optimize performance and dependency management, the project was built with Vite, resulting in fast loading and an improved user experience.',
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/portifolio' },
            ],
        },
    },
    {
        id: 8,
        img: AdminBook,
        pt: {
            titulo: 'AdminBooks',
            tecnologias: 'HTML, CSS3, JAVASRIPT, REACT, BOOSTRAP, VITE',
            descricao: 'O AdminBooks é um projeto pessoal criado para solucionar um problema do meu dia a dia e transformar minha paixão por livros em uma experiência bem organizada. Aqui, posso catalogar minhas leituras, acompanhar meu progresso e definir meus próprios desafios literários.',
            botoes: [
                { label: 'Código', link: 'https://github.com/fernanda-borg3s/AdminBook_Online' },
                { label: 'Site', link: 'https://adminbooks.netlify.app/' },
            ],
        },
        en: {
            titulo: 'AdminBooks',
            tecnologias: 'HTML, CSS3, JAVASCRIPT, REACT, BOOTSTRAP, VITE',
            descricao: 'AdminBooks is a personal project created to solve an everyday problem and turn my passion for books into a well-organized experience. Here I can catalog my reading, track my progress, and set my own literary challenges.',
            botoes: [
                { label: 'Code', link: 'https://github.com/fernanda-borg3s/AdminBook_Online' },
                { label: 'Website', link: 'https://adminbooks.netlify.app/' },
            ],
        },
    },
    {
        id: 9,
        img: Breve,
        pt: {
            titulo: 'Em breve',
            tecnologias: 'Em breve mais um projeto aqui. Aguarde...',
            descricao: 'Clicando no botão abaixo, você pode conferir outros projetos desenvolvido no GitHub.',
            botoes: [
                { label: 'Outros projetos', link: 'https://github.com/fernanda-borg3s' },
            ],
        },
        en: {
            titulo: 'Coming soon',
            tecnologias: 'Another project is coming soon. Stay tuned...',
            descricao: 'Click the button below to check out other projects I developed on GitHub.',
            botoes: [
                { label: 'Other projects', link: 'https://github.com/fernanda-borg3s' },
            ],
        },
    },
]

export default projetos;
