# Pacons — Site oficial

Site institucional da **Pacons Construção Civil**, publicado a partir deste repositório.

**Repositório:** https://github.com/pacons-online/Pacons.git

**Site (produção):** https://www.parconsconstrucoes.online
**Site (Vercel):** https://percons.vercel.app

## Estrutura

```
.
├── index.html   # Site completo (HTML + CSS + JS + imagens incorporadas, ficheiro único)
└── README.md
```

## Publicação

Site estático de ficheiro único, sem build. Basta servir a raiz do repositório:

- **Vercel (produção):** projeto ligado a este repositório (main). Domínio principal: `www.parconsconstrucoes.online`; apex redireciona para www.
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
- **Aparência:** 4 modos (Claro, Escuro, Clássico, Personalizado) guardados no navegador

## Desenvolvimento

Desenvolvido segundo a *Base Primária de Desenvolvimento de Sites* (v2.7): ficheiro único para facilitar manutenção e publicação, imagens incorporadas, navegação por âncoras/painéis, acessibilidade (foco visível, `prefers-reduced-motion`, áreas seguras) e SEO básico (título, descrição e Open Graph).

## Licença

© Pacons Construção Civil. Todos os direitos reservados.
