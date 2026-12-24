# Medições de velocidade

O jogo publicado envia uma linha anônima por visita, para mostrar como ele roda nos aparelhos reais.

## O que é enviado
| Campo | O que é |
|---|---|
| `versao` | data e hora (UTC) em que a página foi publicada |
| `aparelho`, `sistema`, `navegador` | celular, tablet ou pc; Android, iOS etc.; Chrome, Safari etc. |
| `revisita` | se o jogo já tinha sido aberto antes naquele navegador |
| `abriu_ms`, `html_ms` | tempo até poder jogar; tempo até a página chegar |
| `quadro_p50`, `quadro_p95` | tempo típico por quadro e dos 5% piores, em ms (17 = 60 por segundo) |
| `longe_p50`, `longe_p95` | o mesmo, com o zoom afastado |
| `travadas`, `segundos` | quadros acima de 100 ms e tempo medido |

O servidor acrescenta só o dia. Não há nome, save, identificador, IP nem horário na tabela. Como em qualquer site, o provedor (Supabase) vê o IP na conexão e pode mantê-lo por pouco tempo nos registros técnicos dele.

## Quando
- Ao completar 3 minutos de jogo, ou ao sair depois de 20 segundos. Uma vez por visita.
- Só em `gabrielseibel.github.io`, só com internet e só se o jogador não desligou. O aviso aparece na tela inicial, e o botão fica em ⚙️ Ajustes.
- Quem usa "Não rastrear" ou Global Privacy Control no navegador começa com o envio desligado.

## Onde
Projeto Supabase `roca-e-roll-desempenho` (São Paulo, plano gratuito). A chave que está no jogo é pública e só permite inserir: não lê, não altera e não apaga. Há um teto de 2.000 linhas por dia, e linhas com mais de 180 dias são apagadas.

Como a chave é pública, alguém mal-intencionado poderia mandar números falsos. Use os dados como indicação, não como prova.

## Como ver
No painel do Supabase, abra o projeto e, em SQL Editor, rode:

```sql
select * from resumo;
```
