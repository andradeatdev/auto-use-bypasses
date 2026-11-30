# City - Auto Use Bypasses

[English](https://github.com/andradeatdev/auto-use-bypasses/blob/main/README.md) · **Português (BR)**

[![Instalar no Greasy Fork](https://img.shields.io/badge/Instalar-Greasy_Fork-670000?style=flat-square)](https://greasyfork.org/scripts/608183)
[![Versão no Greasy Fork](https://img.shields.io/greasyfork/v/608183?style=flat-square&label=vers%C3%A3o)](https://greasyfork.org/scripts/608183)
[![Instalações no Greasy Fork](https://img.shields.io/greasyfork/dt/608183?style=flat-square&label=instala%C3%A7%C3%B5es)](https://greasyfork.org/scripts/608183)
[![Feedbacks no Greasy Fork](https://img.shields.io/greasyfork/rating-count/608183?style=flat-square&label=rating)](https://greasyfork.org/scripts/608183)
[![Licença](https://img.shields.io/github/license/andradeatdev/auto-use-bypasses?style=flat-square&logo=gnu)](LICENSE)
[![Fontes suportadas](https://img.shields.io/badge/fontes-2%20suportadas-2EA44F?style=flat-square)](docs/HOSTS.pt-BR.md)

> **Quer suporte para um novo site?** Abra uma issue com os links.  
> Algo parou de funcionar? Abra uma issue com a URL, seu navegador e seu gerenciador de userscripts.

## Índice

- [City - Auto Use Bypasses](#city---auto-use-bypasses)
- [Hosts suportados](#hosts-suportados)
- [Cache de bypass](#cache-de-bypass)
- [Privacidade](#privacidade)
- [Scripts relacionados](#scripts-relacionados)
- [Limitações](#limitações)
- [Solução de problemas](#solução-de-problemas)
- [Reportar problemas / Pedir novo host](#reportar-problemas--pedir-novo-host)
- [Licença](#licença)

---

Este userscript automatiza o bypass.city e o bypass.vip em shortlinks suportados. Ele segue as etapas do bypass e abre o destino final por você. Funciona com [Violentmonkey](https://violentmonkey.github.io/) e Tampermonkey, e mais hosts serão adicionados com o tempo.

## Hosts suportados

Veja o [HOSTS.pt-BR.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.pt-BR.md) para a lista completa de hosts suportados.

Os sites de bypass em avaliação estão em [HOSTS.pt-BR.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.pt-BR.md#bypasses-planejados).

## Cache de bypass

O script usa um Cloudflare Worker (`https://shortlinks.zencore.fun`) como cache compartilhado. Quando um shortlink já foi burlado por outro usuário, você vai direto para a URL final.

- **Leitura:** ao abrir um shortlink suportado (`linkvertise.com`, `cuttty.com`), o script pergunta ao Worker se o destino final já é conhecido. Se for, navega direto para ele.
- **Escrita:** quando sua navegação chega a um host final de arquivos (`send.now`, `mega.nz`, ...), o script envia ao Worker o shortlink visitado e o destino alcançado, para que visitas futuras ao mesmo shortlink vão direto ao destino.

## Privacidade

Os únicos dados compartilhados com o Worker (veja [Cache de bypass](#cache-de-bypass)) são:

- A URL do shortlink que você está visitando.
- A URL de destino que sua navegação alcançou.

Nenhum outro dado é enviado. Para desativar, bloqueie `shortlinks.zencore.fun` no seu bloqueador de anúncios.

## Scripts relacionados

- [Auto Continue Links](https://github.com/andradeatdev/auto-continue-shortlinks) — automatiza shortlinks no pahe.ink e sites semelhantes.

## Limitações

- Por enquanto, apenas shortlinks de `linkvertise.com` e `cuttty.com` são suportados.
- Novos shortlinks só são suportados quando os sites de bypass os suportam. O script depende dos bypasses.
- Este script **não resolve CAPTCHAs**. Você ainda precisa resolvê-las manualmente.
- Os sites de bypass podem mudar suas páginas, então o script pode parar de funcionar até a próxima atualização.
- Recomenda-se usar um bloqueador de anúncios, como uBlock Origin ou AdGuard.

## Solução de problemas

Os problemas mais comuns (script sem efeito, página de bypass sem reação, destino errado vindo do cache) estão no [TROUBLESHOOTING.pt-BR.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/TROUBLESHOOTING.pt-BR.md).

## Reportar problemas / Pedir novo host

- **Um site parou de funcionar:** abra uma [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) com a URL do shortlink, seu navegador e seu gerenciador de userscripts.
- **Um novo site deveria ser suportado:** abra uma [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) com pelo menos 3 links e o passo a passo.

## Licença

**GPL-3.0** — © 2026 hdyzen (andradeatdev). Se você copiar, modificar ou redistribuir este script, deve manter o aviso de copyright e o código-fonte sob a GPL-3.0. Veja [LICENSE](https://github.com/andradeatdev/auto-use-bypasses/blob/main/LICENSE).
