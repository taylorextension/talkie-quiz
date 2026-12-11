# Procedimento de trabalho — talkie-quiz

## Componente

Quiz público associado ao Talkie. Não publicar informações internas neste repositório.

## Configuração vigente

- Base das tarefas, destino dos PRs e fonte de futuras publicações: `main`.
- [Fonte publicada e limites](PRODUCTION.md).
- [Checkpoint](CHECKPOINT.md).
- Publicação somente com autorização, a partir de main limpa e com checks aprovados.
- Experimentos e alterações não publicadas permanecem fora da main.

## Verificação

O check `verify` verifica arquivos operacionais, JSON, conflitos, arquivos privados e segredos introduzidos nos commits.
Actions e scanner têm versões fixadas. O scanner não ignora novos segredos para acomodar achados antigos.
O histórico anterior à base é uma auditoria separada; um PR verde não certifica que esse histórico está limpo.

Execute `node scripts/verify-repository.mjs` e `git diff --check` na branch.
Execute `gitleaks git . --redact --log-opts="origin/main..HEAD"` antes do envio.
Para mudanças apenas operacionais, execute também `node scripts/verify-repository.mjs --require-governance-only`.

Quando existe `scripts/verify-product.sh`, o CI executa esse arquivo.
Caso contrário, o CI rejeita mudanças fora da documentação e dos arquivos de organização.
Mantenha as verificações funcionais compatíveis com o componente; repositórios sem script funcional exigem sua implementação antes de mudar o produto.
Não apresente o check de organização como teste do aplicativo.

## PR e integração

Use uma tarefa, uma branch e um PR por repositório. Descreva resultado, causa, mudança, testes, limites e reversão.
Releia o diff e confira o commit final dos checks. Não use bypass para ocultar falhas.
A proteção desejada exige PR, check `verify`, branch atualizada e proíbe force push e exclusão.
O checkpoint registra se o provedor confirmou a proteção.

## Publicação e reversão

1. Identifique o provedor, o projeto, o serviço e o ambiente exatos.
2. Compare o código candidato com a versão publicada, inclusive configurações e clientes antigos.
3. Registre os testes e o commit anterior que permite reversão.
4. Obtenha autorização aplicável de Junio para o alvo e o efeito.
5. Integre pelo PR e publique somente de main limpa.
6. Confirme a versão diretamente no provedor e verifique o comportamento.
7. Crie a tag do componente e atualize o checkpoint com hora, commit, IDs e resultado.

Para reverter esta organização, reverta seus commits por outro PR.
Não remova proteções como solução para uma falha de produto.
Nenhum comando de publicação é executado pelo workflow de verificação.
