/* ==========================================================================
   ADOUBLEA Engenharia Energia — Interactive Core, Portfolio Filter & PT/EN/ES
   Zero external libraries • Lightweight Vanilla JS • Progressive Enhancement
   ========================================================================== */

const I18N = {
  pt: {
    htmlLang: 'pt-BR',
    topTag: 'Engenharia de Alta Tensão, Subestações & Automação Industrial',
    navHome: 'Home',
    navCompany: 'Empresa',
    navActivities: 'Atividades',
    navClients: 'Clientes e Projetos',
    navContact: 'Contatos',
    ctaHeader: 'Fale com a Adoublea',
    heroBtnPrimary: 'Explorar Atividades',
    heroBtnSecondary: 'Portfólio (+51 Obras)',
    slides: [
      {
        kicker: '01 / 04 • 13,8 kV A 500 kV',
        line1: 'Construção de',
        line2: 'Subestações',
        sub: 'Projetos, montagem eletromecânica, subestações AIS/GIS (SF6) e comissionamento.'
      },
      {
        kicker: '02 / 04 • ALTA TENSÃO',
        line1: 'Linhas de',
        line2: 'Transmissão',
        sub: 'Estudos, obras civis, montagem de torres e lançamento de cabos e OPGW.'
      },
      {
        kicker: '03 / 04 • SUPERVISÃO & CONTROLE',
        line1: 'Automação',
        line2: 'Industrial',
        sub: 'Sistemas SCADA, CLPs redundantes, proteção digital e instrumentação.'
      },
      {
        kicker: '04 / 04 • PROTEÇÃO DE ATIVOS CRÍTICOS',
        line1: 'Cibersegurança',
        line2: 'Industrial & Energia',
        sub: 'Segurança cibernética aplicada a redes operacionais, subestações e infraestrutura crítica.'
      }
    ],
    p1Title: 'Construção de Subestações',
    p2Title: 'Linhas de Transmissão',
    p3Title: 'Automação Industrial',
    p4Title: 'Cibersegurança',
    m1Val: '13,8 a 500 kV',
    m1Label: 'Subestações elétricas (AIS/GIS) e linhas de transmissão de alta tensão',
    m2Val: 'Projetos',
    m2Label: 'Grandes empreendimentos para energia, óleo & gás e infraestrutura',
    m3Val: 'Ciclo Completo',
    m3Label: 'Projeto básico/executivo, montagem, testes e operação assistida',
    m4Val: 'Áreas Técnicas',
    m4Label: 'Civil, elétrica, eletrônica, eletromecânica, instrumentação e SCADA',
    clientsHeading: 'Empresas e operadores que confiam na engenharia da ADOUBLEA',
    aboutEyebrow: 'BEM-VINDO À ADOUBLEA ENGENHARIA ENERGIA',
    aboutTitle: 'Engenharia adaptável, controle rigoroso de processos e entrega acima das expectativas.',
    aboutP1: 'A AdoubleA Engenharia reúne conceitos relacionados a sua capacidade de adaptação ao mercado de prestação de serviços, e tem como objetivo realizar empreendimentos, sempre focada no controle de processos, para atender as condições contratuais, e ainda, visando superar as expectativas de seus clientes.',
    aboutP2: 'Somos uma empresa que atua na realização das etapas de projeto, construção e montagem de subestações elétricas e linhas de transmissão de alta tensão, bem como implementa projetos de automação industrial em diversos processos e segmentos do mercado.',
    mvv1Title: 'Missão',
    mvv1Text: 'Trabalhar atendendo às boas práticas de relacionamento, considerando as necessidades do mercado e respeitando sempre as normas e procedimentos técnicos.',
    mvv2Title: 'Visão',
    mvv2Text: 'Aplicar nosso conhecimento e experiência para conquistar resultados consistentes e oportunidades de longo prazo.',
    mvv3Title: 'Valores',
    mvv3Text: 'Princípios de transparência, integridade, respeito e competência técnica para superar grandes desafios.',
    aboutBtn: 'Saiba mais sobre a empresa',
    aboutFloatVal: 'Até 500 kV',
    aboutFloatText: 'Execução própria em obras civis, montagem eletromecânica, proteção e comissionamento.',
    actEyebrow: 'PRINCIPAIS ATIVIDADES',
    actTitle: 'Soluções integradas de engenharia para sistemas críticos',
    actIntro: 'As atividades principais da empresa compreendem o desenvolvimento e execução do projeto básico e executivo, bem como realizar os serviços de montagem, implantação e administração de empreendimentos contemplando as áreas de engenharia civil, elétrica, eletrônica, eletromecânica, instrumentação e automação industrial:',
    act1Title: 'Automação Industrial',
    act1Desc: 'Projetar e implementar soluções de automação, programação de CLPs, malhas Fieldbus, testes funcionais, start-up e operação assistida.',
    act1Tag: 'CLP • Fieldbus • Start-Up',
    act2Title: 'Linhas de Transmissão',
    act2Desc: 'Construção de linhas de transmissão de alta tensão: estudos, projetos, fundações especiais, montagem de torres e lançamento de cabos e OPGW.',
    act2Tag: '13,8 kV a 500 kV • OPGW',
    act3Title: 'Subestações Industriais',
    act3Desc: 'Montagem, instalação, ensaios e manutenção de subestações convencionais e isoladas a gás SF6 (GIS), pátios, transformadores e painéis.',
    act3Tag: 'AIS & GIS (SF6) • Comissionamento',
    act4Title: 'Instrumentação',
    act4Desc: 'Medidores de unidades de engenharia, montagem, calibração e interligação de instrumentos de vazão, pressão, densidade, vibração e temperatura.',
    act4Tag: 'Calibração & Processo',
    act5Title: 'Sistema SCADA',
    act5Desc: 'Configuração e parametrização de sistemas de aquisição de dados, supervisão e controle em salas de controle locais e remotas.',
    act5Tag: 'Supervisão Local & Remota',
    act6Title: 'Estudos Elétricos',
    act6Desc: 'Projetos de supervisão, proteção e controle, memórias de cálculo, especificações técnicas e parametrização de relés digitais multifunção.',
    act6Tag: 'Proteção Digital & Cálculo',
    actLink: 'Ver escopo detalhado',
    lifeEyebrow: 'METODOLOGIA DE ENTREGA',
    lifeTitle: 'Do estudo de engenharia à entrega definitiva para operação',
    lifeLead: 'Atuação integrada em todas as fases do empreendimento, garantindo conformidade normativa, rastreabilidade e confiabilidade operacional.',
    s1Title: 'Projetos & Estudos',
    s1Desc: 'Projetos básico e executivo, memórias de cálculo, estudos elétricos e especificações técnicas rigorosas.',
    s2Title: 'Obras Civis & Montagem',
    s2Desc: 'Construção civil, montagem eletromecânica de pátios e torres, painéis eletroeletrônicos e lançamento de cabos.',
    s3Title: 'Automação, CLP & SCADA',
    s3Desc: 'Parametrização de relés digitais multifunção, redes industriais, CLPs redundantes e centros de controle SCADA.',
    s4Title: 'Ensaios & Comissionamento',
    s4Desc: 'Testes em equipamentos de alta tensão, start-up, documentação as-built, treinamento e operação assistida.',
    projEyebrow: 'PORTFÓLIO COMPROVADO EM CAMPO',
    projTitle: 'Empreendimentos de alta complexidade executados no Brasil',
    projBtnAll: 'Ver todos os 51 projetos',
    sc1P: 'Execução de projeto, montagem, instalação, testes e comissionamento da nova Subestação de Entrada em 138 kV isolada a gás SF6 (GIS) (SUB-210) e SUB-200 (13,8 kV) na REDUC.',
    sc2P: 'Construção e montagem de Linha de Transmissão de 345 kV (loop com 52 km de extensão) interligando a SE Venda das Pedras à LT 345 kV Adrianópolis–Macaé, incluindo obras civis e equipamentos.',
    sc3P: 'Elaboração de Especificação Técnica para o ONS (Operador Nacional do Sistema Elétrico) para seleção de sistemas de supervisão e controle conforme critérios do Setor Elétrico Nacional.',
    sc4P: 'Obras civis e montagem eletromecânica para reconstrução da LT 440 kV Ilha Solteira – Bauru e interligação aérea 345 kV / 138 kV na SE Bandeirantes.',
    cap1: 'Trabalhos em linha de transmissão de alta tensão',
    cap2: 'Montagem de torres de transmissão de grande porte',
    cap3: 'Fundações especiais e travessias aquáticas',
    cap4: 'Içamento e instalação de painéis e subestações',
    cap5: 'Estruturas e bases de concreto para torres em lâmina d\'água',
    cap6: 'Torre de alta tensão sobre fundação especial concluída',
    cap7: 'Obras civis e armação estrutural para transmissão',
    cap8: 'Concretagem especial com apoio fluvial',
    cap9: 'Montagem eletromecânica e instrumentação industrial',
    cap10: 'Instalação, testes funcionais e comissionamento',
    ctaTitle: 'Pronto para discutir o escopo técnico do seu próximo empreendimento?',
    ctaDesc: 'Nossa equipe de engenharia atende projetos de energia, transmissão, subestações e automação industrial em todo o país.',
    ctaBtn1: 'Solicitar Contato Técnico',
    footerMotto: 'A trajetória da empresa é marcada pela busca de novas oportunidades e por grandes desafios.',
    footerNavTitle: 'Navegação',
    footerSpecTitle: 'Especialidades',
    footerAddrTitle: 'Sede — Rio de Janeiro',
    footerRights: 'Todos os direitos reservados a AdoubleA Engenharia Energia.',

    // Clientes e Projetos Page
    cliPageKicker: 'PORTFÓLIO & REFERÊNCIAS TÉCNICAS',
    cliPageTitle: 'Clientes e Projetos Executados',
    cliPageLead: 'Histórico comprovado de 51 empreendimentos de engenharia elétrica, linhas de transmissão (até 440/500 kV), subestações AIS/GIS, sistemas SCADA e automação industrial para grandes operadores do Brasil.',
    searchPlaceholder: 'Buscar por cliente, tensão ou escopo (ex.: REDUC, 138 kV, 345 kV, SCADA, ONS, GIS)...',
    fAll: 'Todos (51)',
    fTrans: 'Linhas de Transmissão',
    fSub: 'Subestações (AIS / GIS)',
    fAuto: 'Automação, CLP & SCADA',
    fOil: 'Óleo, Gás & Refinarias',
    fInfra: 'Infraestrutura & Aeroportos',
    countTpl: 'Exibindo {n} de {total} projetos',
    noResults: 'Nenhum projeto encontrado para este filtro. Tente outro termo de busca.',
    galleryKicker: 'REGISTROS DE CAMPO',
    galleryTitle: 'Imagens dos Projetos e Obras Realizadas',

    // Empresa Page
    empPageKicker: 'INSTITUCIONAL',
    empPageTitle: 'Sobre a ADOUBLEA Engenharia Energia',
    empPageLead: 'Capacidade técnica multidisciplinar em subestações elétricas, linhas de transmissão de alta tensão e automação industrial com foco absoluto em controle de processos e segurança.',
    empMvvKicker: 'DIRETRIZES CORPORATIVAS',
    empMvvTitle: 'Missão, Visão e Valores',
    empDiscKicker: 'ATUAÇÃO MULTIDISCIPLINAR',
    empDiscTitle: 'Engenharia integrada em 6 frentes complementares',

    // Atividades Page
    atvPageKicker: 'ESCOPO TÉCNICO COMPLETO',
    atvPageTitle: 'Atividades e Engenharia Especializada',
    atvPageLead: 'As principais atividades da empresa estão relacionadas à execução de serviços de engenharia para atender aos diversos setores da indústria, contemplando projeto básico e executivo, construção, montagem, comissionamento e entrega para operação.',
    subBlockTitle: 'Subestações Elétricas (13,8 kV / 138 kV / 230 kV / 345 kV / 500 kV)',
    subB1: 'Elaborar projetos básico e executivo;',
    subB2: 'Desenvolver memórias de cálculo;',
    subB3: 'Estudos de engenharia e especificações técnicas;',
    subB4: 'Realizar as etapas de construção civil, montagem eletromecânica, instalação e comissionamento de subestações com execução de ensaios em equipamentos elétricos (seccionadoras, disjuntores, transformadores, painéis, TPs, TCs, motores, etc.) e montagem de painéis eletroeletrônicos;',
    subB5: 'Parametrização, configuração, implantação e comissionamento de sistemas de proteção — relés digitais multifunção;',
    subB6: 'Montagem, instalação e configuração de equipamentos eletrônicos (CLPs, rádios, modems, estações de comunicação, redes de operação/engenharia e manutenção);',
    subB7: 'Configuração e parametrização de sistemas de aquisição de dados, supervisão e controle com implantação de Sistemas SCADA na sala de controle local e remota.',
    autoBlockTitle: 'Automação Industrial e Instrumentação',
    autoB1: 'Montagem e instalação de instrumentos de processo (densímetros, pressostatos, transmissores, chaves de fluxo, etc.);',
    autoB2: 'Calibração de instrumentos e malhas de controle;',
    autoB3: 'Realização de testes funcionais;',
    autoB4: 'Desenvolvimento de Sistemas de Controle de Processos;',
    autoB5: 'Programação de CLPs e Sistemas Integrados (incluindo arquiteturas redundantes e Fieldbus);',
    autoB6: 'Sistemas de Supervisão e Controle — SCADA;',
    autoB7: 'Desenvolvimento de Software e Hardware para integração de sistemas;',
    autoB8: 'Comissionamento, Start-Up, Treinamento e Operação Assistida.',
    ltBlockTitle: 'Linhas de Transmissão (13,8 kV / 138 kV / 230 kV / 345 kV / 500 kV)',
    ltB1: 'Estudos de engenharia, especificações técnicas e memórias de cálculo;',
    ltB2: 'Elaboração de projetos básico e executivo (construção, seccionamento, relocação e recapacitação);',
    ltB3: 'Construção civil, fundações especiais, montagem das Torres de Transmissão e lançamento dos cabos condutores, para-raios e OPGW;',
    ltB4: 'Comissionamento, operação assistida e entrega definitiva para operação.',
    faqKicker: 'PERGUNTAS FREQUENTES',
    faqTitle: 'Respostas rápidas sobre capacidades técnicas',
    faqQ1: 'Quais classes de tensão a ADOUBLEA Engenharia Energia atende?',
    faqA1: 'A ADOUBLEA atua em projetos, construção, montagem e comissionamento de subestações elétricas e linhas de transmissão nas classes de 13,8 kV, 88 kV, 138 kV, 230 kV, 345 kV, 440 kV e 500 kV, tanto em subestações convencionais (AIS) quanto isoladas a gás SF6 (GIS).',
    faqQ2: 'A empresa executa o ciclo completo do empreendimento (projeto, obra e comissionamento)?',
    faqA2: 'Sim. O escopo abrange estudos elétricos, memórias de cálculo, projeto básico e executivo, obras civis, montagem eletromecânica, parametrização de relés digitais e SCADA, ensaios de comissionamento, documentação as-built e operação assistida.',
    faqQ3: 'Quais setores industriais e clientes a ADOUBLEA atende?',
    faqA3: 'Atendemos concessionárias e operadores do setor elétrico (como Furnas, ONS, Elecnor, TermoRio e CTEEP), óleo, gás e petroquímica (Petrobras/REDUC, REMAN, Transpetro, Chevron Texaco, RioPolímeros), infraestrutura aeroportuária (Infraero, BR Aviation) e saneamento/indústria.',

    // Contato Page
    cntPageKicker: 'ATENDIMENTO TÉCNICO & COMERCIAL',
    cntPageTitle: 'Entre em Contato com a ADOUBLEA',
    cntPageLead: 'Envie as informações do seu projeto ou fale diretamente com nossa sede em Botafogo, Rio de Janeiro.',
    formTitle: 'Enviar Mensagem para a Engenharia',
    lblName: 'Nome completo *',
    lblCompany: 'Empresa / Organização',
    lblEmail: 'E-mail corporativo *',
    lblPhone: 'Telefone / WhatsApp',
    lblArea: 'Área de interesse',
    optSub: 'Subestações Elétricas (AIS / GIS)',
    optLt: 'Linhas de Transmissão',
    optAuto: 'Automação Industrial, CLP & SCADA',
    optInst: 'Instrumentação & Estudos Elétricos',
    optOther: 'Outros Assuntos / Institucional',
    lblMsg: 'Escopo ou mensagem *',
    btnSend: 'Enviar Mensagem',
    hqTitle: 'Sede — Rio de Janeiro',
    phonesTitle: 'Telefones Diretos',
    emailTitle: 'E-mail Corporativo',
    mapHow: 'Como chegar? Clique para abrir a rota no Google Maps.',
    mapBtn: 'Abrir no Google Maps'
  },

  en: {
    htmlLang: 'en',
    topTag: 'High-Voltage Power Engineering, Substations & Industrial Automation',
    navHome: 'Home',
    navCompany: 'Company',
    navActivities: 'Activities',
    navClients: 'Clients & Projects',
    navContact: 'Contact',
    ctaHeader: 'Talk to Adoublea',
    heroBtnPrimary: 'Explore Activities',
    heroBtnSecondary: 'Portfolio (+51 Works)',
    slides: [
      {
        kicker: '01 / 04 • 13.8 kV TO 500 kV',
        line1: 'Construction of',
        line2: 'Substations',
        sub: 'Engineering design, electromechanical assembly, AIS/GIS (SF6), and commissioning.'
      },
      {
        kicker: '02 / 04 • HIGH VOLTAGE',
        line1: 'Transmission',
        line2: 'Lines',
        sub: 'Studies, civil works, tower erection, and conductor & OPGW stringing.'
      },
      {
        kicker: '03 / 04 • SUPERVISION & CONTROL',
        line1: 'Industrial',
        line2: 'Automation',
        sub: 'SCADA systems, redundant PLCs, digital protection, and instrumentation.'
      },
      {
        kicker: '04 / 04 • CRITICAL INFRASTRUCTURE SECURITY',
        line1: 'OT & Power Grid',
        line2: 'Cybersecurity',
        sub: 'Cybersecurity protection for operational networks, substations, and critical infrastructure.'
      }
    ],
    p1Title: 'Construction of Substations',
    p2Title: 'Transmission Lines',
    p3Title: 'Industrial Automation',
    p4Title: 'Cybersecurity',
    m1Val: '13.8 to 500 kV',
    m1Label: 'High-voltage substations (AIS/GIS) and power transmission lines',
    m2Val: 'Projects',
    m2Label: 'Major deployments across utilities, oil & gas, and infrastructure',
    m3Val: 'Full Lifecycle',
    m3Label: 'Basic/executive design, assembly, testing, and assisted operation',
    m4Val: 'Technical Areas',
    m4Label: 'Civil, electrical, electronic, electromechanical, instrumentation & SCADA',
    clientsHeading: 'Industry leaders and grid operators trusting ADOUBLEA engineering',
    aboutEyebrow: 'WELCOME TO ADOUBLEA ENGENHARIA',
    aboutTitle: 'Adaptable engineering, strict process control, and delivery beyond expectations.',
    aboutP1: 'AdoubleA Engenharia gathers concepts related to its ability to adapt to the services provision market, and aims to perform projects, always focused on process control, to meet contractual conditions, and also, aiming to exceed its customers’ expectations.',
    aboutP2: 'We operate across design, construction, and assembly of electrical substations and high-voltage transmission lines, while implementing industrial automation solutions across demanding market sectors.',
    mvv1Title: 'Mission',
    mvv1Text: 'Work under strong relationship practices, considering market needs and strictly respecting technical standards and procedures.',
    mvv2Title: 'Vision',
    mvv2Text: 'Apply our knowledge and experience to achieve consistent results and long-term opportunities.',
    mvv3Title: 'Values',
    mvv3Text: 'Principles of transparency, integrity, respect, and technical competence to overcome major challenges.',
    aboutBtn: 'Read more about the company',
    aboutFloatVal: 'Up to 500 kV',
    aboutFloatText: 'Turnkey civil works, electromechanical assembly, protection, and commissioning.',
    actEyebrow: 'MAIN ACTIVITIES',
    actTitle: 'Integrated engineering solutions for critical power systems',
    actIntro: 'The company\'s main activities include the main project\'s design and development, as well as implementing services regarding assembling, implantation and management of projects covering the areas of civil, electrical, electronic, electromechanical engineering, instrumentation, and industrial automation:',
    act1Title: 'Industrial Automation',
    act1Desc: 'Design and implement automation solutions, PLC programming, Fieldbus loops, functional testing, start-up, and assisted operation.',
    act1Tag: 'PLC • Fieldbus • Start-Up',
    act2Title: 'Transmission Lines',
    act2Desc: 'Construction of high-voltage transmission lines: engineering studies, special foundations, tower erection, and conductor/OPGW stringing.',
    act2Tag: '13.8 kV to 500 kV • OPGW',
    act3Title: 'Industrial Substations',
    act3Desc: 'Assembly, installation, testing, and maintenance of AIS and SF6 Gas-Insulated Substations (GIS), switchyards, transformers, and panels.',
    act3Tag: 'AIS & GIS (SF6) • Commissioning',
    act4Title: 'Instrumentation',
    act4Desc: 'Design and install engineering units\' measurement and control processes, calibration, and flow, pressure, density, and vibration sensors.',
    act4Tag: 'Calibration & Process',
    act5Title: 'SCADA System',
    act5Desc: 'Configuration and parameterization of data acquisition, supervision, and control systems for local and remote control rooms.',
    act5Tag: 'Local & Remote Supervision',
    act6Title: 'Electrical Studies',
    act6Desc: 'Supervision, protection and control projects, calculation reports, technical specifications, and digital protection relay parameterization.',
    act6Tag: 'Digital Protection & Studies',
    actLink: 'View detailed scope',
    lifeEyebrow: 'DELIVERY METHODOLOGY',
    lifeTitle: 'From engineering studies to final operational handover',
    lifeLead: 'Integrated execution across every project stage, ensuring regulatory compliance, traceability, and grid reliability.',
    s1Title: 'Design & Studies',
    s1Desc: 'Basic and executive engineering, calculation reports, electrical studies, and technical specifications.',
    s2Title: 'Civil & Electromechanical',
    s2Desc: 'Civil construction, switchyard and tower erection, control panels, and conductor/OPGW cable deployment.',
    s3Title: 'Automation, PLC & SCADA',
    s3Desc: 'Multifunction digital relay settings, industrial networks, redundant PLCs, and SCADA control centers.',
    s4Title: 'Testing & Commissioning',
    s4Desc: 'High-voltage equipment testing, start-up, as-built documentation, training, and assisted operation.',
    projEyebrow: 'FIELD-PROVEN PORTFOLIO',
    projTitle: 'High-complexity projects delivered across Brazil',
    projBtnAll: 'View all 51 projects',
    sc1P: 'Engineering design, assembly, installation, testing, and commissioning of the new 138 kV SF6 Gas-Insulated Substation (GIS SUB-210) and 13.8 kV SUB-200 at Petrobras REDUC.',
    sc2P: 'Construction and assembly of a 52 km, 345 kV Transmission Line loop connecting Venda das Pedras Substation to the 345 kV Adrianópolis–Macaé line, including civil works and equipment.',
    sc3P: 'Development of Technical Specifications for ONS (Brazilian National System Operator) to qualify SCADA supervision and control systems under national grid standards.',
    sc4P: 'Civil works and electromechanical assembly for the reconstruction of the 440 kV Ilha Solteira – Bauru Transmission Line and 345/138 kV interconnection at Bandeirantes Substation.',
    cap1: 'High-voltage transmission line work at height',
    cap2: 'Large-scale transmission tower erection',
    cap3: 'Special foundations & water crossings',
    cap4: 'Substation panel rigging & installation',
    cap5: 'Concrete beams & tower foundations over water',
    cap6: 'Completed high-voltage tower on aquatic foundation',
    cap7: 'Civil works & structural reinforcement for transmission',
    cap8: 'Barge-assisted marine concrete pouring',
    cap9: 'Electromechanical assembly & industrial instrumentation',
    cap10: 'Installation, functional testing & commissioning',
    ctaTitle: 'Ready to scope your next power or automation project?',
    ctaDesc: 'Our engineering team delivers power, transmission, substation, and industrial automation projects nationwide.',
    ctaBtn1: 'Contact Engineering Team',
    footerMotto: 'The company\'s trajectory is marked by the search for new opportunities and great challenges.',
    footerNavTitle: 'Website Pages',
    footerSpecTitle: 'Core Capabilities',
    footerAddrTitle: 'Headquarters — Rio de Janeiro',
    footerRights: 'All rights reserved to AdoubleA Engenharia Energia.',

    cliPageKicker: 'PORTFOLIO & TECHNICAL REFERENCES',
    cliPageTitle: 'Clients & Delivered Projects',
    cliPageLead: 'Proven track record of 51 electrical engineering, high-voltage transmission (up to 440/500 kV), AIS/GIS substation, SCADA, and industrial automation projects for major operators in Brazil.',
    searchPlaceholder: 'Search by client, voltage, or scope (e.g., REDUC, 138 kV, 345 kV, SCADA, ONS, GIS)...',
    fAll: 'All (51)',
    fTrans: 'Transmission Lines',
    fSub: 'Substations (AIS / GIS)',
    fAuto: 'Automation, PLC & SCADA',
    fOil: 'Oil, Gas & Refineries',
    fInfra: 'Infrastructure & Airports',
    countTpl: 'Showing {n} of {total} projects',
    noResults: 'No projects matched your filter. Try a different keyword.',
    galleryKicker: 'FIELD EXECUTION GALLERY',
    galleryTitle: 'Project & Construction Site Gallery',

    empPageKicker: 'ABOUT US',
    empPageTitle: 'About ADOUBLEA Engenharia Energia',
    empPageLead: 'Multidisciplinary engineering capability across electrical substations, high-voltage transmission lines, and industrial automation with strict process control.',
    empMvvKicker: 'CORPORATE PRINCIPLES',
    empMvvTitle: 'Mission, Vision & Values',
    empDiscKicker: 'MULTIDISCIPLINARY ENGINEERING',
    empDiscTitle: 'Integrated capabilities across 6 core disciplines',

    atvPageKicker: 'FULL TECHNICAL SCOPE',
    atvPageTitle: 'Activities & Specialized Engineering',
    atvPageLead: 'Our core engineering services support demanding industrial sectors from basic and executive design to construction, electromechanical assembly, commissioning, and operational handover.',
    subBlockTitle: 'Electrical Substations (13.8 kV / 138 kV / 230 kV / 345 kV / 500 kV)',
    subB1: 'Basic and executive engineering design;',
    subB2: 'Engineering calculation reports;',
    subB3: 'Electrical studies and technical specifications;',
    subB4: 'Civil construction, electromechanical assembly, installation, and substation commissioning with electrical equipment testing (disconnectors, circuit breakers, transformers, panels, PTs, CTs, motors) and control panel assembly;',
    subB5: 'Parameterization, configuration, deployment, and commissioning of digital protection systems — multifunction relays;',
    subB6: 'Assembly, installation, and configuration of electronic and telecom equipment (PLCs, radios, modems, communication stations, O&M networks);',
    subB7: 'Configuration and parameterization of data acquisition, supervision, and control systems with local and remote SCADA control rooms.',
    autoBlockTitle: 'Industrial Automation & Instrumentation',
    autoB1: 'Assembly and installation of process instruments (densitometers, pressure switches, transmitters, flow switches, etc.);',
    autoB2: 'Instrument and control-loop calibration;',
    autoB3: 'Functional testing execution;',
    autoB4: 'Process Control System development;',
    autoB5: 'PLC and Integrated Systems programming (including redundant architectures and Fieldbus);',
    autoB6: 'SCADA Supervision and Control Systems;',
    autoB7: 'Custom Software and Hardware development for system integration;',
    autoB8: 'Commissioning, Start-Up, Operator Training, and Assisted Operation.',
    ltBlockTitle: 'Transmission Lines (13.8 kV / 138 kV / 230 kV / 345 kV / 500 kV)',
    ltB1: 'Engineering studies, technical specifications, and calculation reports;',
    ltB2: 'Basic and executive design (new lines, sectioning, relocation, and uprating);',
    ltB3: 'Civil construction, special foundations, transmission tower erection, and conductor, shield wire, and OPGW cable stringing;',
    ltB4: 'Commissioning, assisted operation, and final operational handover.',
    faqKicker: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Quick answers on technical capabilities',
    faqQ1: 'Which voltage classes does ADOUBLEA Engenharia Energia cover?',
    faqA1: 'ADOUBLEA delivers design, construction, assembly, and commissioning for substations and transmission lines across 13.8 kV, 88 kV, 138 kV, 230 kV, 345 kV, 440 kV, and 500 kV, including both Air-Insulated (AIS) and SF6 Gas-Insulated Substations (GIS).',
    faqQ2: 'Does ADOUBLEA execute full turnkey / EPC project lifecycles?',
    faqA2: 'Yes. Scope spans electrical studies, calculation reports, basic and executive design, civil works, electromechanical assembly, digital relay and SCADA parameterization, commissioning tests, as-built documentation, and assisted operation.',
    faqQ3: 'Which industries and operators does ADOUBLEA serve?',
    faqA3: 'We serve power utilities and grid operators (Furnas, ONS, Elecnor, TermoRio, CTEEP), oil, gas & petrochemicals (Petrobras/REDUC, REMAN, Transpetro, Chevron Texaco, RioPolímeros), airport infrastructure (Infraero, BR Aviation), and water/industrial plants.',

    cntPageKicker: 'TECHNICAL & COMMERCIAL INQUIRIES',
    cntPageTitle: 'Contact ADOUBLEA Engineering',
    cntPageLead: 'Share your project requirements or connect directly with our headquarters in Botafogo, Rio de Janeiro.',
    formTitle: 'Send a Message to Engineering',
    lblName: 'Full name *',
    lblCompany: 'Company / Organization',
    lblEmail: 'Business e-mail *',
    lblPhone: 'Phone / WhatsApp',
    lblArea: 'Area of interest',
    optSub: 'Electrical Substations (AIS / GIS)',
    optLt: 'Transmission Lines',
    optAuto: 'Industrial Automation, PLC & SCADA',
    optInst: 'Instrumentation & Electrical Studies',
    optOther: 'Other / Institutional Inquiry',
    lblMsg: 'Project scope or message *',
    btnSend: 'Send Message',
    hqTitle: 'Headquarters — Rio de Janeiro',
    phonesTitle: 'Direct Phones',
    emailTitle: 'Corporate E-mail',
    mapHow: 'Need directions? Click to open Google Maps.',
    mapBtn: 'Open in Google Maps'
  },

  es: {
    htmlLang: 'es',
    topTag: 'Ingeniería de Alta Tensión, Subestaciones y Automatización Industrial',
    navHome: 'Home',
    navCompany: 'La Empresa',
    navActivities: 'Actividades',
    navClients: 'Clientes y Proyectos',
    navContact: 'Contactos',
    ctaHeader: 'Hable con Adoublea',
    heroBtnPrimary: 'Explorar Actividades',
    heroBtnSecondary: 'Portafolio (+51 Obras)',
    slides: [
      {
        kicker: '01 / 04 • 13,8 kV A 500 kV',
        line1: 'Construcción de',
        line2: 'Subestaciones',
        sub: 'Proyectos, montaje electromecánico, subestaciones AIS/GIS (SF6) y puesta en marcha.'
      },
      {
        kicker: '02 / 04 • ALTA TENSIÓN',
        line1: 'Líneas de',
        line2: 'Transmisión',
        sub: 'Estudios, obras civiles, montaje de torres y tendido de conductores y OPGW.'
      },
      {
        kicker: '03 / 04 • SUPERVISIÓN Y CONTROL',
        line1: 'Automatización',
        line2: 'Industrial',
        sub: 'Sistemas SCADA, PLCs redundantes, protección digital e instrumentación.'
      },
      {
        kicker: '04 / 04 • PROTECCIÓN DE INFRAESTRUCTURA CRÍTICA',
        line1: 'Ciberseguridad',
        line2: 'Industrial y Energía',
        sub: 'Seguridad cibernética aplicada a redes operativas, subestaciones e infraestructura crítica.'
      }
    ],
    p1Title: 'Construcción de Subestaciones',
    p2Title: 'Líneas de Transmisión',
    p3Title: 'Automatización Industrial',
    p4Title: 'Ciberseguridad',
    m1Val: '13,8 a 500 kV',
    m1Label: 'Subestaciones eléctricas (AIS/GIS) y líneas de transmisión de alta tensión',
    m2Val: 'Proyectos',
    m2Label: 'Grandes obras para el sector eléctrico, petróleo y gas e infraestructura',
    m3Val: 'Ciclo Completo',
    m3Label: 'Proyecto básico/ejecutivo, montaje, pruebas y operación asistida',
    m4Val: 'Áreas Técnicas',
    m4Label: 'Civil, eléctrica, electrónica, electromecánica, instrumentación y SCADA',
    clientsHeading: 'Empresas y operadores que confían en la ingeniería de ADOUBLEA',
    aboutEyebrow: 'BIENVENIDOS A ADOUBLEA ENGENHARIA',
    aboutTitle: 'Ingeniería adaptable, estricto control de procesos y resultados que superan expectativas.',
    aboutP1: 'AdoubleA Engenharia reúne conceptos relacionados con su capacidad de adaptarse al mercado de servicios, y tiene como objetivo llevar a cabo proyectos, siempre enfocados en el control de procesos, cumplir con las condiciones contractuales y también, con el objetivo de superar las expectativas de sus clientes.',
    aboutP2: 'Actuamos en el diseño, construcción y montaje de subestaciones eléctricas y líneas de transmisión de alta tensión, además de implementar proyectos de automatización industrial en diversos sectores.',
    mvv1Title: 'Misión',
    mvv1Text: 'Trabajar atendiendo a las buenas prácticas de relacionamiento, considerando las necesidades del mercado y respetando siempre las normas y procedimientos técnicos.',
    mvv2Title: 'Visión',
    mvv2Text: 'Aplicar nuestro conocimiento y experiencia para conquistar resultados sólidos y oportunidades a largo plazo.',
    mvv3Title: 'Valores',
    mvv3Text: 'Principios de transparencia, integridad, respeto y competencia técnica para superar grandes desafíos.',
    aboutBtn: 'Lea más sobre la empresa',
    aboutFloatVal: 'Hasta 500 kV',
    aboutFloatText: 'Ejecución integral en obras civiles, montaje electromecánico, protección y puesta en marcha.',
    actEyebrow: 'PRINCIPALES ACTIVIDADES',
    actTitle: 'Soluciones integradas de ingeniería para sistemas críticos',
    actIntro: 'Las principales actividades de la empresa incluyen el desarrollo y ejecución del proyecto básico y ejecutivo, así como la realización de los servicios de montaje, implantación y gestión de empresas que abarcan las áreas de ingeniería civil, eléctrica, electrónica, electromecánica, instrumentación y automatización industrial:',
    act1Title: 'Automatización Industrial',
    act1Desc: 'Diseñar e implementar soluciones de automatización, programación de PLCs, redes Fieldbus, pruebas funcionales, puesta en marcha y operación asistida.',
    act1Tag: 'PLC • Fieldbus • Start-Up',
    act2Title: 'Líneas de Transmisión',
    act2Desc: 'Construcción de líneas de transmisión de alta tensión: estudios, proyectos, cimentaciones especiales, montaje de torres y tendido OPGW.',
    act2Tag: '13,8 kV a 500 kV • OPGW',
    act3Title: 'Subestaciones Industriales',
    act3Desc: 'Montaje, instalación, ensayos y mantenimiento de subestaciones convencionales y aisladas en gas SF6 (GIS), patios, transformadores y tableros.',
    act3Tag: 'AIS y GIS (SF6) • Comisionamiento',
    act4Title: 'Instrumentación',
    act4Desc: 'Diseñar e instalar procesos de medición y control para unidades de ingeniería, calibración e instrumentación de caudal, presión y vibración.',
    act4Tag: 'Calibración y Proceso',
    act5Title: 'Sistema SCADA',
    act5Desc: 'Configuración y parametrización de sistemas de adquisición de datos, supervisión y control en salas de control locales y remotas.',
    act5Tag: 'Supervisión Local y Remota',
    act6Title: 'Estudios Eléctricos',
    act6Desc: 'Proyectos de supervisión, protección y control, memorias de cálculo, especificaciones técnicas y parametrización de relés digitales.',
    act6Tag: 'Protección Digital y Estudios',
    actLink: 'Ver alcance detallado',
    lifeEyebrow: 'METODOLOGÍA DE ENTREGA',
    lifeTitle: 'Del estudio de ingeniería a la entrega definitiva para operación',
    lifeLead: 'Actuación integrada en todas las etapas del proyecto, garantizando cumplimiento normativo, trazabilidad y confiabilidad operativa.',
    s1Title: 'Proyectos y Estudios',
    s1Desc: 'Proyectos básico y ejecutivo, memorias de cálculo, estudios eléctricos y especificaciones técnicas.',
    s2Title: 'Obras Civiles y Montaje',
    s2Desc: 'Construcción civil, montaje electromecánico de patios y torres, tableros y tendido de conductores.',
    s3Title: 'Automatización, PLC y SCADA',
    s3Desc: 'Parametrización de relés digitales multifunción, redes industriales, PLCs redundantes y centros SCADA.',
    s4Title: 'Ensayos y Puesta en Marcha',
    s4Desc: 'Pruebas en equipos de alta tensión, start-up, documentación as-built, capacitación y operación asistida.',
    projEyebrow: 'PORTAFOLIO COMPROBADO EN CAMPO',
    projTitle: 'Proyectos de alta complejidad ejecutados en Brasil',
    projBtnAll: 'Ver los 51 proyectos',
    sc1P: 'Ejecución de proyecto, montaje, instalación, pruebas y puesta en marcha de la nueva Subestación de Entrada 138 kV aislada en gas SF6 (GIS SUB-210) y SUB-200 (13,8 kV) en REDUC.',
    sc2P: 'Construcción y montaje de Línea de Transmisión de 345 kV (52 km de extensión) interconectando la SE Venda das Pedras con la LT 345 kV Adrianópolis–Macaé, incluyendo obras civiles y equipos.',
    sc3P: 'Elaboración de Especificación Técnica para el ONS (Operador Nacional del Sistema Eléctrico) para selección de sistemas SCADA conforme a los criterios del Sector Eléctrico Nacional.',
    sc4P: 'Obras civiles y montaje electromecánico para la reconstrucción de la LT 440 kV Ilha Solteira – Bauru e interconexión aérea 345/138 kV en la SE Bandeirantes.',
    cap1: 'Trabajos en líneas de transmisión de alta tensión',
    cap2: 'Montaje de torres de transmisión de gran porte',
    cap3: 'Cimentaciones especiales y cruces acuáticos',
    cap4: 'Izaje e instalación de tableros y subestaciones',
    cap5: 'Estructuras y bases de hormigón sobre agua',
    cap6: 'Torre de alta tensión sobre cimentación especial',
    cap7: 'Obras civiles y armadura estructural para transmisión',
    cap8: 'Hormigonado especial con apoyo fluvial',
    cap9: 'Montaje electromecánico e instrumentación industrial',
    cap10: 'Instalación, pruebas funcionales y puesta en marcha',
    ctaTitle: '¿Listo para definir el alcance técnico de su próximo proyecto?',
    ctaDesc: 'Nuestro equipo de ingeniería atiende proyectos de energía, transmisión, subestaciones y automatización industrial en todo el país.',
    ctaBtn1: 'Solicitar Contacto Técnico',
    footerMotto: 'La trayectoria de la empresa está caracterizada por la búsqueda de nuevas oportunidades y grandes desafíos.',
    footerNavTitle: 'Navegación',
    footerSpecTitle: 'Especialidades',
    footerAddrTitle: 'Sede — Río de Janeiro',
    footerRights: 'Todos los derechos reservados a AdoubleA Engenharia Energia.',

    cliPageKicker: 'PORTAFOLIO Y REFERENCIAS TÉCNICAS',
    cliPageTitle: 'Clientes y Proyectos Ejecutados',
    cliPageLead: 'Historial comprobado de 51 proyectos de ingeniería eléctrica, líneas de transmisión (hasta 440/500 kV), subestaciones AIS/GIS, sistemas SCADA y automatización industrial para grandes operadores de Brasil.',
    searchPlaceholder: 'Buscar por cliente, tensión o alcance (ej.: REDUC, 138 kV, 345 kV, SCADA, ONS, GIS)...',
    fAll: 'Todos (51)',
    fTrans: 'Líneas de Transmisión',
    fSub: 'Subestaciones (AIS / GIS)',
    fAuto: 'Automatización, PLC y SCADA',
    fOil: 'Petróleo, Gas y Refinerías',
    fInfra: 'Infraestructura y Aeropuertos',
    countTpl: 'Mostrando {n} de {total} proyectos',
    noResults: 'No se encontraron proyectos para este filtro. Pruebe con otro término.',
    galleryKicker: 'REGISTROS DE CAMPO',
    galleryTitle: 'Imágenes de los Proyectos y Obras Realizadas',

    empPageKicker: 'INSTITUCIONAL',
    empPageTitle: 'Sobre ADOUBLEA Engenharia Energia',
    empPageLead: 'Capacidad técnica multidisciplinaria en subestaciones eléctricas, líneas de transmisión de alta tensión y automatización industrial con estricto control de procesos.',
    empMvvKicker: 'DIRECTRICES CORPORATIVAS',
    empMvvTitle: 'Misión, Visión y Valores',
    empDiscKicker: 'ACTUACIÓN MULTIDISCIPLINARIA',
    empDiscTitle: 'Ingeniería integrada en 6 disciplinas complementarias',

    atvPageKicker: 'ALCANCE TÉCNICO COMPLETO',
    atvPageTitle: 'Actividades e Ingeniería Especializada',
    atvPageLead: 'Las principales actividades de la empresa comprenden servicios de ingeniería para diversos sectores industriales, abarcando proyecto básico y ejecutivo, construcción, montaje, puesta en marcha y entrega para operación.',
    subBlockTitle: 'Subestaciones Eléctricas (13,8 kV / 138 kV / 230 kV / 345 kV / 500 kV)',
    subB1: 'Elaborar proyectos básico y ejecutivo;',
    subB2: 'Desarrollar memorias de cálculo;',
    subB3: 'Estudios de ingeniería y especificaciones técnicas;',
    subB4: 'Construcción civil, montaje electromecánico, instalación y puesta en marcha de subestaciones con ensayos en equipos eléctricos (seccionadores, interruptores, transformadores, tableros, TPs, TCs, motores) y montaje de tableros;',
    subB5: 'Parametrización, configuración, implantación y puesta en marcha de sistemas de protección — relés digitales multifunción;',
    subB6: 'Montaje, instalación y configuración de equipos electrónicos y telecomunicaciones (PLCs, radios, módems, estaciones de comunicación, redes de operación y mantenimiento);',
    subB7: 'Configuración y parametrización de sistemas de adquisición de datos, supervisión y control con implantación de Sistemas SCADA en sala de control local y remota.',
    autoBlockTitle: 'Automatización Industrial e Instrumentación',
    autoB1: 'Montaje e instalación de instrumentos de proceso (densímetros, presostatos, transmisores, interruptores de flujo, etc.);',
    autoB2: 'Calibración de instrumentos y lazos de control;',
    autoB3: 'Realización de pruebas funcionales;',
    autoB4: 'Desarrollo de Sistemas de Control de Procesos;',
    autoB5: 'Programación de PLCs y Sistemas Integrados (incluyendo arquitecturas redundantes y Fieldbus);',
    autoB6: 'Sistemas de Supervisión y Control — SCADA;',
    autoB7: 'Desarrollo de Software y Hardware para integración de sistemas;',
    autoB8: 'Puesta en marcha, Start-Up, Capacitación y Operación Asistida.',
    ltBlockTitle: 'Líneas de Transmisión (13,8 kV / 138 kV / 230 kV / 345 kV / 500 kV)',
    ltB1: 'Estudios de ingeniería, especificaciones técnicas y memorias de cálculo;',
    ltB2: 'Elaboración de proyectos básico y ejecutivo (construcción, seccionamiento, reubicación y recapacitación);',
    ltB3: 'Construcción civil, cimentaciones especiales, montaje de Torres de Transmisión y tendido de cables conductores, pararrayos y OPGW;',
    ltB4: 'Puesta en marcha, operación asistida y entrega definitiva para operación.',
    faqKicker: 'PREGUNTAS FRECUENTES',
    faqTitle: 'Respuestas rápidas sobre capacidades técnicas',
    faqQ1: '¿Qué niveles de tensión atiende ADOUBLEA Engenharia Energia?',
    faqA1: 'ADOUBLEA ejecuta proyectos, construcción, montaje y puesta en marcha de subestaciones y líneas de transmisión en 13,8 kV, 88 kV, 138 kV, 230 kV, 345 kV, 440 kV y 500 kV, tanto convencionales (AIS) como aisladas en gas SF6 (GIS).',
    faqQ2: '¿La empresa ejecuta el ciclo completo del proyecto (diseño, obra y puesta en marcha)?',
    faqA2: 'Sí. El alcance abarca estudios eléctricos, memorias de cálculo, proyecto básico y ejecutivo, obras civiles, montaje electromecánico, parametrización de relés digitales y SCADA, pruebas de puesta en marcha, documentación as-built y operación asistida.',
    faqQ3: '¿Qué sectores industriales y clientes atiende ADOUBLEA?',
    faqA3: 'Atendemos concesionarias y operadores del sector eléctrico (Furnas, ONS, Elecnor, TermoRio, CTEEP), petróleo, gas y petroquímica (Petrobras/REDUC, REMAN, Transpetro, Chevron Texaco, RioPolímeros), infraestructura aeroportuaria (Infraero, BR Aviation) e industria.',

    cntPageKicker: 'ATENCIÓN TÉCNICA Y COMERCIAL',
    cntPageTitle: 'Póngase en Contacto con ADOUBLEA',
    cntPageLead: 'Envíe la información de su proyecto o comuníquese directamente con nuestra sede en Botafogo, Río de Janeiro.',
    formTitle: 'Enviar Mensaje a Ingeniería',
    lblName: 'Nombre completo *',
    lblCompany: 'Empresa / Organización',
    lblEmail: 'Correo corporativo *',
    lblPhone: 'Teléfono / WhatsApp',
    lblArea: 'Área de interés',
    optSub: 'Subestaciones Eléctricas (AIS / GIS)',
    optLt: 'Líneas de Transmisión',
    optAuto: 'Automatización Industrial, PLC y SCADA',
    optInst: 'Instrumentación y Estudios Eléctricos',
    optOther: 'Otros Asuntos / Institucional',
    lblMsg: 'Alcance del proyecto o mensaje *',
    btnSend: 'Enviar Mensaje',
    hqTitle: 'Sede — Río de Janeiro',
    phonesTitle: 'Teléfonos Directos',
    emailTitle: 'Correo Corporativo',
    mapHow: '¿Cómo llegar? Haga clic para abrir la ruta en Google Maps.',
    mapBtn: 'Abrir en Google Maps'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'pt';

  // 1. Sticky Header Scroll State
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 16) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Menu Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mainNav.classList.remove('open'));
    });
  }

  // 3. Hero 3-Pillar Interactive Switcher (Home only)
  const tabs = document.querySelectorAll('.pillar-tab');
  const bgs = document.querySelectorAll('.hero-bg');
  const heroCopyBox = document.getElementById('heroSlideCopy');
  const heroKicker = document.getElementById('heroKicker');
  const heroLine1 = document.getElementById('heroLine1');
  const heroLine2 = document.getElementById('heroLine2');
  const heroSub = document.getElementById('heroSub');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');

  let activeIdx = 0;
  let heroTimer = null;

  function renderHeroText(index, animate = true) {
    const slideData = I18N[currentLang]?.slides?.[index];
    if (!slideData || !heroKicker) return;
    if (!animate) {
      heroKicker.textContent = slideData.kicker;
      heroLine1.textContent = slideData.line1;
      heroLine2.textContent = slideData.line2;
      heroSub.textContent = slideData.sub;
      return;
    }
    heroCopyBox?.classList.add('switching');
    setTimeout(() => {
      heroKicker.textContent = slideData.kicker;
      heroLine1.textContent = slideData.line1;
      heroLine2.textContent = slideData.line2;
      heroSub.textContent = slideData.sub;
      heroCopyBox?.classList.remove('switching');
    }, 180);
  }

  function setHeroSlide(index, animate = true) {
    if (!tabs.length) return;
    activeIdx = (index + tabs.length) % tabs.length;
    tabs.forEach((t, i) => {
      const isAct = i === activeIdx;
      t.classList.toggle('active', isAct);
      t.setAttribute('aria-selected', String(isAct));
    });
    bgs.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
    renderHeroText(activeIdx, animate);
  }

  function startHeroCycle() {
    if (!tabs.length) return;
    if (heroTimer) clearInterval(heroTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    heroTimer = setInterval(() => setHeroSlide(activeIdx + 1, true), 5500);
  }

  if (tabs.length > 0) {
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => { setHeroSlide(idx, true); startHeroCycle(); });
    });
    prevBtn?.addEventListener('click', () => { setHeroSlide(activeIdx - 1, true); startHeroCycle(); });
    nextBtn?.addEventListener('click', () => { setHeroSlide(activeIdx + 1, true); startHeroCycle(); });

    const heroSwipeZone = document.querySelector('.hero-stage') || document.querySelector('.hero');
    if (heroSwipeZone) {
      let touchStartX = 0;
      let touchStartY = 0;
      heroSwipeZone.addEventListener('touchstart', e => {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      heroSwipeZone.addEventListener('touchend', e => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          setHeroSlide(dx < 0 ? activeIdx + 1 : activeIdx - 1, true);
          startHeroCycle();
        }
      }, { passive: true });
    }

    startHeroCycle();
  }

  // 4. Portfolio Filter & Search Engine (clientes.html — 51 static semantic HTML cards)
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('projectSearch');
  const counterEl = document.getElementById('projectCounter');
  const noResultsEl = document.getElementById('noResultsBox');
  let activeCategory = 'all';

  function updatePortfolioFilter() {
    if (!projectCards.length) return;
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;

    projectCards.forEach(card => {
      const cats = (card.getAttribute('data-cat') || '').split(/\s+/);
      const matchCat = activeCategory === 'all' || cats.includes(activeCategory);
      let matchQuery = true;
      if (q) {
        const haystack = [
          card.textContent,
          card.getAttribute('data-pt') || '',
          card.getAttribute('data-en') || '',
          card.getAttribute('data-es') || ''
        ].join(' ').toLowerCase();
        matchQuery = haystack.includes(q);
      }
      const show = matchCat && matchQuery;
      card.hidden = !show;
      if (show) visible++;
    });

    if (counterEl) {
      const tpl = I18N[currentLang]?.countTpl || 'Exibindo {n} de {total} projetos';
      counterEl.textContent = tpl.replace('{n}', visible).replace('{total}', projectCards.length);
    }
    if (noResultsEl) {
      noResultsEl.style.display = visible === 0 ? 'block' : 'none';
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      updatePortfolioFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', updatePortfolioFilter);
  }

  // 5. Instant PT / EN / ES Language Switcher across all pages
  const langBtns = document.querySelectorAll('.lang-btn');
  function applyLanguage(lang) {
    const dict = I18N[lang];
    if (!dict) return;
    currentLang = lang;
    document.documentElement.lang = dict.htmlLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    // Translate static project descriptions & category tags on clientes.html
    document.querySelectorAll('[data-pt]').forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (val) el.textContent = val;
    });

    renderHeroText(activeIdx, false);
    tabs.forEach(tab => {
      const num = tab.querySelector('.pillar-num')?.textContent?.trim() || '';
      const title = tab.querySelector('.pillar-title')?.textContent?.trim() || '';
      if (title) tab.setAttribute('aria-label', `${num} - ${title}`);
    });
    updatePortfolioFilter();

    langBtns.forEach(btn => {
      const isMatch = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    try { localStorage.setItem('adoublea_lang', lang); } catch (_) {}
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
  });

  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = (() => { try { return localStorage.getItem('adoublea_lang'); } catch (_) { return null; } })();
  if (urlLang && I18N[urlLang]) applyLanguage(urlLang);
  else if (savedLang && I18N[savedLang]) applyLanguage(savedLang);
  else updatePortfolioFilter();

  // 6. Home Field Execution Carousel (Auto-sliding + Arrows + Dots + Pause on Hover)
  const fcWrap = document.getElementById('fieldCarousel');
  const fcTrack = document.getElementById('fcTrack');
  const fcPrev = document.getElementById('fcPrev');
  const fcNext = document.getElementById('fcNext');
  const fcDots = document.getElementById('fcDots');

  if (fcWrap && fcTrack) {
    const slides = Array.from(fcTrack.children);
    let fcIndex = 0;
    let fcTimer = null;

    function getVisibleCount() {
      if (window.innerWidth <= 580) return 1;
      if (window.innerWidth <= 960) return 2;
      return 4;
    }

    function getMaxIndex() {
      return Math.max(0, slides.length - getVisibleCount());
    }

    function buildDots() {
      if (!fcDots) return;
      const maxIdx = getMaxIndex();
      fcDots.innerHTML = '';
      for (let i = 0; i <= maxIdx; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === fcIndex ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => {
          goToSlide(i);
          restartFcTimer();
        });
        fcDots.appendChild(dot);
      }
    }

    function goToSlide(idx) {
      const maxIdx = getMaxIndex();
      if (idx > maxIdx) fcIndex = 0;
      else if (idx < 0) fcIndex = maxIdx;
      else fcIndex = idx;

      const slideEl = slides[0];
      if (!slideEl) return;
      const gap = 16;
      const stepPx = slideEl.getBoundingClientRect().width + gap;
      fcTrack.style.transform = `translate3d(-${fcIndex * stepPx}px, 0, 0)`;

      if (fcDots) {
        Array.from(fcDots.children).forEach((d, i) => d.classList.toggle('active', i === fcIndex));
      }
    }

    function restartFcTimer() {
      if (fcTimer) clearInterval(fcTimer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      fcTimer = setInterval(() => goToSlide(fcIndex + 1), 3400);
    }

    fcPrev?.addEventListener('click', () => { goToSlide(fcIndex - 1); restartFcTimer(); });
    fcNext?.addEventListener('click', () => { goToSlide(fcIndex + 1); restartFcTimer(); });
    fcWrap.addEventListener('mouseenter', () => { if (fcTimer) clearInterval(fcTimer); });
    fcWrap.addEventListener('mouseleave', restartFcTimer);
    window.addEventListener('resize', () => { buildDots(); goToSlide(Math.min(fcIndex, getMaxIndex())); });

    buildDots();
    goToSlide(0);
    restartFcTimer();
  }

  // 7. Lightbox for Field Photos
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox]').forEach(card => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-lightbox');
      const alt = card.querySelector('img')?.alt || '';
      if (lightbox && lightboxImg && src) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.classList.add('open');
      }
    });
  });

  if (lightbox && lightboxClose) {
    const closeLb = () => lightbox.classList.remove('open');
    lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  }
});
