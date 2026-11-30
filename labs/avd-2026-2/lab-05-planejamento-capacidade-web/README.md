# Lab 05 — Planejamento de Capacidade de um Serviço Web

**Disciplina:** Avaliação de Desempenho de Sistemas  
**Conteúdos:** modelagem, leis operacionais e simulação de eventos discretos

Uma empresa deseja avaliar a capacidade do seu serviço web diante de um possível aumento na demanda. O serviço possui três camadas. Cada requisição passa primeiro pelo front-end e depois pelo back-end, com um servidor e uma fila FIFO por camada na configuração inicial. O banco de dados tem capacidade superprovisionada e seu tempo de processamento é considerado desprezível.

Você vai caracterizar a carga com base em um trace, implementar e verificar um simulador e usar os resultados para recomendar uma configuração de infraestrutura.

## Preparação

Na pasta extraída do ZIP, execute:

```bash
docker compose run --rm avd2026-2-lab-05
```

Os arquivos editados no contêiner ficam salvos na pasta do laboratório. Se já tiver Python 3.10 ou superior, você também pode executar os scripts diretamente dessa pasta. Eles usam apenas a biblioteca padrão.

O arquivo `traces/servico-web.csv` é um trace sintético com janela de observação de **0 a 60.000 ms**. Cada linha representa uma requisição, com as colunas `id`, `chegada_ms`, `tipo`, `frontend_ms` e `backend_ms`. As duas últimas colunas são demandas de serviço em milissegundos. Há consultas, buscas e atualizações. O arquivo `traces/verificacao.csv` contém um caso pequeno para conferência manual.

## Etapa 1 — Caracterização da carga

1. Calcule a taxa média de chegada em requisições por segundo usando a janela completa. Faça um gráfico da taxa ao longo do tempo com janelas de duração fixa.
2. Identifique períodos de baixa, média e alta intensidade e justifique a escolha dos intervalos.
3. Calcule as frequências dos tipos e suas demandas de serviço nas duas camadas. Calcule também as demandas médias por camada para o trace completo e para cada período selecionado.
4. Estime o limite de vazão da configuração de dois servidores em série, um por camada, por `X_max = 1 / max(D_front, D_back)`. Use demandas em segundos para obter requisições por segundo. Identifique o gargalo potencial e compare as estimativas entre períodos.

**Discussão:** as médias globais são suficientes para identificar problemas durante os picos?

## Etapa 2 — Implementação do simulador

Complete a função `simular` em `simulador.py`. O código inicial lê o trace e entrega as requisições à função.

- Reproduza os instantes de chegada. Modele uma agenda de eventos, o início e o fim do atendimento e uma fila FIFO compartilhada por camada. Ao terminar no front-end, a requisição entra imediatamente no back-end.
- Comece com o sistema vazio e processe o trace até drenar as duas filas. Para empates de horário, documente a ordem de processamento e preserve a ordem FIFO entre chegadas simultâneas.
- Registre por requisição a chegada externa, a chegada em cada camada e os instantes de início e fim de cada atendimento. Calcule a espera em cada fila e o tempo de resposta da chegada externa à saída do back-end. Exporte os registros em CSV.
- Calcule vazão, utilização, espera, tempo de resposta e número médio de requisições no sistema. Para medir o número médio, integre a quantidade de requisições no sistema entre eventos e divida pelo tempo de observação. Inclua requisições em fila e em serviço.

## Etapa 3 — Verificação

Use a mesma janela, de zero à última saída, para todas as medidas desta etapa. Distinga essa janela da janela de chegadas da Etapa 1. Repita a verificação com o trace principal e preserve as unidades nas contas.

| Lei | O que conferir |
| --- | --- |
| Fluxo Forçado | `X_i = V_i × X`, com uma visita por camada para cada requisição concluída. |
| Utilização | `U_i = X_i × S_i`, usando o tempo médio de serviço `S_i` e a vazão da camada na mesma unidade de tempo. Compare com a fração de tempo ocupado medida na simulação. |
| Demanda de Serviço | `D_i = V_i × S_i = U_i / X` para um servidor na camada. Compare com a demanda calculada a partir do trace. |
| Little | `L = X × R`. Compare com o número médio calculado integrando a ocupação, usando a mesma fronteira do sistema para `L`, `X` e `R`. |

Confira também a ordem e os horários de atendimento usando `traces/verificacao.csv`. Os intervalos de serviço esperados no front-end são `[0,4]`, `[4,7]` e `[7,9]` ms. No back-end são `[4,14]`, `[14,19]` e `[19,20]` ms. Os tempos de resposta são **14, 18 e 15 ms**. Explique eventuais diferenças.

**Discussão:** que tipos de erro podem passar despercebidos mesmo quando as leis operacionais fecham?

## Etapa 4 — Intensidades de carga

Divida os instantes de chegada, medidos desde zero, pelo fator desejado. Isso comprime proporcionalmente os intervalos sem alterar a ordem, os tipos e as demandas do trace. A janela de chegadas também é dividida pelo fator.

| Cenário | Fator de carga |
| --- | ---: |
| Original | 1,0 |
| A | 1,25 |
| B | 1,5 |
| C | 2,0 |

```bash
python3 preparar_trace.py traces/servico-web.csv 1.25 resultados/cenario-a.csv
python3 preparar_trace.py traces/servico-web.csv 1.5 resultados/cenario-b.csv
python3 preparar_trace.py traces/servico-web.csv 2 resultados/cenario-c.csv
```

Execute seu simulador para todos os cenários e faça gráficos de utilização por camada, vazão e tempo médio de resposta em função da carga. Identifique recursos próximos da saturação e analise o tamanho das filas ao longo do tempo, especialmente durante os picos. Registre quanto tempo a fila leva para drenar depois do fim da janela de chegadas.

**Discussão:** a vazão e o tempo de resposta mudaram na mesma proporção que a taxa de chegada?

## Distribuição e cauda do tempo de resposta

Para **cada combinação de carga e infraestrutura avaliada**, calcule a média, a mediana, o P90, o P95 e o P99. Informe o método usado para calcular os percentis. Faça um histograma ou gráfico de distribuição acumulada e use uma visualização para a cauda, como a curva da fração de requisições acima de cada tempo.

Meça a fração de requisições com resposta **superior a 300 ms**. Compare como a cauda evolui com a carga e com a utilização dos recursos. Explore se as alternativas de capacidade reduzem também os tempos mais elevados.

**Discussão:** uma configuração com média inferior a 300 ms pode oferecer uma experiência ruim a parte das requisições? Use as medições para justificar.

## Etapa 5 — Planejamento de capacidade

A empresa quer suportar **50% de aumento na taxa de chegada**, mantendo o **tempo médio de resposta abaixo de 300 ms**. Use o cenário B, com fator 1,5.

1. Avalie o cumprimento do requisito na configuração atual e identifique a camada limitante.
2. Proponha e implemente pelo menos duas alternativas. Você pode adicionar servidores atrás de uma fila FIFO comum ou modelar servidores mais rápidos, justificando a redução nas demandas. Registre a capacidade instalada e a ocupação de cada servidor ou a utilização média da camada.
3. Compare as configurações usando a mesma carga. Apresente vazão, utilização, filas, tempo médio e métricas de cauda. Recomende uma configuração e justifique a decisão.

**Discussão:** o que acontece se, ao ampliar a capacidade do gargalo inicial, outra camada passar a limitar o desempenho?

## Entregáveis

- Código-fonte do simulador.
- Scripts de análise e transformação dos traces.
- Gráficos e tabelas dos experimentos.
- Relatório técnico com a modelagem, a verificação, os resultados e a recomendação de capacidade. Explicite as hipóteses e limitações, incluindo o uso de um trace finito, a simplificação do banco de dados e as fronteiras de observação.
