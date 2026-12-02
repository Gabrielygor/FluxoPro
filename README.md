# FluxoPro

Controle de recebimentos, pagamentos, cheques e fluxo de caixa. Funciona como um site e pode ser **instalado no celular como app**. Não precisa de conta, login nem servidor: os dados ficam salvos no próprio aparelho.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro |
| `manifest.webmanifest` | Nome, cores e ícones do app instalado |
| `sw.js` | Faz o app abrir sem internet e receber atualizações |
| `icons/` | Ícones do app |

## 1. Enviar os arquivos para o GitHub

1. Crie uma conta em <https://github.com> (se ainda não tiver).
2. Clique em **+** (canto superior direito) → **New repository**. Dê um nome, por exemplo `fluxopro`, e clique em **Create repository**.
3. Na página do repositório, clique em **Add file → Upload files**.
4. Arraste os arquivos `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` **e a pasta `icons` inteira** (os ícones precisam ficar dentro da pasta `icons`).
5. Clique em **Commit changes**.

## 2. Publicar (GitHub Pages)

1. No repositório, vá em **Settings → Pages**.
2. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
3. Espere alguns minutos. O endereço aparece no topo dessa mesma página, algo como `https://seu-usuario.github.io/fluxopro/`.

Para atualizar o app no futuro, basta enviar o arquivo novo do mesmo jeito (Upload files). O app instalado se atualiza sozinho: a novidade aparece na segunda vez que você abrir.

## 3. Instalar no celular

- **Android (Chrome):** abra o endereço, vá na aba **Dados** e toque em **Instalar app**. Se o botão não aparecer, use o menu **⋮ → Instalar app** (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** abra o endereço no **Safari**, toque em **Compartilhar** (quadrado com seta para cima) → **Adicionar à Tela de Início**.

Depois de instalado, o app abre pelo ícone e funciona mesmo sem internet.

## 4. Avisos importantes

- **O repositório pode ser público.** Lá fica só o código do app. Os seus lançamentos **não** vão para o GitHub.
- **Os dados ficam só no aparelho onde foram lançados.** Celular e computador **não** sincronizam entre si. Escolha um aparelho para usar no dia a dia.
- **Limpar os dados do navegador ou desinstalar o app apaga os lançamentos.**
- **Faça backup toda semana:** aba **Dados → Baixar backup**. No celular dá para salvar direto no Google Drive ou mandar para você mesmo no WhatsApp. O app avisa na tela inicial quando o último backup tiver mais de 7 dias.
- Para passar os dados para outro aparelho: faça o backup em um e use **Restaurar backup** no outro.
