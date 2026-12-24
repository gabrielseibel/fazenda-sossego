# Roça & Roll 🚜

Simulador de fazenda cozy em pixel art, visto de cima, para navegador (PC e celular).
(O repositório ainda se chama `fazenda-sossego`, o nome antigo do jogo.)

**Jogar:** https://gabrielseibel.github.io/fazenda-sossego/

## Versão 2
- **4 níveis** (Rancho, Chácara, Fazenda, Agroindústria), 53 construções e ranking das maiores fazendas da região, tudo no botão 🏡 (tecla H).
- **24 culturas**: grãos, horta, raízes, café, cana e pomar. Café, cana e pomar rebrotam depois da colheita.
- **Solo vivo** (água, adubo, mato e praga por campo) e **clima que pesa** (seca, geada, granizo, vendaval), com proteções para construir. Carro-pipa e drone cuidam disso sozinhos.
- **15 criações** com crias, pasto, feno, ração, tratador, abrigo de inverno e esterco que aduba a terra.
- **Açude** com canal, bomba e 6 peixes; **colmeias** que polinizam pomar e café.
- **6 agroindústrias**: queijaria, casa de farinha, casa do mel, vinícola, cafeteria e engenho, com descanso em adega e tonel.
- **Visitas** das 8h às 18h em **13 atrações**, com fama, estacionamento e empório.
- **14 mundos**: a fazenda inteira muda de paisagem, clima e especialidade; cada selo dá +1% nas vendas.
- Saves da versão 1 continuam valendo.

## O jogo
- Are, plante, aplique o tratamento e colha: trator para o serviço de campo, colheitadeira para colher.
- A equipe segue o plano campo a campo: ara o campo inteiro, planta, trata e só colhe quando tudo amadurece.
- Ande a pé pelo mapa enquanto a equipe trabalha; substitua qualquer ajudante por um tempo e devolva a máquina.
- Ajudantes com turnos de 8 horas e salário diário; máquinas autônomas trabalham 24 horas. Diga de quais terras cada um cuida.
- 4 estações de 28 dias, culturas por época, qualidade ★ com adubo e irrigação subterrânea por campo.
- Eventos aleatórios (vaca fugida, corvos, pneu furado, encomendas, ovo dourado, círculo misterioso) e pets (Caramelo e Mingau).
- Sede ampliada e pátio de máquinas com vagas separadas para a equipe e para as autônomas, mais o suporte dos implementos que não estão em uso.
- Menus separados: 👥 Equipe (gente, turnos, salários) e 🤖 Autônomas (frota, condição, onde cada uma trabalha).
- Câmera livre (🎥 ou tecla C) para passear pelo mapa inteiro, com zoom até ver tudo.
- Agroindústria: duto pneumático do silo para moinho, prensa, barris e usina de biodiesel; energia de vento, sol e água; desgaste das máquinas com manutenção (óleo + peça forjada); estufas modulares com microclima.
- Mina com 50 níveis em 5 biomas: minérios, monstros, bombas, sonar, brocas autônomas com torretas e trilhos, fundição contínua, aço de irídio, Forja do Brasa para melhorar ferramentas, e o Vale Etéreo escondido no fundo.
- 12 campos maiores para comprar e renomear, 24 culturas, mercado com preços diários, melhorias e missões.
- Vila Pamonha com 8 moradores para fazer amizade (conversa diária, presentes, bônus com 3 corações) e duas fazendas vizinhas que tocam a própria roça.
- Dia e noite, chuva, estrada com carros, pasto com vacas, galinhas, pássaros.
- Tutorial guiado pelo Seu Zé e almanaque ilustrado (📖).
- ⚙️ Ajustes: volume separado de música e efeitos, modo sem tremor de tela, pausa (P) e lista de atalhos; preferências guardadas à parte do save.
- Save resistente: dados corrompidos ou editados são validados campo a campo, há cópia de segurança automática e o jogo avisa se o navegador bloquear o armazenamento. Aberto em duas abas, a mais antiga para de salvar para não sobrescrever a outra.

Como tudo roda no navegador, o save fica no seu aparelho e pode ser editado por quem quiser: o jogo não tenta impedir trapaças locais, só garante que um save estranho não quebre a partida.
- Progresso salvo automaticamente no navegador.

## Controles
- **PC:** WASD ou setas para andar/dirigir · 1–4 equipamento · Q desce (a pé) · F ação (falar, entrar, resolver evento) · 5 ajudante · B bomba e N sonar (na mina) · L loja · H minha fazenda · G guia · V vender · Z zoom
- **Celular:** arraste o dedo na tela para dirigir

O jogo é o `index.html` mais as músicas da pasta `music/` e as fontes da pasta `fonts/` (Pixelify Sans e Silkscreen, licença OFL), sem dependências nem build. O atlas de imagens vai embutido em WebP sem perda; o original editável é `art/atlas.png`.

**Sem internet:** depois da primeira visita, o `sw.js` guarda a página e as fontes no aparelho, e cada música na primeira vez que toca. Com internet, o jogo busca sempre a versão nova; a cópia guardada só entra se a rede falhar ou demorar mais de 3 segundos.

**Medições de velocidade:** o jogo publicado envia, uma vez por visita, números anônimos (tempo para abrir, fluidez, travadas, tipo de aparelho, sistema, navegador e versão). Sem nome, save ou identificador. O jogador é avisado na tela inicial e pode desligar ali ou em ⚙️ Ajustes. Detalhes em `design/medicoes.md`.
Documento de design do guia: `design/gdd/guia-do-jogador.md`.

## Arte e ferramentas
- Tratores, máquinas, carros, plantações e terreno: gerados pelo próprio código do jogo.
- Decoração do mundo (pinheiros, arbustos, pedras, flores, poço, postes, placas, bancos): desenhada como código com [pxl](https://github.com/uilianks/pxl) (MIT). Fonte em `art/deco.px.js`; para regerar: `node <pxl>/bin/pxl.js build art/deco.px.js`.
- Fazendeiro a pé, Caramelo e Mingau: desenhados com pxl (`art/chars.px.js`).
- Trilha sonora lo-fi: 10 faixas cozy (rhodes, violão, flauta, sax, sanfona, bateria boom-bap com swing) que tocam em playlist conforme estação, noite, chuva, vila e mina, sem repetir a anterior. Compostas como código com [chirp](https://github.com/uilianks/chirp) (fonte em `music/lofi.cx.js`), com camada de vinil (chiado, estalos, oscilação de fita) e volume nivelado em −20 LUFS no ffmpeg.
- Prédios da versão 2, bichos novos, peixes, visitantes tingidos e árvores dos mundos: gerados pelo próprio código (`bldArt`, `beastSprite`, `treeArt`).
- Construções originais, árvores frutíferas, vaca e galinha, moradores, barracas, cerca do pasto e espantalhos: pacote *Farm & Ranch Life 16x16*, embutidos no jogo conforme a licença do pacote; os arquivos originais não fazem parte deste repositório.
