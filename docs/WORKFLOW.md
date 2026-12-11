# Procedimento de trabalho — talkie-quiz

## Componente

Quiz público associado ao Talkie. Não publicar informações internas neste repositório.

## Configuração e transição

- Base de organização verificada: `7cb9d89c3f49d96e2325775593b43312d1f97fe6` em `origin/main`.
- Destino dos PRs: `main`.
- Fonte desejada para futuras publicações: `main` limpa, após reconciliação e aprovação.
- Correspondência com produção: **não comprovada nesta tarefa**.
- Checkpoint deste repositório: [CHECKPOINT.md](CHECKPOINT.md).
- Mapa geral privado: [talkie-ops](https://github.com/taylorextension/talkie-ops).

Não publique a main atual supondo que ela representa a versão distribuída.
A importação ou organização no GitHub não autoriza ligar deploy automático.

## Verificação

O check `verify` verifica arquivos operacionais, JSON, conflitos, arquivos privados e segredos introduzidos nos commits.
Actions e scanner têm versões fixadas. O scanner não ignora novos segredos para acomodar achados antigos.
O histórico anterior à base é uma auditoria separada; um PR verde não certifica que esse histórico está limpo.

Execute `node scripts/verify-repository.mjs` e `git diff --check` na branch.
Execute `gitleaks git . --redact --log-opts="origin/main..HEAD"` antes do envio.
Para mudanças apenas operacionais, execute também `node scripts/verify-repository.mjs --require-governance-only`.

Quando existe `scripts/verify-product.sh`, o CI executa esse arquivo.
Caso contrário, o CI rejeita mudanças fora da documentação e dos arquivos de organização.
Antes do primeiro PR funcional, implemente verificações reais para o componente: testes isolados, tipos e build aplicáveis.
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
