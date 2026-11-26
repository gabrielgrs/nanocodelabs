# Nano Code Labs

Site institucional da Nano Code Labs — https://nanocodelabs.com.br

Site estático (HTML/CSS/JS puro), sem build. Hospedado via GitHub Pages (arquivo `CNAME`).

## Páginas
- `/` — home com serviços, WhatsApp API, dados do CNPJ e contato
- `/politica-de-privacidade.html`
- `/termos-de-uso.html`
- `/exclusao-de-dados.html` (URL de instruções de exclusão de dados para apps da Meta)

## Verificação da Meta
Cole a meta tag `facebook-domain-verification` no `<head>` do `index.html` (há um comentário indicando o local).

## Rodar localmente
```sh
python3 -m http.server 8000
```
