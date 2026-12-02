# MARBLE RACE AI

Painel de acompanhamento estatístico para resultados do Marble Race, com arquitetura separada do NEXUS AÇÕES e do Evergreenninvest.

## Componentes
- **Dashboard web**: apresenta estado de conexão, histórico de rodadas e análises.
- **Leitor Android (próxima etapa)**: captura a tela somente após autorização explícita do Android (MediaProjection), identifica resultados e envia eventos ao backend.
- **Canal em tempo real (próxima etapa)**: sincroniza o celular leitor com o painel em outro aparelho.

## Estado atual
O painel inicial é uma interface demonstrativa. Não recebe resultados reais nem prevê resultados futuros por enquanto. A integração com o leitor Android e um backend autenticado ainda precisa ser configurada e testada.

## Limites importantes
Resultados anteriores não permitem garantir ou conhecer o próximo resultado de um jogo aleatório. As análises serão descritivas e probabilísticas, sem promessa de acerto ou lucro.

## Desenvolvimento
1. Criar e configurar um backend próprio para este projeto.
2. Implementar o app Android de captura com consentimento do usuário.
3. Calibrar e validar a identificação das cores/resultados contra rodadas reais.
4. Ligar o painel ao fluxo de eventos em tempo real.
5. Testar em dois celulares antes de qualquer uso.

Nenhuma credencial, chave privada ou dado de acesso deve ser commitado neste repositório.