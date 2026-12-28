// Portuguese body sections for the trust + guide pages
// (trustPages.ts). Hand-translated, same facts and structure as the
// English source: owner Zainab Fatima, analytics/fonts/currency/
// local-storage disclosures unchanged. Lazy-loaded by TrustPage; the
// prerender imports it statically and asserts completeness.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_PT: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'A versão curta',
      body: [
        'O ToolKoraHub é criado e gerido por Zainab Fatima. As ferramentas deste site funcionam no seu próprio navegador: quando junta um PDF, comprime uma foto ou conta palavras, esse trabalho acontece no seu dispositivo e o ficheiro ou texto que inseriu não é enviado para o nosso servidor.',
        'Isso não significa que o seu navegador não faça nenhuma requisição de rede. Carregar qualquer site, incluindo este, contacta servidores. As secções abaixo nomeiam cada terceiro envolvido para poder julgar por si em vez de confiar num slogan.',
      ],
    },
    {
      heading: 'O que não recolhemos',
      body: [
        'Não há contas de utilizador, por isso não guardamos nomes, palavras-passe nem perfis dos visitantes. Não recebemos os ficheiros nem o texto que processa com as ferramentas, e não vendemos dados pessoais a ninguém.',
      ],
    },
    {
      heading: 'Análise de audiência (Google)',
      body: [
        'Usamos o Google Analytics através do Google Tag Manager para ver a utilização agregada — por exemplo, quantas pessoas visitaram o site e quais ferramentas são populares — e assim saber o que melhorar. O Google pode definir cookies e processar o seu endereço IP e informações do dispositivo segundo a sua própria política de privacidade. A análise nunca recebe o conteúdo dos seus ficheiros nem o texto que escreve numa ferramenta.',
        'Pode bloqueá-la com as definições do navegador, um bloqueador de conteúdo ou as ferramentas de exclusão do próprio Google; todas as ferramentas continuam a funcionar sem ela.',
      ],
    },
    {
      heading: 'Fontes (Google Fonts)',
      body: [
        'As fontes da página são carregadas do Google Fonts, o que significa que o seu navegador contacta os servidores de fontes do Google e o Google vê o seu endereço IP nesse pedido. Nenhum dado inserido nas ferramentas é enviado com os pedidos de fontes.',
      ],
    },
    {
      heading: 'Taxas de câmbio',
      body: [
        'As ferramentas de conversão de moeda obtêm taxas de câmbio públicas de open.er-api.com. Só sai do seu dispositivo o pedido das taxas; os valores que converte ficam no seu navegador.',
      ],
    },
    {
      heading: 'Armazenamento no seu dispositivo',
      body: [
        'O site guarda pequenas preferências no armazenamento local do seu navegador: o seu idioma, o tema claro/escuro, as ferramentas guardadas e usadas recentemente, e uma lista de ferramentas em cache para as páginas carregarem mais depressa e poderem funcionar offline após a primeira visita. Isto fica no seu dispositivo, não nos é enviado, e pode apagá-lo a qualquer momento nas definições de dados do site do navegador.',
      ],
    },
    {
      heading: 'Alojamento',
      body: [
        'O site está alojado no Cloudflare Pages. Como qualquer alojamento, a Cloudflare processa dados básicos do pedido (endereço IP, tipo de navegador, página pedida) para servir as páginas e proteger contra abusos, segundo a sua própria política de privacidade.',
      ],
    },
    {
      heading: 'Crianças',
      body: [
        'O ToolKoraHub é um site de utilitários para o público em geral e não se dirige a crianças. Não recolhemos conscientemente informações pessoais de crianças; sem contas nem envios, não há nada que uma criança nos possa transmitir.',
      ],
    },
    {
      heading: 'Os seus direitos e contacto',
      body: [
        `Zainab Fatima é a pessoa responsável por este site. Para qualquer pergunta sobre privacidade, ou para perguntar que dados existem sobre si (na prática: apenas análise agregada), escreva para ${TRUST_CONTACT_EMAIL} ou envie uma mensagem a @buildwithzainab_ no Instagram. Se esta política mudar, a nova versão será publicada nesta página.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Quem cria isto',
      body: [
        'O ToolKoraHub é criado e mantido por Zainab Fatima, programadora de sites e agentes de IA. Pode ver o trabalho dela e escrever-lhe no Instagram em @buildwithzainab_.',
      ],
    },
    {
      heading: 'Porque existe',
      body: [
        'As tarefas diárias com ficheiros — reduzir uma foto para um formulário online, juntar PDFs, fazer uma fatura, calcular o zakat — costumam implicar enviar documentos pessoais para o servidor de um desconhecido, criar uma conta ou bater numa parede de pagamento. O ToolKoraHub faz esses trabalhos dentro do seu navegador: grátis, sem registo, e os seus ficheiros ficam no seu dispositivo.',
        'Põe o urdu em primeiro lugar, com suporte completo de escrita da direita para a esquerda, ao lado do inglês e de outros idiomas, e inclui ferramentas próprias do Paquistão como os tamanhos de foto para formulários NADRA, FPSC e PPSC, calculadoras de zakat e da conta de eletricidade, e formatação de CNIC.',
      ],
    },
    {
      heading: 'Limites honestos',
      body: [
        'Este é um site jovem, criado de forma independente. Algumas ferramentas são mais simples do que as grandes alternativas comerciais, algumas versões noutros idiomas são tradução automática e continuam a melhorar, e os resultados das calculadoras são estimativas: confirme sempre os valores importantes na fonte oficial. Quando uma ferramenta não consegue fazer algo bem no navegador, preferimos deixá-la de fora a fingi-la.',
      ],
    },
    {
      heading: 'Acessibilidade',
      body: [
        'Procuramos controlos utilizáveis com teclado, contraste legível nos temas claro e escuro, e marcação correta de idioma e direção para o urdu e outros idiomas da direita para a esquerda. Se algo for difícil de usar com tecnologia de apoio, diga-nos na página de contacto e trataremos disso como um erro.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Utilização gratuita',
      body: [
        'As ferramentas do ToolKoraHub são gratuitas para uso pessoal e comercial, sem conta. Os ficheiros e documentos que cria com as ferramentas são seus.',
      ],
    },
    {
      heading: 'Fornecidas tal como estão',
      body: [
        'As ferramentas são fornecidas «tal como estão», sem garantia de qualquer tipo. Trabalhamos para as manter precisas e disponíveis, mas não podemos garantir que cada resultado esteja livre de erros nem que o site esteja sempre acessível. Guarde as suas próprias cópias dos ficheiros originais importantes antes de os editar.',
      ],
    },
    {
      heading: 'Calculadoras e estimativas',
      body: [
        'Os resultados das calculadoras — incluindo impostos, zakat, conta de eletricidade, empréstimos, saúde e médias de admissão — são estimativas baseadas nos valores que insere e nas regras integradas em cada ferramenta. As taxas e regras oficiais mudam. Para decisões de dinheiro, saúde, assuntos legais ou admissões, confirme o valor junto da autoridade oficial ou de um profissional qualificado antes de agir.',
      ],
    },
    {
      heading: 'A sua responsabilidade',
      body: [
        'Processe apenas ficheiros e conteúdo que tenha o direito de usar. Não use as ferramentas para infringir a lei, violar os direitos de outra pessoa ou tentar perturbar o site ou aceder sem autorização a ele ou à sua área de administração.',
      ],
    },
    {
      heading: 'Assinaturas e documentos',
      body: [
        'Editar um PDF (juntar, dividir, anotar) pode invalidar assinaturas digitais existentes e pode remover marcadores, campos de formulário ou anexos. Verifique o resultado antes de o enviar a qualquer entidade oficial.',
      ],
    },
    {
      heading: 'Alterações',
      body: [
        'As ferramentas e estes termos podem mudar à medida que o site melhora. A versão em vigor é a desta página.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Entre em contacto',
      body: [
        `O ToolKoraHub é gerido por Zainab Fatima. E-mail: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Os relatórios de erros são mais úteis com o nome da ferramenta, o seu dispositivo/navegador e o que esperava em comparação com o que aconteceu. Por favor, nunca envie por e-mail palavras-passe, códigos OTP, números de CNIC nem documentos privados: nunca precisamos deles para corrigir uma ferramenta.',
      ],
    },
    {
      heading: 'Pedidos de ferramentas',
      body: [
        'Se falta uma ferramenta de que precisa, diga que trabalho ela deveria fazer. Os pedidos que ajudam muitas pessoas, especialmente tarefas em urdu e relacionadas com formulários do Paquistão, passam para a frente da fila.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Nenhum envio de utilizadores é alojado',
      body: [
        'As ferramentas do ToolKoraHub processam os ficheiros dentro do navegador do visitante. Não alojamos, armazenamos nem publicamos ficheiros enviados por utilizadores, por isso não há conteúdo de utilizadores nos nossos servidores para remover.',
      ],
    },
    {
      heading: 'Comunicar um problema',
      body: [
        `Se acredita que o material deste site em si (texto, imagens ou código) infringe os seus direitos de autor, escreva para ${TRUST_CONTACT_EMAIL} com: o seu nome e contacto, a identificação da obra, o URL exato da página e uma declaração de que acredita de boa-fé que a utilização não está autorizada. Vamos analisar e responder, e removeremos ou corrigiremos o material quando a reclamação for válida.`,
        'O nome ToolKoraHub, o logótipo e o conteúdo do site pertencem a Zainab Fatima, salvo indicação em contrário. As bibliotecas de código aberto usadas pelo site permanecem sob as suas próprias licenças.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'A verificação de 1 minuto',
      body: [
        'Abra qualquer ferramenta de ficheiros, por exemplo a ferramenta de juntar PDF ou o compressor de imagens. Prima F12 (ou clique direito, Inspecionar) e abra o separador Rede. Limpe-o, depois escolha um ficheiro e execute a ferramenta.',
        'Verá a página, as fontes e os pedidos de análise que carregaram o site, mas nenhum pedido a transportar o seu ficheiro. O resultado é criado na página e descarregado a partir do seu próprio navegador.',
        'Verificação mais forte: carregue a ferramenta uma vez, ative o modo de voo e execute-a de novo. As ferramentas que não precisam de dados em tempo real continuam a funcionar porque o trabalho é local. As ferramentas de moeda são a exceção: obtêm taxas de câmbio públicas, nunca os seus valores.',
      ],
    },
    {
      heading: 'O que sai mesmo do seu dispositivo',
      body: [
        'Lista honesta: Google Analytics (visitas agregadas), Google Fonts, pedidos de taxas de câmbio e os dados normais de pedido do alojamento. Tudo isso está nomeado na Política de Privacidade. O conteúdo dos seus ficheiros e o texto das ferramentas não fazem parte de nada disso.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Requisitos comuns',
      body: [
        'Os formulários online no Paquistão costumam pedir uma foto JPG pequena. Limites típicos encontrados: candidaturas PPSC abaixo de cerca de 25KB, FPSC abaixo de cerca de 30KB, fotos de passaporte/DGIP de cerca de 35x45mm e abaixo de cerca de 20KB, fotos de identificação tipo NADRA de cerca de 350x467 píxeis, e assinaturas de cerca de 10-20KB.',
        'Estes limites mudam e cada portal é a autoridade final. Leia sempre o tamanho escrito no formulário que está a preencher e depois crie a foto com esses KB exatos.',
      ],
    },
    {
      heading: 'Faça-a num minuto',
      body: [
        'Abra o centro de fotos para formulários, escolha a ferramenta de KB exatos para o seu limite (20KB, 50KB, 100KB), selecione a sua foto e descarregue o resultado. A foto é processada no seu navegador e não é enviada, o que importa para fotos de CNIC e passaporte.',
        'Dicas: use um fundo liso, olhe de frente para a câmara, evite sombras e filtros, e verifique o tamanho do ficheiro descarregado antes de o enviar. Se o portal o rejeitar, experimente o tamanho em KB imediatamente abaixo.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Comece aqui',
      body: [
        'Para redações e trabalhos, o contador de palavras conta as palavras e caracteres em urdu enquanto escreve. O conversor de urdu romanizado para urdu converte texto em urdu romanizado para a escrita urdu. O teclado urdu oferece um teclado no ecrã quando o seu dispositivo não tem um.',
        'Para formulários e cheques, a ferramenta de rupias por extenso (urdu) escreve um valor por extenso em urdu. O conversor de calendário islâmico alterna entre datas islâmicas e gregorianas. As calculadoras de zakat, conta de eletricidade e imposto móvel PTA cobrem cálculos comuns do Paquistão.',
        'Tudo é grátis, não precisa de registo e o seu texto fica no seu navegador. Mude o idioma do site para urdu para uma interface completa da direita para a esquerda.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Escalões: o preço sobe por degraus',
      body: [
        'A eletricidade residencial no Paquistão é cobrada por escalões: o primeiro bloco de unidades (por exemplo até 100) tem um preço por unidade, o bloco seguinte (101-200) um preço mais alto, depois 201-300, 301-400 e acima ainda mais alto. Como as unidades posteriores custam mais, duplicar as suas unidades mais do que duplica o custo da energia.',
        'Sobre o custo da energia vêm encargos fixos, ajuste do preço do combustível, ajuste trimestral de tarifa, imposto sobre a eletricidade, GST e outras taxas. Estes mudam consoante o mês e a companhia (LESCO, K-Electric, IESCO, MEPCO e outras), por isso duas casas com as mesmas unidades podem receber contas diferentes.',
      ],
    },
    {
      heading: 'Protegido ou não protegido: a linha das 200 unidades',
      body: [
        'Os consumidores que se mantêm em 200 unidades ou menos durante vários meses seguidos são considerados protegidos e pagam tarifas mais baixas. Ultrapasse as 200 e pode perder esse estatuto, de modo que a conta seguinte é cobrada a tarifas não protegidas: esse é o salto que as pessoas notam quando 201 unidades custam muito mais do que 199.',
        'A poupança prática segue-se da estrutura: mantenha o uso mensal abaixo do limite de escalão de que está perto, desloque as cargas pesadas (ferro, bomba de água, ar condicionado) para fora do mesmo período de faturação quando possível, e leia o seu contador perto da data de leitura para que uma leitura estimada não o empurre para lá de um limite.',
      ],
    },
    {
      heading: 'Estime antes de a conta chegar',
      body: [
        'Use a calculadora da conta de eletricidade do Paquistão no ToolKoraHub: insira as suas unidades para ver a estimativa por escalões e perceber em que escalão cai. É uma estimativa para planear: a calculadora usa a tarifa doméstica S.R.O. 279(I)/2026 (12 fev. 2026, verificada pela última vez em 2026-12-27), as tarifas são revistas pela NEPRA e pelo governo, e o valor a pagar é sempre o impresso na sua conta oficial.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'As três perguntas',
      body: [
        'O cálculo do zakat responde a três perguntas: (1) Qual é a minha riqueza sujeita a zakat? (2) Atinge o nisab? (3) Passou um ano lunar mantendo-se no nisab ou acima? Se a resposta a tudo for sim, o zakat é 2,5% do valor líquido.',
        'A riqueza sujeita a zakat inclui normalmente dinheiro, saldos bancários, ouro, prata, mercadorias/stock comercial para venda e dinheiro que lhe devem e espera recuperar. A sua casa, carro e bens pessoais não estão incluídos. As dívidas vencidas são subtraídas.',
      ],
    },
    {
      heading: 'Nisab: medido em ouro ou em prata',
      body: [
        'O limiar do nisab mede-se comummente como o valor de 87,48 gramas de ouro ou 612,36 gramas de prata. Como a prata é mais barata, o nisab em prata é muito mais baixo, e muitos estudiosos aconselham usá-lo para que mais riqueza seja purificada e chegue a quem precisa; outros usam a medida em ouro. Esta escolha muda se o zakat é devido ou não para valores menores, por isso siga a orientação em que confia.',
        'Avalie o ouro e a prata ao preço de mercado de hoje na sua data de zakat. Para joias, a prática difere entre escolas de pensamento, especialmente para peças de uso pessoal habitual.',
      ],
    },
    {
      heading: 'Exemplo resolvido e ferramenta',
      body: [
        'Exemplo: dinheiro e banco Rs 400.000, ouro no valor de Rs 600.000, mercadorias comerciais Rs 200.000, dívidas vencidas Rs 100.000. Líquido = Rs 1.100.000. Se isso estiver acima do seu nisab, zakat = 2,5% de 1.100.000 = Rs 27.500.',
        'A calculadora de zakat do Paquistão no ToolKoraHub faz esta aritmética por si no seu navegador. É uma calculadora, não uma fatwa: para pensões, avaliação de stock comercial ou riqueza familiar conjunta, confirme com um estudioso qualificado.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Primeiro a ordem, depois o tamanho',
      body: [
        'Os portais costumam pedir um único PDF com vários documentos. Ponha-os na ordem em que o anúncio os enumera (normalmente CNIC, página de foto, certificados de estudos, experiência), junte-os e só depois comprima. Comprimir cada ficheiro separadamente primeiro desperdiça qualidade e torna o tamanho final imprevisível.',
        'Use a ferramenta de juntar PDF no ToolKoraHub e depois abra o ficheiro junto e verifique se cada página está presente, direita e legível antes de o reduzir.',
      ],
    },
    {
      heading: 'Limites exatos em KB',
      body: [
        'Se o portal diz menos de 500KB, aponte um pouco abaixo do limite, não exatamente nele, porque os portais medem os kilobytes de forma ligeiramente diferente. As ferramentas de tamanho exato (comprimir PDF para 100KB, 200KB, 500KB, 1MB) procuram a qualidade automaticamente. As páginas digitalizadas comprimem muito menos do que PDFs de texto; uma digitalização desfocada forçada a 100KB pode ficar ilegível e fazer rejeitar a candidatura, por isso volte a digitalizar com boa luz em vez de esmagar uma má digitalização.',
        'A compressão para tamanho exato pode rasterizar as páginas, o que remove o texto selecionável e a validade da assinatura digital. Guarde o seu PDF junto original; envie apenas a cópia comprimida.',
      ],
    },
    {
      heading: 'Verificação final antes de enviar',
      body: [
        'Abra o ficheiro exato que vai enviar. Verifique a primeira e a última página, amplie a 100% o texto mais pequeno, confirme que o nome do ficheiro é simples (o seu nome e o documento, sem caracteres especiais) e guarde uma cópia do que enviou com a data.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'As relações fixas',
      body: [
        'As relações entre as unidades não mudam: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, e 1 murabba (quadrado) = 25 acres na maior parte do Punjab. Assim, 10 marla é meio kanal, e 2 kanal é um quarto de acre.',
      ],
    },
    {
      heading: 'Que marla? 272,25 ou 225 pés quadrados',
      body: [
        'O marla padrão usado nos registos de receitas é de 272,25 pés quadrados (30,25 jardas quadradas), o que faz 1 kanal = 5.445 pés quadrados e 1 acre = 43.560 pés quadrados. Algumas sociedades de habitação e parcelas urbanas antigas usam um marla de 225 pés quadrados (25 jardas quadradas), fazendo o seu kanal de 4.500 pés quadrados. A diferença é de cerca de 17%, suficiente para mudar uma negociação de preço, por isso pergunte sempre que marla o vendedor e o registo estão a usar, e confirme com o documento fard/registo.',
      ],
    },
    {
      heading: 'Exemplos resolvidos',
      body: [
        'Uma parcela de 5 marla com o marla padrão é 5 x 272,25 = 1.361,25 pés quadrados. Uma parcela de 1 kanal é 20 marla = 5.445 pés quadrados. Um terreno de 3 kanal 10 marla é 70 marla, que é 70/160 = 0,4375 acres.',
        'O conversor de marla, kanal e acre no ToolKoraHub faz esta aritmética instantaneamente. Converte unidades; não verifica a propriedade, os limites nem o padrão de marla num registo concreto.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Os escalões aplicam-se ao salário anual',
      body: [
        'O imposto sobre o salário calcula-se sobre o salário anual tributável total, não mês a mês. Cada escalão taxa apenas o rendimento dentro dele: o primeiro escalão pode ser taxado a 0%, o seguinte a uma percentagem pequena e os escalões superiores a taxas mais altas. A sua taxa efetiva é, portanto, menor do que a taxa do escalão superior que se aplica à sua última rupia.',
        'Os empregadores estimam o seu salário anual, calculam o imposto anual e retêm aproximadamente um doze avos em cada mês. Um bónus, atrasados, um aumento a meio do ano ou entrar/sair a meio do ano muda a estimativa, de modo que um mês pode mostrar uma dedução maior que acerta a diferença.',
      ],
    },
    {
      heading: 'O que conta, o que reduz o imposto',
      body: [
        'O salário base e a maioria dos subsídios em dinheiro são tributáveis. Alguns subsídios e benefícios têm isenções específicas ou tratamento reduzido segundo a Portaria do Imposto sobre o Rendimento, e o fundo de previdência aprovado, a pensão e certos créditos por investimento/doações podem reduzir a obrigação final quando reclamados corretamente na declaração. O estatuto de declarante face a não declarante afeta sobretudo as taxas de retenção em muitas outras transações; para o salário, o cálculo por escalões é o núcleo.',
      ],
    },
    {
      heading: 'Estime e depois verifique',
      body: [
        'A calculadora de imposto salarial do Paquistão no ToolKoraHub estima a retenção mensal a partir do seu salário mensal usando os escalões salariais do ano fiscal 2026-27 (Lei das Finanças 2026, verificada pela última vez em 2026-12-27). Os escalões são revistos nos orçamentos, por isso trate o resultado como uma estimativa de planeamento e verifique-o com o seu recibo de vencimento e a tabela de escalões da FBR para o ano fiscal correspondente. Este guia é informação geral, não aconselhamento fiscal para o seu caso concreto.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'As cinco coisas de que cada fatura precisa',
      body: [
        'Uma fatura profissional contém: o seu nome ou nome comercial e contacto, o nome do cliente, um número de fatura único, a data de emissão e a data de vencimento do pagamento, e uma lista detalhada do trabalho com quantidade, taxa e valor por linha. Adicione o total, qualquer imposto ou desconto na sua própria linha, e instruções de pagamento claras (banco, carteira ou link de pagamento). A falta de instruções de pagamento é a razão mais comum pela qual um trabalho terminado é pago tarde.',
        'Numere as faturas em sequência (por exemplo INV-001, INV-002) e nunca reutilize um número, nem para uma fatura cancelada. Os números sequenciais tornam os seus registos, a sua declaração fiscal e o seguimento com clientes fáceis de auditar.',
      ],
    },
    {
      heading: 'Datas de vencimento, adiantamentos e pagamento tardio',
      body: [
        'Indique a data de vencimento como data de calendário, não apenas «Net 30», para não haver discussão sobre quando o prazo começou a contar. Para clientes novos, um adiantamento de 50% antes de começar o trabalho é prática normal para freelancers no Paquistão e protege ambas as partes. Se o pagamento atrasar, envie um lembrete amável com a fatura anexada de novo; a maioria dos pagamentos tardios é esquecimento, não recusa.',
      ],
    },
    {
      heading: 'Faça-a grátis no seu navegador',
      body: [
        'O centro gerador de faturas no ToolKoraHub reúne ferramentas de fatura, recibo e orçamento que funcionam no seu navegador sem registo nem envios, de modo que os nomes dos clientes e os valores ficam no seu dispositivo. Verifique o total, a linha de imposto e os dados bancários uma vez antes de enviar, e guarde uma cópia de cada fatura que emitir. Este guia é informação geral, não aconselhamento fiscal nem jurídico; confirme o tratamento fiscal dos seus rendimentos com as orientações da FBR ou um contabilista.',
      ],
    },
  ],
};
