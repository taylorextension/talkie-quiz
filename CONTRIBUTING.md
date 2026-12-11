# Como trabalhar neste repositório

Leia [o procedimento](docs/WORKFLOW.md) e [o checkpoint](docs/CHECKPOINT.md).

1. Confirme que a tarefa está autorizada e que a área não tem outro responsável.
2. Preserve alterações existentes e prepare uma cópia limpa.
3. Execute `git fetch origin`.
4. Crie a branch com `git switch -c chore/nome-da-tarefa origin/main`. Use o tipo adequado à tarefa.
5. Registre o objetivo, a branch e a área no checkpoint.
6. Faça somente as alterações necessárias.
7. Execute as verificações e revise `git diff --staged`.
8. Faça o commit com assunto claro e campos `Why:` e `Verified:`.
9. Envie a branch e abra o PR para `main`.
10. Confira as verificações do GitHub na revisão final.

Um PR é a proposta de integração das alterações. Ele não é autorização para publicar em produção.
Não use senhas, dados de clientes ou arquivos `.env` como exemplos.
