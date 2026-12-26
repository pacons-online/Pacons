# Pacons — Site oficial

Site institucional da **Pacons Construção Civil**, publicado a partir deste repositório.

**Repositório:** https://github.com/pacons-online/Pacons.git

**Site (produção):** https://www.pacons.online
**Site (Vercel):** https://www.pacons.online (domínio principal; o alias antigo `percons.vercel.app` redirecciona para www.pacons.online — usar sempre www.pacons.online)

## Estrutura

```
.
├── index.html   # Site completo (HTML + CSS + JS + imagens incorporadas, ficheiro único)
└── README.md
```

## Publicação

Site estático de ficheiro único, sem build. Basta servir a raiz do repositório:

- **Vercel (produção):** projeto ligado a este repositório (main). Domínio principal: `www.pacons.online`; apex redireciona para www.
- **GitHub Pages (alternativo):** *Settings → Pages → Deploy from a branch → main / (root)*.
- **Qualquer servidor estático:** apontar para `index.html`.

Pré-visualização local:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Conteúdo

- **Serviços:** construção desde a raiz, acabamentos, remodelação e vedação de terreno
- **Contacto / WhatsApp:** +244 928 315 304
- **Pedido de orçamento:** formulário que abre o WhatsApp com a mensagem pré-preenchida
- **Aparência:** um único interruptor claro/escuro (só cor), guardado no navegador
- **Idioma:** opção própria no menu (painel `/idioma`, 10 idiomas pesquisáveis); não fica dentro de Aparência
- **Contacto:** o CTA «Pedir orçamento» abre uma janela com WhatsApp, e-mail, chamada e formulário; sem botão flutuante nem lupa no cabeçalho (pesquisa só dentro do menu)

## Desenvolvimento

Desenvolvido segundo a *Base Primária de Desenvolvimento de Sites* (v2.7): ficheiro único para facilitar manutenção e publicação, imagens incorporadas, navegação por âncoras/painéis, acessibilidade (foco visível, `prefers-reduced-motion`, áreas seguras) e SEO básico (título, descrição e Open Graph).

## Licença

© Pacons Construção Civil. Todos os direitos reservados.

## Base Primária aplicada (2026-12-26)

Aplicada como melhoria do site existente, sem reconstruir o que funcionava:

- **Cabeçalho:** lupa pequena à esquerda, logótipo PACONS ao centro geométrico, menu à direita (dois traços → asterisco; logótipo muda para a cor de destaque com o menu aberto).
- **Lupa:** apenas dentro do menu — campo compacto que abre ao clicar, com sugestões e pesquisa em todo o site (inclui sinónimos como candidatura/vaga → Contacto). Sem lupa no cabeçalho nem barra na página inicial/Hero/main.
- **Rotas reais:** `/servicos`, `/obras`, `/sobre`, `/orcamento`, `/contacto`, `/partilhar`, `/idioma` (URL direta, atualização e botão voltar funcionam; `/aparencia` continua a abrir a aparência por compatibilidade). Página 404 útil em rota desconhecida. Rewrites em `vercel.json`.
- **Aparência:** um único interruptor claro/escuro (só a cor), guardado no navegador; o idioma tem painel próprio (`/idioma`) e também aparece no menu.
- **10 idiomas completos** nas definições (Português–Angola predefinido, Inglês, Mandarim, Hindi, Espanhol, Francês, Árabe RTL, Bengali, Russo, Japonês), com pesquisa, lista alfabética pelo nome em português e nome na escrita própria; preferência guardada. Tradução integral testada (138 chaves/idioma): menus, Hero, todas as secções e painéis, formulários e opções, validações/erros, pesquisa e sugestões, partilha/QR, aparência, rodapé, títulos/descrições por rota e mensagem de WhatsApp — sem misturar idiomas. Árabe com `dir=rtl`, fontes Noto e `lang`/`og:locale` por idioma.
- **Partilha e QR:** WhatsApp, Facebook, partilha nativa, copiar link e QR Code local para `https://www.pacons.online/` com descarregar PNG. Sem botão flutuante: o contacto faz-se pela janela do CTA «Pedir orçamento» (WhatsApp, e-mail, chamada ou formulário).
- **SEO:** título/descrição/canonical por rota, favicon, `sitemap.xml`, `robots.txt`, hreflang dos 10 idiomas.

Painel de administração: última etapa, não iniciado (ver Base Primária, sec. 24).
