# Conexão Firebase — MARBLE RACE AI + NEXUS

O MARBLE RACE AI usará o Realtime Database do projeto Firebase existente da NEXUS (`nexus-acoes`). Não crie outro projeto e não use o banco de dados do Evergreenninvest.

## Isolamento dos dados

Todos os eventos do leitor ficam em:

`marbleRaceAI/events`

Os dados da NEXUS (perfis, carteiras, depósitos, saques, suporte e demais áreas) permanecem em seus próprios caminhos. As regras do projeto NEXUS foram ampliadas com permissões específicas para `marbleRaceAI/events`, sem substituir as regras existentes.

## Etapas necessárias no Firebase Console

1. Abra o projeto Firebase `nexus-acoes`.
2. Em **Authentication > Sign-in method**, habilite **Anonymous** se ainda não estiver habilitado. O painel e o leitor Android usam autenticação anônima.
3. Em **Realtime Database > Rules**, confira se as regras incluem o bloco `marbleRaceAI` do arquivo `database.rules.json` deste repositório. Não substitua as regras atuais da NEXUS pelo arquivo deste repositório: ele contém apenas o bloco específico do MARBLE RACE AI.
4. Em **Configurações do projeto > Seus apps**, registre um novo app Web para o MARBLE RACE AI (no mesmo projeto `nexus-acoes`) e copie a configuração Web para `firebase-config.js`. Não reutilize valores fictícios do modelo.
5. Registre também um app Android no mesmo projeto, com o nome de pacote `com.marbleraceai.reader`. Baixe o arquivo `google-services.json` e coloque-o em `android-reader/app/google-services.json`.

## Atenção à segurança

A autenticação anônima permite que clientes do aplicativo obtenham uma identidade Firebase, mas não prova que o evento veio de uma tela legítima. As regras restringem o caminho e o formato dos eventos; ainda assim, alguém com acesso ao app/configuração pode tentar enviar eventos falsos para esse caminho. Isso não concede acesso aos caminhos privados da NEXUS.

Não publique regras abertas com `.read: true` ou `.write: true`. Nunca coloque chaves privadas, service-account JSON ou credenciais administrativas no site ou no aplicativo.

## Estrutura de evento

```json
{
  "color": "Azul",
  "capturedAt": "2026-12-02T12:00:00.000Z",
  "deviceId": "android-reader",
  "method": "screen-sample"
}
```

A leitura atual é experimental: o aplicativo identifica uma cor numa coordenada da tela, não reconhece de forma validada o vencedor da rodada. É necessário calibrar a posição e testar antes de confiar nos registros.
