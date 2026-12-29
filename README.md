# testeempreenderavero

Landing page do **Método Empreender À Vero** (Veronica Pereira · VPS Inteligência Empresarial), antigo NeuroEmpreender.

Este repositório é a versão estática (design/preview) da nova landing.

## Produção

A versão publicada é servida pelo Django do projeto `EsferaEmpreender`:

- template: `templates/landing/index.html`
- assets: `static/video/abertura.mp4`, `static/video/poster.jpg`, `static/js/cine.js`

Diferenças da versão estática para a de produção:

- O formulário do Raio-X faz POST real para `/teste-gratis/` (com CSRF) e o visitante cai direto no teste (`/fase0/pergunta/0/`).
- O CTA de compra aponta para `/checkout/identificacao/metodo-completo/`.
- O link "Entrar" aponta para `/login/`.

## Links de contato

- WhatsApp: (21) 99835-7172 → `https://wa.me/5521998357172`
- Telefone: `tel:+5521998357172`
- E-mail: contato@vpsconsultoia.com.br

## Deploy estático (Railway)

`index.html` + `config.js` + `cine.js` + `assets/` — os destinos reais (RX, checkout, login) ficam em `config.js`.
