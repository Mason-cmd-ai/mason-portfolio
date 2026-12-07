/**
 * Mason · Digital Business & AI — Interactive Behaviors & i18n
 * Features: navigation, scroll spy, reveal animations, Chinese/English toggle.
 */

(function () {
  'use strict';

  /* ============================================================
     Configuration — replace placeholders with real values
     ============================================================ */
  var CONTACT = {
    email: '[your-email@example.com]',       // TODO: replace with real email
    github: 'https://github.com/[your-username]', // TODO: replace with real URL
    wechat: '[your-wechat-id]',              // TODO: replace with real ID
  };

  /* ============================================================
     Internationalization (i18n) dictionaries
     Keys match data-i18n-key attributes in the HTML.
     All entries must exist for both zh and en.
     ============================================================ */
  var I18N = {
    zh: {
      'nav.positioning': '专业定位',
      'nav.capabilities': '能力结构',
      'nav.works': '代表作品',
      'nav.methodology': '工作方法',
      'nav.insights': '专业思考',
      'nav.about': '关于我',
      'nav.contact': '联系合作',
      'hero.title': '让技术真正进入业务<br>让方案走向结果',
      'hero.subtitle': '聚焦企业数字化与AI应用解决方案，以复杂IT项目交付为基础，连接业务理解、流程设计、系统集成与AI工具实践。',
      'hero.ctaWorks': '浏览代表作品',
      'hero.ctaCapabilities': '了解专业方向',
      'hero.panelTitle': '能力方向',
      'hero.panel.delivery': '项目交付',
      'hero.panel.ai': 'AI应用方案',
      'hero.panel.process': '业务流程改进',
      'hero.panel.product': '产品化实践',
      'positioning.title': '我解决什么问题',
      'positioning.core': '我的专业定位是<strong>企业数字化与AI应用解决方案</strong>。',
      'positioning.p1': '从软件实施、项目管理、需求协调到系统集成，多年的行业一线经验让我深入理解不同领域的业务逻辑与技术实现之间的鸿沟。如今我正将传统IT项目交付能力延伸至企业数字化、AI应用解决方案、业务流程改进和轻量化产品开发领域。',
      'positioning.p2': '我相信好的技术方案来自对业务的深刻理解，而非技术的简单堆砌。',
      'positioning.principles.0.title': '业务先于技术',
      'positioning.principles.0.desc': '任何技术方案都必须建立在清晰的业务目标之上，技术是实现手段而非目的本身。',
      'positioning.principles.1.title': '方案连接交付',
      'positioning.principles.1.desc': '设计方案必须可落地，注重从概念到实施的完整链路，不留执行盲区。',
      'positioning.principles.2.title': '验证优于包装',
      'positioning.principles.2.desc': '用实际成果说话，少讲概念多演示。真实可用的原型胜过精美PPT。',
      'positioning.principles.3.title': '持续复盘迭代',
      'positioning.principles.3.desc': '每完成一个阶段都进行系统性复盘，沉淀认知并指导下一轮行动。',
      'capabilities.title': '能力结构',
      'capabilities.desc': '四项核心能力相互支撑，形成端到端的项目价值闭环。',
      'capabilities.cards.a.title': '业务理解与分析',
      'capabilities.cards.b.title': '解决方案设计',
      'capabilities.cards.c.title': '项目管理与交付',
      'capabilities.cards.d.title': 'AI应用与产品实践',
      'capabilities.cards.a.items.0': '业务调研与需求拆解',
      'capabilities.cards.a.items.1': '流程梳理与问题诊断',
      'capabilities.cards.a.items.2': '指标设计与价值评估',
      'capabilities.cards.b.items.0': '总体方案与应用架构',
      'capabilities.cards.b.items.1': '技术选型与系统边界划分',
      'capabilities.cards.b.items.2': '实施路径规划与风险识别',
      'capabilities.cards.c.items.0': '计划管理与跨团队协同',
      'capabilities.cards.c.items.1': '供应商管理与质量控制',
      'capabilities.cards.c.items.2': '上线部署与验收交付',
      'capabilities.cards.d.items.0': 'LLM、RAG、Agent工作流设计',
      'capabilities.cards.d.items.1': '人机协同机制与轻量工具开发',
      'capabilities.cards.d.items.2': '原型验证与快速迭代',
      'works.title': '代表作品与项目实践',
      'works.desc': '每个项目都是解决真实业务问题的尝试，以下展示具有代表性的六个案例。',
      'works.meta.role': '个人角色',
      'works.meta.techstack': '技术栈',
      'works.meta.scale': '规模',
      'works.meta.testing': '测试',
      'works.meta.time': '时间',
      'works.meta.keyskills': '关键能力',
      'works.meta.status': '当前状态',
      'works.meta.done': '已交付',
      'works.meta.method': '方法论',
      'works.meta.architecture': '技术架构',
      'works.meta.mechanism': '关键机制',
      'works.link': '了解项目 →',
      'works.linkCases': '查看案例集 →',
      'works.projects.xunji.badge': '独立作品 / MVP',
      'works.projects.xunji.title': '寻迹助手',
      'works.projects.xunji.desc': '物业现场管理微信小程序，围绕巡检、留痕、报告生成构建完整工具链。支持水印拍照、任务记录、标签归档、Word/Excel报告导出等功能。',
      'works.projects.xunji.meta.role': '独立设计与全栈开发',
      'works.projects.xunji.meta.status': '内部测试 / MVP阶段',
      'works.projects.police.badge': '政务项目',
      'works.projects.police.title': '省级警务综合平台',
      'works.projects.police.desc': '参与省级政务综合平台建设，负责客户侧项目管理和多方协调。',
      'works.projects.police.meta.role': '项目经理 · 需求协调 · 交付验收',
      'works.projects.police.meta.skills': '客户需求沟通 · 供应商协同 · 问题跟踪',
      'works.projects.hospital.badge': '医疗信息化',
      'works.projects.hospital.title': '华西医院智慧门诊叫号项目',
      'works.projects.hospital.desc': '参与预约、分诊、叫号业务流程设计与HIS系统集成协同，保障医疗场景下系统稳定运行。',
      'works.projects.hospital.meta.role': '需求分析 · 集成协调 · 交付推进',
      'works.projects.hospital.meta.skills': '医疗流程梳理 · 多系统对接 · 上线保障',
      'works.projects.grid.badge': '能源信息化',
      'works.projects.grid.title': '国家电网系统集成项目',
      'works.projects.grid.desc': '参与能源领域多系统集成与实施，在高压环境下保障交付质量与进度。',
      'works.projects.grid.meta.role': '系统集成 · 实施管理 · 现场问题解决',
      'works.projects.grid.meta.skills': '多系统协同 · 实施规范制定 · 交付管理',
      'works.projects.gps.badge': '流程改进 · 研究探索',
      'works.projects.gps.title': 'GPS-IE 物业费收缴流程改进',
      'works.projects.gps.desc': '以物业费收缴为切入点，运用GPS-IE与Rummler-Brache方法进行流程梳理、问题诊断与指标体系设计。',
      'works.projects.gps.meta.role': '流程诊断 · 方案设计 · 指标构建',
      'works.projects.gps.meta.status': '诊断与方案探索阶段',
      'works.projects.ai-cs.badge': 'AI应用方案 · POC阶段',
      'works.projects.ai-cs.title': '物业AI客服应用方案',
      'works.projects.ai-cs.desc': '基于LLM+RAG+Agent架构设计物业客服知识查询与服务响应方案，内置知识引用、置信度判断、人工复核与异常处理机制。',
      'works.projects.ai-cs.meta.role': '方案设计 · 技术研究 · POC验证',
      'works.projects.ai-cs.meta.mechanism': '知识溯源引用 · 置信度分层 · 人工兜底',
      'works.projects.ai-cs.meta.status': '方案设计与技术研究阶段，POC待验证',
      'methodology.title': '我的工作方法',
      'methodology.steps.0.title': '理解业务',
      'methodology.steps.0.desc': '明确业务目标、用户角色、关键场景与约束条件，建立对项目本质的共同认知。',
      'methodology.steps.1.title': '识别问题',
      'methodology.steps.1.desc': '梳理流程、系统、组织协作与数据中的关键障碍，定位真正的瓶颈而非表象症状。',
      'methodology.steps.2.title': '设计方案',
      'methodology.steps.2.desc': '形成涵盖业务流程、应用架构、实施计划和评价指标的完整方案，确保可执行。',
      'methodology.steps.3.title': '验证迭代',
      'methodology.steps.3.desc': '通过原型、试点、反馈和数据复盘持续改进，用真实效果检验方案有效性。',
      'methodology.diagram.nodes.0': '理解业务',
      'methodology.diagram.nodes.1': '识别问题',
      'methodology.diagram.nodes.2': '设计方案',
      'methodology.diagram.nodes.3': '验证迭代',
      'methodology.diagram.loop': '↩ 回到上一步',
      'insights.title': '我持续关注的问题',
      'insights.cards.0.title': '需求不等于市场',
      'insights.cards.0.body': '存在用户痛点，不代表客户一定愿意付费。需要验证支付意愿、决策链条、交付成本与可持续收益，才能判断一个机会是否真正成立。',
      'insights.cards.1.title': '流程改进不只是考核',
      'insights.cards.1.body': '绩效问题可能来自目标模糊、流程断裂、资源不足、工具欠缺或管理机制缺陷。应先识别系统性约束，再谈个人责任。',
      'insights.cards.2.title': 'AI落地要有业务闭环',
      'insights.cards.2.body': '模型能力只是起点。知识质量、工作流设计、人工兜底机制、数据安全要求和价值衡量指标，共同决定AI应用能否真正跑起来。',
      'insights.cards.3.title': '从工具走向产品',
      'insights.cards.3.body': '开发完成不等于产品成立。真实使用、持续反馈、明确的付费方和可复制的交付模式，才是商业验证的关键标准。',
      'insights.readmore': '阅读全文 →',
      'about.title': '从项目交付走向业务与技术的连接者',
      'about.p1': '我的职业起点是软件实施与项目管理。多年来参与了政务、医疗、能源等多个行业的信息化建设项目，亲历了从需求沟通到系统上线的全流程，积累了复杂的跨团队协作和交付管理经验。',
      'about.p2': '随着技术发展，我开始将重心转向企业数字化与AI应用解决方案——如何用大语言模型、RAG检索增强、Agent工作流等新兴技术解决真实的业务问题，如何让技术方案真正产生可衡量的商业价值。',
      'about.p3': '目前重点关注：<strong>企业数字化咨询、AI应用方案设计、AI产品化实践、业务流程与绩效改进</strong>。',
      'about.sidebar.cert.title': '专业资质',
      'about.sidebar.cert.items.0': 'PMP 项目管理专业人士认证',
      'about.sidebar.cert.items.1': '国际绩效改进师（IPP）',
      'about.sidebar.cert.items.2': '硕士 / MBA',
      'about.sidebar.cases.title': '案例与证书资料',
      'about.sidebar.cases.delivery': '项目交付与产品实践案例集（PDF）',
      'about.sidebar.cases.diagnosis': '业务诊断与解决方案设计案例集（PDF）',
      'about.sidebar.cases.pmp': 'PMP 证书',
      'about.sidebar.cases.ipp': 'IPP 证书',
      'about.sidebar.cases.degree': '硕士毕业证书',
      'about.sidebar.industry.title': '行业覆盖',
      'about.sidebar.industry.items.0': '政务服务 · 公共安全',
      'about.sidebar.industry.items.1': '医疗健康 · 智慧门诊',
      'about.sidebar.industry.items.2': '能源电力 · 系统集成',
      'about.sidebar.industry.items.3': '物业管理 · 数字化转型',
      'about.sidebar.focus.title': '当前关注',
      'about.sidebar.focus.items.0': '企业数字化咨询与方案落地',
      'about.sidebar.focus.items.1': 'AI应用方案设计与研究',
      'about.sidebar.focus.items.2': '轻量级AI产品开发',
      'about.sidebar.focus.items.3': '业务流程绩效改进方法论',
      'contact.title': '让我们从一个真实问题开始',
      'contact.desc': '如需了解完整项目案例、产品演示或方案材料，欢迎通过以下方式联系。',
      'contact.email.label': '邮箱',
      'contact.wechat.label': '微信公众号',
      'footer.tagline': '让技术真正进入业务，让方案走向结果。',
    },
    en: {
      'nav.positioning': 'Positioning',
      'nav.capabilities': 'Capabilities',
      'nav.works': 'Selected Works',
      'nav.methodology': 'Methodology',
      'nav.insights': 'Insights',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'hero.title': 'Let Technology Serve<br>Business, Let Solutions Deliver Results',
      'hero.subtitle': 'Focusing on enterprise digital transformation and AI application solutions — bridging business understanding, process design, system integration, and AI tooling through complex IT project delivery.',
      'hero.ctaWorks': 'View Selected Works',
      'hero.ctaCapabilities': 'Explore Capabilities',
      'hero.panelTitle': 'Core Focus Areas',
      'hero.panel.delivery': 'Project Delivery',
      'hero.panel.ai': 'AI Solutions',
      'hero.panel.process': 'Process Improvement',
      'hero.panel.product': 'Product Practice',
      'positioning.title': 'What Problems Do I Solve',
      'positioning.core': 'My professional focus is <strong>enterprise digitalization and AI application solutions</strong>.',
      'positioning.p1': 'Through years of frontline experience spanning software implementation, project management, requirements coordination, and system integration across government, healthcare, and energy sectors, I have developed a deep understanding of the gap between business logic and technical realization. I am now extending this foundation into enterprise digitalization, AI solutions, business process improvement, and lightweight product development.',
      'positioning.p2': 'I believe great technical solutions come from deep business understanding, not from stacking technologies.',
      'positioning.principles.0.title': 'Business Before Technology',
      'positioning.principles.0.desc': 'Any technical solution must be grounded in clear business objectives. Technology is the means, not the end.',
      'positioning.principles.1.title': 'Solutions Bridge to Delivery',
      'positioning.principles.1.desc': 'Designs must be executable — covering the full chain from concept to implementation without blind spots.',
      'positioning.principles.2.title': 'Validation Over Packaging',
      'positioning.principles.2.desc': 'Let results speak. A working prototype trumps an elegant presentation every time.',
      'positioning.principles.3.title': 'Continuous Reflection & Iteration',
      'positioning.principles.3.desc': 'After each phase, conduct systematic reviews to solidify learning and inform the next cycle.',
      'capabilities.title': 'Capability Structure',
      'capabilities.desc': 'Four core competencies interlock to form an end-to-end value delivery loop.',
      'capabilities.cards.a.title': 'Business Understanding & Analysis',
      'capabilities.cards.b.title': 'Solution Design',
      'capabilities.cards.c.title': 'Project Management & Delivery',
      'capabilities.cards.d.title': 'AI Application & Product Practice',
      'capabilities.cards.a.items.0': 'Business research & requirement breakdown',
      'capabilities.cards.a.items.1': 'Process mapping & problem diagnosis',
      'capabilities.cards.a.items.2': 'Metric design & value assessment',
      'capabilities.cards.b.items.0': 'Overall solution & application architecture',
      'capabilities.cards.b.items.1': 'Technology selection & system boundary definition',
      'capabilities.cards.b.items.2': 'Implementation roadmap & risk identification',
      'capabilities.cards.c.items.0': 'Planning & cross-team coordination',
      'capabilities.cards.c.items.1': 'Vendor management & quality control',
      'capabilities.cards.c.items.2': 'Deployment & acceptance delivery',
      'capabilities.cards.d.items.0': 'LLM, RAG, Agent workflow design',
      'capabilities.cards.d.items.1': 'Human-AI collaboration & lightweight tool development',
      'capabilities.cards.d.items.2': 'Prototype validation & rapid iteration',
      'works.title': 'Selected Works & Project Experience',
      'works.desc': 'Each project represents an attempt to solve a real business problem. Here are six representative cases.',
      'works.meta.role': 'My Role',
      'works.meta.techstack': 'Tech Stack',
      'works.meta.scale': 'Scale',
      'works.meta.testing': 'Testing',
      'works.meta.time': 'Period',
      'works.meta.keyskills': 'Key Skills',
      'works.meta.status': 'Status',
      'works.meta.done': 'Delivered',
      'works.meta.method': 'Methodology',
      'works.meta.architecture': 'Architecture',
      'works.meta.mechanism': 'Mechanism',
      'works.link': 'Learn More →',
      'works.linkCases': 'View Case Collection →',
      'works.projects.xunji.badge': 'Independent / MVP',
      'works.projects.xunji.title': 'Xunyi Assistant',
      'works.projects.xunji.desc': 'A WeChat mini-program for property site management, providing a complete toolchain around inspections, traceability, and report generation. Supports watermarked photos, task logging, tag archiving, and Word/Excel report export.',
      'works.projects.xunji.meta.role': 'Independent design & full-stack development',
      'works.projects.xunji.meta.status': 'Internal testing / MVP stage',
      'works.projects.police.badge': 'Government',
      'works.projects.police.title': 'Provincial Police Integrated Platform',
      'works.projects.police.desc': 'Contributed to a provincial government integrated platform, leading client-side project management and multi-party coordination.',
      'works.projects.police.meta.role': 'Project Manager · Requirements Coordination · Delivery Acceptance',
      'works.projects.police.meta.skills': 'Client communication · Vendor collaboration · Issue tracking',
      'works.projects.hospital.badge': 'Healthcare IT',
      'works.projects.hospital.title': 'Huaxi Hospital Smart Clinic Queue System',
      'works.projects.hospital.desc': 'Participated in appointment, triage, and queue management process design and HIS system integration coordination.',
      'works.projects.hospital.meta.role': 'Requirements Analysis · Integration Coordination · Delivery',
      'works.projects.hospital.meta.skills': 'Medical workflow analysis · Multi-system integration · Launch assurance',
      'works.projects.grid.badge': 'Energy Sector',
      'works.projects.grid.title': 'State Grid System Integration Project',
      'works.projects.grid.desc': 'Participated in multi-system integration and implementation in the energy sector, ensuring delivery quality under high-pressure conditions.',
      'works.projects.grid.meta.role': 'System Integration · Implementation Management · Field Problem Resolution',
      'works.projects.grid.meta.skills': 'Multi-system coordination · Implementation standards · Delivery management',
      'works.projects.gps.badge': 'Process Improvement · Research',
      'works.projects.gps.title': 'GPS-IE Property Fee Collection Process Improvement',
      'works.projects.gps.desc': 'Using GPS-IE and Rummler-Brache methodology to analyze the property fee collection process, identify problems, and design metrics.',
      'works.projects.gps.meta.role': 'Process Diagnosis · Solution Design · Metric Development',
      'works.projects.gps.meta.status': 'Diagnosis & exploration phase',
      'works.projects.ai-cs.badge': 'AI Solution · POC Stage',
      'works.projects.ai-cs.title': 'Property AI Customer Service Solution',
      'works.projects.ai-cs.desc': 'Designed a knowledge query and service response solution for property customer service based on LLM + RAG + Agent, featuring knowledge citation, confidence scoring, human review, and exception handling mechanisms.',
      'works.projects.ai-cs.meta.role': 'Solution Design · Technical Research · POC Validation',
      'works.projects.ai-cs.meta.mechanism': 'Knowledge provenance · Confidence stratification · Human fallback',
      'works.projects.ai-cs.meta.status': 'Solution design & tech research, POC pending',
      'methodology.title': 'How I Work',
      'methodology.steps.0.title': 'Understand the Business',
      'methodology.steps.0.desc': 'Clarify business objectives, user roles, key scenarios, and constraints to build shared understanding of the project essence.',
      'methodology.steps.1.title': 'Identify the Problem',
      'methodology.steps.1.desc': 'Map processes, systems, organizational collaboration, and data to pinpoint root obstacles — not just surface symptoms.',
      'methodology.steps.2.title': 'Design the Solution',
      'methodology.steps.2.desc': 'Form a comprehensive plan covering business processes, application architecture, implementation schedule, and evaluation metrics.',
      'methodology.steps.3.title': 'Validate & Iterate',
      'methodology.steps.3.desc': 'Continuously improve through prototypes, pilots, feedback, and data-driven retrospectives.',
      'methodology.diagram.nodes.0': 'Understand Business',
      'methodology.diagram.nodes.1': 'Identify Problems',
      'methodology.diagram.nodes.2': 'Design Solutions',
      'methodology.diagram.nodes.3': 'Validate & Iterate',
      'methodology.diagram.loop': '↩ Loop back',
      'insights.title': 'Questions I Follow Closely',
      'insights.cards.0.title': 'Needs ≠ Market',
      'insights.cards.0.body': 'User pain points alone do not guarantee willingness to pay. Payment intent, decision chains, delivery cost, and sustainable returns must all be validated.',
      'insights.cards.1.title': 'Process Improvement Is Not Just About Assessment',
      'insights.cards.1.body': 'Performance issues may stem from unclear goals, broken processes, insufficient resources, poor tools, or misaligned incentives. Identify systemic constraints before assigning personal responsibility.',
      'insights.cards.2.title': 'AI Needs a Business Closed Loop',
      'insights.cards.2.body': 'Model capability is only the starting point. Knowledge quality, workflow design, human fallback, data security, and value metrics together determine whether an AI application actually works.',
      'insights.cards.3.title': 'From Tool to Product',
      'insights.cards.3.body': 'Completion of development does not equal product viability. Real usage, continuous feedback, a clear payer, and replicable delivery are the true benchmarks.',
      'insights.readmore': 'Read Full Article →',
      'about.title': 'From Project Delivery to Business–Technology Connector',
      'about.p1': 'My career began in software implementation and project management. Over the years I have participated in informatization projects across government, healthcare, and energy sectors, gaining hands-on experience in everything from requirements gathering to system launch.',
      'about.p2': 'As technology has evolved, my focus has shifted toward enterprise digitalization and AI application solutions — how to use emerging technologies like LLMs, RAG, and Agent workflows to solve real business problems, and how to make technical solutions deliver measurable commercial value.',
      'about.p3': 'Current focus areas: <strong>enterprise digitalization consulting, AI solution design, AI productization, and business process performance improvement</strong>.',
      'about.sidebar.cert.title': 'Credentials',
      'about.sidebar.cert.items.0': 'PMP – Project Management Professional',
      'about.sidebar.cert.items.1': 'International Performance Improvement Practitioner (IPP)',
      'about.sidebar.cert.items.2': "Master's / MBA",
      'about.sidebar.cases.title': 'Cases & Certificates',
      'about.sidebar.cases.delivery': 'Project Delivery & Product Practice Case Collection (PDF)',
      'about.sidebar.cases.diagnosis': 'Business Diagnosis & Solution Design Case Collection (PDF)',
      'about.sidebar.cases.pmp': 'PMP Certificate',
      'about.sidebar.cases.ipp': 'IPP Certificate',
      'about.sidebar.cases.degree': "Master's Degree Certificate",
      'about.sidebar.industry.title': 'Industry Coverage',
      'about.sidebar.industry.items.0': 'Government services · Public safety',
      'about.sidebar.industry.items.1': 'Healthcare · Smart clinic operations',
      'about.sidebar.industry.items.2': 'Energy & power · System integration',
      'about.sidebar.industry.items.3': 'Property management · Digital transformation',
      'about.sidebar.focus.title': 'Current Focus',
      'about.sidebar.focus.items.0': 'Enterprise digitalization consulting & solution delivery',
      'about.sidebar.focus.items.1': 'AI application solution design & research',
      'about.sidebar.focus.items.2': 'Lightweight AI product development',
      'about.sidebar.focus.items.3': 'Business process performance improvement methodology',
      'contact.title': "Let's Start with a Real Problem",
      'contact.desc': 'For detailed case studies, product demos, or proposal materials, please reach out through any of the channels below.',
      'contact.email.label': 'Email',
      'contact.wechat.label': 'WeChat Official',
      'footer.tagline': 'Let technology truly serve business; let solutions truly deliver results.',
    }
  };

  var currentLang = 'zh';

  /**
   * Apply the chosen language to every [data-i18n-key] element,
   * update document lang attribute, meta description, and nav ARIA label.
   * Persist preference via localStorage.
   */
  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

    var dict = I18N[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n-key]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-key');
      var translation = dict[key];
      if (translation !== undefined) {
        // HTML-rich translations (containing <br>, <strong>) use innerHTML
        el.innerHTML = translation.indexOf('<') !== -1
          ? translation
          : translation;
        // Actually just always assign — textContent handles plain text safely
        if (translation.indexOf('<') === -1) {
          el.textContent = translation;
        } else {
          el.innerHTML = translation;
        }
      }
    });

    var descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', lang === 'zh'
        ? 'Mason — 企业数字化与AI应用解决方案实践者。聚焦复杂IT项目交付、AI工具落地、业务流程改进，让技术真正进入业务，让方案走向结果。'
        : 'Mason — Enterprise digitalization & AI application solutions practitioner. Focused on complex IT project delivery, AI tooling, and business process improvement.');
    }

    var nav = document.getElementById('nav');
    if (nav) {
      nav.setAttribute('aria-label', lang === 'zh' ? '主导航' : 'Main navigation');
    }

    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.setAttribute('aria-label',
        lang === 'zh' ? '切换为英文 / Switch to English' : '切换到中文 / Switch to Chinese'
      );
    }

    try { localStorage.setItem('mason-lang', lang); } catch (e) {}
  }

  /* ============================================================
     Language Toggle Button
     ============================================================ */
  var langToggle = document.getElementById('langToggle');
  var langCurrent = document.getElementById('langCurrent');
  var langOther = document.getElementById('langOther');

  if (langToggle && langCurrent && langOther) {
    // Determine initial language: saved preference > browser lang detection > default zh
    try {
      var saved = localStorage.getItem('mason-lang');
      if (saved === 'en' || saved === 'zh') {
        currentLang = saved;
      } else {
        var browserLang = navigator.language || navigator.userLanguage || '';
        if (browserLang.toLowerCase().indexOf('en') === 0) {
          currentLang = 'en';
        }
      }
    } catch (e) {}

    langCurrent.textContent = currentLang.toUpperCase();
    langOther.textContent = currentLang === 'zh' ? 'EN' : '中';

    langToggle.addEventListener('click', function () {
      var next = currentLang === 'zh' ? 'en' : 'zh';
      langCurrent.textContent = next.toUpperCase();
      langOther.textContent = next === 'zh' ? 'EN' : '中';
      setLanguage(next);
    });
  }

  setLanguage(currentLang);

  /* ============================================================
     Mobile Navigation Toggle
     ============================================================ */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  /* ============================================================
     Scroll Spy — highlight active nav link
     ============================================================ */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  function setActiveLink() {
    var scrollY = window.scrollY + 120;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('is-active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('is-active');
          }
        });
      }
    });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        setActiveLink();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  var styleEl = document.createElement('style');
  styleEl.textContent = '.nav-link.is-active{color:#6DE0D0!important;background:rgba(109,224,208,.12)!important}';
  document.head.appendChild(styleEl);

  /* ============================================================
     Reveal on Scroll (Intersection Observer)
     Respects prefers-reduced-motion
     ============================================================ */
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var revealElements = document.querySelectorAll('.reveal');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach(function (el) { revealObserver.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ============================================================
     Smooth scroll offset compensation for fixed nav
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  /* ============================================================
     Update contact links from config
     ============================================================ */
  var emailLink = document.querySelector('a[href*="your-email"]');
  if (emailLink) { emailLink.setAttribute('href', 'mailto:' + CONTACT.email); }

  var githubLink = document.querySelector('a[href*="your-username"]');
  if (githubLink) { githubLink.setAttribute('href', CONTACT.github); }

  console.log('[Mason Portfolio] Site loaded successfully.');
})();
