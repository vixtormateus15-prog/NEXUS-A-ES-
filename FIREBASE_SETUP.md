# Conexão Firebase — MARBLE RACE AI + NEXUS

O MARBLE RACE AI usa o Realtime Database do projeto Firebase existente da NEXUS (`nexus-acoes`). Não crie outro projeto e não use o banco de dados do Evergreenninvest.

## Isolamento

Os eventos ficam somente em `marbleRaceAI/events`. Perfis, carteiras, depósitos, saques, suporte e demais dados do NEXUS permanecem nos caminhos próprios.

## Estado atual

- O app Web do MARBLE RACE AI foi registrado no projeto `nexus-acoes`.
- A configuração pública do Firebase Web está em `firebase-config.js`.
- O provedor de autenticação anônima foi habilitado. Os métodos E-mail/senha e Google permanecem ativos.
- O arquivo completo de regras do NEXUS foi atualizado no repositório `vixtormateus15-prog/NEXUS-A-ES2`, acrescentando apenas o caminho `marbleRaceAI/events`. Essa alteração no GitHub ainda precisa ser publicada no Realtime Database para entrar em vigor.

## Publicação das regras

A fonte completa e preservada das regras é `database.rules.json` no repositório NEXUS `vixtormateus15-prog/NEXUS-A-ES2`.

**Não substitua todas as regras do Realtime Database pelo arquivo `database.rules.json` deste repositório.** Esse arquivo contém somente o fragmento `marbleRaceAI`, para referência. Para publicar, abra Firebase Console > Realtime Database > Regras e publique o conteúdo completo do arquivo do repositório NEXUS, que mantém as regras anteriores e inclui o novo caminho.

O fragmento do MARBLE RACE AI não concede permissões nos caminhos de dados do NEXUS. A leitura exige autenticação; gravações são permitidas apenas para criar novos eventos, com campos e valores validados.

## Configuração do Android

Ainda é necessário registrar um app Android no projeto `nexus-acoes`, usando o pacote `com.marbleraceai.reader`, baixar `google-services.json` e adicioná-lo em `android-reader/app/google-services.json`.

## Segurança e limitações

A autenticação anônima identifica uma sessão Firebase, mas não prova que o evento veio de uma tela legítima. Alguém com acesso à configuração pública e ao aplicativo pode tentar enviar eventos falsos. As regras restringem o caminho e o formato, mas não tornam a origem confiável.

Nunca coloque service-account JSON, tokens privados ou credenciais administrativas no site ou no aplicativo.

A leitura Android atual é experimental: ela amostra uma cor em uma coordenada da tela. Ainda não reconhece de forma validada o vencedor da rodada. É necessário compilar, instalar, calibrar e testar antes de confiar nos registros.

## Estrutura de evento

```json
{
  "color": "Azul",
  "capturedAt": "2026-12-02T12:00:00.000Z",
  "deviceId": "android-reader",
  "method": "screen-sample"
}
```
