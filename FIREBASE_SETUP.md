# Configuração do Firebase — MARBLE RACE AI

Crie um projeto Firebase novo, exclusivo para este sistema. **Não use o projeto nexus-acoes nem credenciais do Evergreenninvest.**

1. No Firebase Console, crie um projeto chamado `marble-race-ai`.
2. Crie um Realtime Database. Escolha uma região próxima e copie a URL exata.
3. Em Authentication > Sign-in method, habilite **Anonymous**.
4. Em Realtime Database > Rules, publique o conteúdo de `database.rules.json`.
5. Registre um app Web e copie apiKey, authDomain, databaseURL, projectId e appId para `firebase-config.js`.
6. Registre um app Android com o package name `com.marbleraceai.reader`, baixe `google-services.json` e coloque-o em `android-reader/app/google-services.json`.

As regras exigem usuário autenticado anonimamente. Não publique regras abertas com `.read: true` e `.write: true`.

## Estrutura de evento

```json
{
  "color": "Azul",
  "capturedAt": "2026-12-02T12:00:00.000Z",
  "deviceId": "android-reader",
  "method": "screen-sample"
}
```

A configuração web e o arquivo google-services.json contêm identificadores públicos do app, mas não devem conter chaves privadas ou credenciais administrativas.