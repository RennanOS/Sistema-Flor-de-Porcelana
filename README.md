# Flor de Porcelana

Aplicativo local de gestão para loja de utensílios de casa e decoração.

## Instalar no Windows

Execute o instalador mais recente na pasta `dist` e siga as instruções. Ele atualiza o programa instalado e cria atalhos no menu Iniciar e na Área de Trabalho. Depois, abra **Flor de Porcelana** como qualquer outro programa; não é necessário abrir um navegador.

## Como começar

1. Cadastre os produtos e as quantidades disponíveis em **Estoque**.
2. Cadastre os clientes em **Clientes** antes de registrar vendas e aluguéis.
3. Registre o pedido. Aluguéis e vendas atualizam o estoque automaticamente; a devolução de um aluguel repõe as peças disponíveis.
4. Em **Aluguéis**, use o botão do WhatsApp para preparar uma mensagem de lembrete. Revise e envie a mensagem no WhatsApp.
5. Depois de registrar um aluguel, imprima o termo de responsabilidade em papel A4 para assinatura.
6. Em **Agenda**, organize os itens para retirada e registre o pagamento feito no pedido e na retirada.
7. Em **Controle da loja**, registre despesas e consulte ou imprima o resumo mensal de aluguéis, vendas, entradas e saídas.

## Dados e conexão

Os registros ficam salvos localmente no perfil do aplicativo deste computador; não há sincronização entre dispositivos. O WhatsApp precisa de internet e abre no navegador ou aplicativo associado no Windows, com a mensagem pronta para revisão e envio.

## Executar a partir do projeto

Com Node.js e pnpm instalados, use `pnpm install` uma vez e `pnpm start` para abrir o aplicativo durante o desenvolvimento. Para gerar outro instalador, use `pnpm dist`.
