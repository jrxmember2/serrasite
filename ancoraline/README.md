# Âncora Line

A landing é um segundo build Vite deste repositório. O HTML completo é gerado em build e o JavaScript do navegador cuida de navegação, movimento e vídeo. O site principal mantém seu próprio build e seu próprio contêiner.

## Desenvolvimento e conteúdo

```powershell
npm ci
npm run dev:ancoraline
npm run build:ancoraline
```

- [ancoraLineConfig.js](src/data/ancoraLineConfig.js) concentra textos, contato, mensagens, preços, parcelas e escopos.
- [ancoraLineMedia.js](src/data/ancoraLineMedia.js) concentra as referências de mídia. Os arquivos locais ficam em [public/media](public/media). Para trocar o hero, exporte o vídeo mudo em MP4 H.264 e um WebP equivalente ao primeiro quadro. O JPEG de compartilhamento usa 1200 × 630 px.
- O showcase contém estudos ilustrativos. A fotografia de arquitetura é de [Raimo Lantelankallio no Unsplash](https://unsplash.com/photos/modern-concrete-architecture-with-dramatic-light-and-shadow-W6ZYYtHCzis). A composição de abertura foi renderizada para o Âncora Line e a imagem de métricas usa uma tela de produto da Serratech.

## Coolify

A aplicação `ancoraline` está no projeto `Sites`, ambiente `production`, no servidor Leaseweb. Usa o repositório `jrxmember2/serrasite`, raiz `/`, build pack Dockerfile, arquivo `/ancoraline/Dockerfile`, porta interna `80` e domínio `https://ancoraline.ancorahub.com.br`. O Traefik do Coolify termina o TLS e encaminha esse hostname para o novo contêiner. O Dockerfile do site principal fica em `/Dockerfile`.

A ativação inicial usa a branch `feat/ancora-line`. Após o merge, configure a aplicação para acompanhar `main` antes de excluir a branch de lançamento.

## Cloudflare

Crie um API Token restrito à zona `ancorahub.com.br` com **Zone → DNS → Edit**. Inclua **Zone → Zone → Read** para descobrir automaticamente a zona ou informe `-ZoneId` com o Zone ID exibido no painel. Defina `CLOUDFLARE_API_TOKEN` na sessão e execute a partir da raiz:

```powershell
.\scripts\ancoraline-dns.ps1
```

O comando prepara o registro **A** `ancoraline.ancorahub.com.br → 83.149.90.69` com proxy ativado e TTL automático. Se o registro já apontar para o mesmo IP, o comando confirma ou ajusta o estado do proxy. Um destino conflitante exige revisão manual.

O modo **Full (strict)** requer certificado válido para `ancoraline.ancorahub.com.br` na origem. Confira o certificado emitido pelo Traefik após a propagação. Se uma regra de borda impedir o desafio HTTP do Let's Encrypt, execute o script com `-DnsOnly` para concluir a emissão e repita sem essa opção para voltar ao proxy. Preserve o modo de TLS e as configurações dos outros domínios da zona.

```powershell
Resolve-DnsName ancoraline.ancorahub.com.br
curl.exe -fsSI --resolve ancoraline.ancorahub.com.br:443:83.149.90.69 https://ancoraline.ancorahub.com.br/
curl.exe -fsSI https://ancoraline.ancorahub.com.br/
```

Publique o destaque na home principal quando a última verificação HTTPS responder com sucesso.
