# Solução de problemas

[English](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/TROUBLESHOOTING.md) · **Português (BR)**

## Índice

- [O script não faz nada na página](#o-script-não-faz-nada-na-página)
- [Aparece um CAPTCHA](#aparece-um-captcha)
- [A página de bypass para de funcionar](#a-página-de-bypass-para-de-funcionar)
- [O cache me envia para um destino errado ou quebrado](#o-cache-me-envia-para-um-destino-errado-ou-quebrado)
- [Um novo shortlink não funciona](#um-novo-shortlink-não-funciona)
- [Ainda não funciona?](#ainda-não-funciona)

## O script não faz nada na página

1. Verifique se o script está ativado no seu gerenciador de userscripts ([Violentmonkey](https://violentmonkey.github.io/) ou Tampermonkey).
2. Confira se o host está na lista de [hosts suportados](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.pt-BR.md).
3. Se você usa um bloqueador de anúncios ou extensão de privacidade, tente desativá-la para essa página e veja se há interferência.

## Aparece um CAPTCHA

O script **não resolve CAPTCHAs**: você precisa resolvê-las manualmente. Depois de resolver, o script continua sozinho.

## A página de bypass para de funcionar

Os sites de bypass podem mudar suas páginas. Se o script não reagir mais no bypass.city ou no bypass.vip, aguarde a próxima atualização ou reporte a URL para que seja verificada.

## O cache me envia para um destino errado ou quebrado

O cache é compartilhado com outros usuários. Para verificar se ele é a causa, bloqueie `shortlinks.zencore.fun` no seu bloqueador de anúncios e tente o shortlink de novo. Se funcionar sem o cache, [reporte o shortlink](#ainda-não-funciona).

## Um novo shortlink não funciona

Apenas os hosts do [HOSTS.pt-BR.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.pt-BR.md) são suportados. Para pedir suporte a um novo, abra uma issue com pelo menos 3 links e o passo a passo.

## Ainda não funciona?

Abra uma [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) com a URL do shortlink, a página de bypass, seu navegador e seu gerenciador de userscripts.
