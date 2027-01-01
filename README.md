# Rastro da Miragem

Jogo de detetive em doze temporadas e 83 capítulos, em 325 lugares, para jogar sozinho ou em equipe, cada um no seu aparelho. É um site parado (só arquivos), feito para o GitHub Pages.

**Jogar:** https://tiagomiranda83.github.io/miragem/

Para testar no computador, rode `python3 -m http.server` nesta pasta e abra `http://localhost:8000`.

- As salas ligam os aparelhos direto entre si (WebRTC), com ajuda do serviço gratuito do [PeerJS](https://peerjs.com). Quem cria a sala guarda a partida.
- Apelido, carreira e anotações ficam só no navegador de cada pessoa. Não há cadastro.
- Personagens, casos e cenas foram criados para este jogo. Os fatos sobre as cidades reais são verdadeiros; os seis países fora do mapa são inventados.

Como o projeto funciona por dentro: [CLAUDE.md](CLAUDE.md).

Incluídos: PeerJS (MIT), qrcode-generator (MIT), bandeiras do flag-icons (MIT) e dos estados brasileiros do flags-brasil (MIT), mapa do Natural Earth (domínio público) e as fontes Bricolage Grotesque e Figtree (SIL OFL).
