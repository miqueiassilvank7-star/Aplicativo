window.ULTIMO_SINAL_CASES.push({
  id:'plantao-meia-noite', number:'CASO 04', title:'Plantão da meia-noite',
  summary:'A enfermeira Joana não voltou para casa depois do turno. O hospital diz que ela saiu pela entrada principal; os registros contam outra história.',
  victim:{name:'Joana Reis',detail:'Enfermeira · Hospital Santa Brisa',initials:'JR'},
  apps:[
    {id:'mensagens',name:'Mensagens',icon:'✉',records:[
      {when:'Ontem · 21:06 · Joana',text:'A escala mudou de novo. Vou cobrir a ala pediátrica até meia-noite e depois pego o ônibus das 00:20.'},
      {when:'Ontem · 21:11 · Caio',text:'Você me disse que sairia às dez. Quer que eu espere no portão?'},
      {when:'Ontem · 21:13 · Joana',text:'Não precisa. A câmera do corredor B está apagada desde a manutenção. Vou pela recepção, como sempre.'},
      {when:'Ontem · 22:02 · Joana',text:'A pasta de plantão sumiu da sala. Deixei uma cópia no armário de medicação, mas não quero acusar ninguém sem conferir.'},
      {when:'Ontem · 22:18 · Caio',text:'Apareceu um crachá seu no estacionamento. A foto não parece recente.'},
      {when:'Ontem · 22:20 · Joana',text:'O meu crachá está comigo. Alguém está usando uma cópia. Se eu desaparecer do registro, olhe a foto do mural da equipe.'},
      {when:'Hoje · 00:32 · Caio',text:'A recepção jurou que você saiu às 23:58. O ônibus não viu você embarcar. Vou guardar as mensagens.'},
      {when:'Hoje · 07:15 · Joana',text:'Estou bem e em lugar seguro. Não fui embora do hospital pela recepção. Não avise ainda quem mexeu no sistema.'}
    ]},
    {id:'fotos',name:'Fotos',icon:'▧',records:[
      {when:'Há 2 semanas · mural da equipe',text:'Foto do mural: ao fundo, o cartaz da campanha “Maré baixa, luz acesa”. A equipe apelidou o turno noturno de Maré Baixa.'},
      {when:'Ontem · 22:14 · corredor B',text:'Reflexo no vidro mostra um uniforme de supervisão perto do armário de medicação; o rosto ficou fora do enquadramento.'},
      {when:'Ontem · 23:40 · entrada principal',text:'Imagem de baixa resolução atribuída a Joana. O crachá está do lado errado e a pessoa usa o relógio de pulso que aparece no inventário de outra pessoa.'}
    ]},
    {id:'ligacoes',name:'Ligações',icon:'◖',records:[
      {when:'Ontem · 22:29 · recebida',text:'Caio · 3 min. Confirma que Joana estava no prédio e pediu para não avisar a chefia até verificar o crachá duplicado.'},
      {when:'Ontem · 23:57 · chamada interna',text:'Recepção · 18 s. A pessoa que ligou pediu para registrar saída de Joana, mas não respondeu quando perguntaram o número do ramal.'},
      {when:'Hoje · 00:16 · recebida',text:'Central de transporte · 1 min. Nenhuma passageira com o nome de Joana embarcou no ônibus das 00:20.'},
      {when:'Hoje · 06:50 · perdida',text:'Número de Joana. Sem mensagem de voz.'}
    ]},
    {id:'mapa',name:'Mapa',icon:'⌖',records:[{when:'Ontem · 23:51',text:'O crachá original de Joana permaneceu no setor pediátrico. O leitor da saída de serviço registrou um crachá temporário da administração.'}],map:{label:'Hospital Santa Brisa · saída de serviço'}},
    {id:'banco',name:'Banco',icon:'＄',locked:true,password:{value:'marebaixa',lockText:'Acesso restrito. A imagem do mural pode ajudar.',hint:'No mural, o cartaz dá nome ao turno noturno. Junte as duas palavras, sem espaço.',success:'O extrato registra compra de um crachá em branco pela conta de Mauro, supervisor, na tarde anterior. A cópia da escala foi guardada no armário 218; esse número abre as Notas.'},records:[
      {when:'Ontem · 16:08',text:'Compra aprovada · Cartões plásticos para identificação · R$ 42,00 · conta corporativa de Mauro Lessa.'},
      {when:'Ontem · 23:54',text:'Impressão de crachá temporário · terminal administrativo · solicitante ML.'},
      {when:'Ontem · 23:59',text:'Compra recusada · Farmácia Central · R$ 19,90. Tentativa sem vínculo com o hospital.',false:true}
    ]},
    {id:'notas',name:'Notas',icon:'▤',locked:true,password:{value:'0218',lockText:'Esta nota foi protegida depois de uma alteração na escala.',hint:'O Banco informa o armário 218. Complete com zero à esquerda para formar quatro algarismos.',success:'Rascunho: “A gravação que prova quem alterou a saída está no e-mail de auditoria. A senha é o sobrenome do sistema de câmera, seguido do número de letras do nome do setor onde a imagem foi salva.”'},records:[
      {when:'Rascunho · hoje 07:02',text:'A câmera não falhou: a gravação foi exportada antes de apagarem o registro local. Pedi ao suporte uma cópia.'},
      {when:'Rascunho · hoje 07:04',text:'A cópia está na pasta “Pediatria”. O sistema chama-se Olho de Vidro; use a palavra final do nome e conte as letras do setor.'}
    ]},
    {id:'email',name:'E-mail',icon:'＠',locked:true,password:{value:'vidro9',lockText:'Caixa de auditoria protegida.',hint:'Use a palavra final de “Olho de Vidro” e conte as letras de Pediatria.',success:'PROVA FINAL · Relatório de auditoria: Mauro Lessa usou sua credencial para exportar a imagem da recepção às 23:56 e cadastrar o crachá temporário. No vídeo, ele próprio veste o casaco de Joana e encena a saída. Joana confirmou ao suporte que ficou no hospital para preservar a cópia original e está segura. O desaparecimento foi encenado por Mauro para esconder a alteração da escala e atribuir a Joana um erro de dispensação que ele havia cometido.'},records:[
      {when:'Hoje · 07:10 · Auditoria hospitalar',text:'Anexo selado disponível após autenticação.'},
      {when:'Hoje · 07:11 · Suporte',text:'O registro de exportação preserva o usuário, horário e estação usados.'}
    ]}
  ],
  accusation:{prompt:'Quem armou o falso desaparecimento?',suspects:['Caio, que percebeu a inconsistência','Mauro Lessa, supervisor do turno','Joana, que saiu por conta própria e apagou os registros'],correct:'Mauro Lessa, supervisor do turno',motivePrompt:'O que a prova final demonstra?',motives:['Mauro forjou a saída para encobrir a alteração da escala e um erro próprio','Caio levou Joana para fora do hospital','Joana fugiu porque perdeu o crachá'],correctMotive:'Mauro forjou a saída para encobrir a alteração da escala e um erro próprio',explanation:'O crachá original ficou no hospital, o registro do transporte não confirma a saída e o e-mail de auditoria liga Mauro à imagem encenada e ao crachá temporário. Joana está segura; a suspeita sobre ela era a reviravolta.'}
});
