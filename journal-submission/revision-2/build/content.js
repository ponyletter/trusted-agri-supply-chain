// Revised manuscript content (revision 2), structured for build-manuscript.js.
// Block types: h1, h2, p (body paragraph), fig, table.
//
// Citations are written as keys, e.g. [@hu2024] or [@si2024,@ni2024]. At the end of this file
// they are numbered in order of first appearance in the body, the reference list is reordered to
// match, and the markers become [n] / [n-m] / [n,m], which the build scripts render as superscripts.
// An unknown key or an uncited reference stops the build.
//
// The three stages used throughout: 源头采集 / 跨主体协同 / 证据留存.

const REFS = {
  wang2022: '王新庄. 食品安全问题探讨及法律规制研究：评《食品安全法原理》[J]. 食品安全质量检测学报，2022，13（17）：5769.',
  zhao2024: '赵阳，孟慧敏. 我国重要产品追溯体系建设实践和对策建议[J]. 轻工标准与质量，2024（5）：131-134.',
  sun2025: '孙传恒，朱文颖，邢斌，等. 中国农产品质量安全可追溯体系发展历程与展望[J]. 农业工程学报，2025，41（12）：1-14.',
  hu2024: '胡祥培，都牧，孔祥维，等. 基于区块链的农产品供应链溯源研究综述[J]. 管理科学学报，2024，27（5）：1-12.',
  zhang2022: '张新，彭祥贞，李悦，等. 基于可信区块链和可信标识的粮油食品全供应链信息追溯模型[J]. 农业大数据学报，2022，4（1）：35-48.',
  xu2025: 'XU W，GUO H，ZHANG X，et al. Research on a blockchain-based quality and safety traceability system for Hymenopellis raphanipes[J]. Sustainability，2025，17（16）：7413.',
  malavathula2025: 'MALAVATHULA N，SHAIK S，NAYANAGAR S C R，et al. Decentralized traceability and direct marketing of agricultural supply chain[C]//AIP Conference Proceedings. Melville：AIP Publishing，2025，3281（1）：030037.',
  li2024: '李佳欣，谭凯畅，施海东，等. 区块链架构下农产品溯源政府可信化监督管理优化模型[J]. 食品安全导刊，2024（9）：23-26，32.',
  han2025: '韩佳伟，杨信廷. 农产品智慧供应链：内涵、关键技术与未来方向[J]. 智慧农业（中英文），2025，7（3）：1-16.',
  si2024: '司冰茹，肖江，刘存扬，等. 区块链网络综述[J]. 软件学报，2024，35（2）：773-799.',
  ni2024: '倪雪莉，马卓，王群. 区块链P2P网络及安全研究[J]. 计算机工程与应用，2024，60（5）：17-29.',
  jin2022: 'JIN H，XIAO J. Towards trustworthy blockchain systems in the era of “Internet of value”：development，challenges，and future trends[J]. Science China Information Sciences，2022，65（5）：153101.',
  tang2022: '唐豪，易文龙，赵应丁，等. 基于区块链的农产品可信检测数据存储方法[J]. 科学技术与工程，2022，22（24）：10631-10637.',
  zhou2023: '周颖玉，王海英，柯平，等. 基于区块链的开放政府数据“链上链下-双存储”共享模型研究[J]. 情报杂志，2023，42（9）：188-195.',
  cao2021: '曹琪，阮树骅，陈兴蜀，等. Hyperledger Fabric平台的国密算法嵌入研究[J]. 网络与信息安全学报，2021，7（1）：65-75.',
  wang2023: '王晶宇，马兆丰，徐单恒，等. 支持国密算法的区块链交易数据隐私保护方案[J]. 信息网络安全，2023，23（3）：84-95.',
};

const C = {
  title: '可信农产品供应链的区块链构建路径研究',
  author: '柏小康',
  affiliation: '（塔里木大学信息工程学院，新疆阿拉尔 843300）',

  abstract:
    '农产品批次记录需要从源头采集、跨主体使用到证据调取全程保持可核验。' +
    '本文按源头采集、跨主体协同和证据留存3个环节，梳理现有溯源技术及其不足，分析区块链的支撑作用，并提出可信农产品供应链的构建路径。' +
    '现有技术中，人工填报和物联网感知存在漏录、设备故障和标签错绑等问题，各主体业务系统的批次编码、字段和访问权限不一致，文件服务器缺少稳定的证据索引和校验依据。' +
    '区块链的交易校验和可核验的历史记录有助于检查记录提交规则及其后续变动，分布式账本使授权主体能够核对同一批次的关键事件，账本登记的证据索引和文件摘要可为核对原始文件提供依据；' +
    '但现场数据质量、共享范围和原始文件留存仍需配套措施。' +
    '据此提出3项构建措施：一是源头数据采集与核验，登记设备、关联批次、校验关键字段并复核异常；' +
    '二是联盟链多主体协同，基于Hyperledger Fabric统一批次标识，明确成员准入及提交、查询权限；' +
    '三是链上链下融合存储，链上登记关键事件、内容标识和文件摘要，原始文件存于星际文件系统（IPFS）并开展备份和可用性检查。' +
    '该路径可为农产品质量安全追溯体系建设提供参考。',
  keywords: '区块链；农产品供应链；农产品溯源；物联网；联盟链；链上链下存储',
  clc: 'F326.6',
  docCode: 'A',

  enTitle: 'Research on blockchain construction pathways for a trusted agricultural product supply chain',
  enAuthor: 'BAI Xiaokang',
  enAffiliation: '(School of Information Engineering, Tarim University, Alar 843300, China)',
  enAbstract:
    'Agricultural product batch records need to remain verifiable from source capture through cross-organization use to evidence retrieval. ' +
    'Existing traceability technologies and their shortcomings were reviewed in three stages: source capture, cross-organization collaboration, and evidence retention. ' +
    'The supporting role of blockchain in each stage was analyzed, and construction pathways for a trusted agricultural product supply chain were proposed. ' +
    'In existing systems, manual entry and Internet of Things (IoT) sensing are subject to omissions, device failures, and mismatched batch labels; the business systems of different organizations use inconsistent batch codes, fields, and access rights; and file servers lack stable evidence indexes and verification references. ' +
    'Transaction validation and a verifiable record history help check submission rules and later changes to records. ' +
    'Distributed ledgers allow authorized organizations to verify key events of the same batch, and evidence indexes and file digests registered on the ledger provide a basis for checking original files. ' +
    'However, on-site data quality, sharing scope, and retention of original files still require supporting measures. ' +
    'Accordingly, three measures were proposed. ' +
    'Source data capture and verification registers devices, links records to batches, validates key fields, and reviews exceptions. ' +
    'Multi-party collaboration on a Hyperledger Fabric consortium blockchain unifies batch identifiers and defines membership as well as submission and query rights. ' +
    'Integrated on-chain and off-chain storage records key events, content identifiers, and file digests on-chain, while original files are stored in the InterPlanetary File System (IPFS) with backups and availability checks. ' +
    'These pathways provide a reference for building quality and safety traceability systems for agricultural products.',
  enKeywords:
    'blockchain; agricultural product supply chain; agricultural product traceability; Internet of Things; consortium blockchain; on-chain and off-chain storage',

  authorNote: '作者简介 柏小康（1999—），男，湖南永州人，硕士，从事农业信息化研究。',
  receivedNote: '收稿日期 2025-11-05',

  body: [
    // ---------------- Introduction (no heading, per journal rules) ----------------
    { type: 'p', text:
      '近年来，消费者对农产品质量安全的要求日益提高，建立一套覆盖全产业链、信息透明、责任明确的农产品质量追溯体系已成为农业现代化的迫切需求[@wang2022,@zhao2024]。' +
      '农产品质量安全可追溯体系建设经历了从制度框架构建到平台化推广，再到当前数字化、智能化转型等多个阶段，技术与模式不断演进[@sun2025]。' +
      '然而，农产品供应链链条长、环节多、参与主体分散，常规追溯系统多由各环节企业或平台分别建设和维护，源头记录依赖人工填报，跨主体数据难以互认，' +
      '一旦发生质量安全问题，往往难以快速定位问题源头和责任主体。' },
    { type: 'p', text:
      '区块链技术作为一种分布式信息技术，为追溯体系建设提供了新的思路。胡祥培等[@hu2024]对基于区块链的农产品供应链溯源研究进行了系统综述。' +
      '在具体应用方面，张新等[@zhang2022]融合可信区块链与可信标识技术，构建了粮油食品全供应链信息追溯模型，以解决传统追溯系统数据安全性低和共享性差的问题；' +
      '徐伟等[@xu2025]在食用菌溯源研究中设计了主侧链协同的多链追溯架构，通过“链上链下”混合管理策略缓解了单一区块链的存储开销与响应效率瓶颈；' +
      'Malavathula等[@malavathula2025]开发了集成溯源与直销功能的去中心化平台，以减少中间环节、增加农户收入；' +
      '李佳欣等[@li2024]将政府可信化监管融入溯源模型，结合区块链与实用拜占庭容错（Practical Byzantine Fault Tolerance，PBFT）机制加强市场监督与消费者权益保护。' +
      '这些研究验证了区块链在农产品溯源中的应用潜力，但多偏向具体系统实现或案例分析，较少按溯源环节梳理现有技术的不足、区块链可改进的问题以及仍需配套的措施。' },
    { type: 'p', text:
      '农产品溯源要求每一批次的记录都能被核验。本文围绕农产品批次记录如何从源头采集、跨主体使用到证据调取全程保持可核验这一问题，' +
      '按源头采集、跨主体协同和证据留存3个环节，梳理现有溯源技术及其不足，分析区块链在记录校验、跨主体共享和证据登记方面的支撑作用，' +
      '据此提出可信农产品供应链的构建路径，以期为农产品质量安全追溯体系建设提供参考。' },

    // ---------------- Section 1: existing technology and its shortcomings ----------------
    { type: 'h1', text: '1 农产品溯源的现有技术及其不足' },
    { type: 'p', text:
      '农产品批次记录从产生到被查询，依次经过源头采集、跨主体协同和证据留存3个环节。下面按此顺序说明各环节常用的技术及其不足。' },
    { type: 'h2', text: '1.1 源头采集' },
    { type: 'p', text:
      '种植、施肥、用药、仓储和运输等环节的溯源信息主要通过人工填报和物联网感知2种方式采集。' +
      '人工填报依赖操作人员现场记录或事后补录，容易出现漏录、误填以及记录与实物批次错配。' +
      '物联网通过传感器、射频识别（Radio frequency identification，RFID）标签、全球定位系统和摄像头等装置，' +
      '自动采集种植环境、仓储条件和冷链运输过程中的温度、湿度、位置等数据，可减少人工转录[@han2025]。' +
      '然而，传感器故障、标签脱落或绑定错误仍可能造成读数异常以及记录与实物批次错配。' +
      '若缺少设备身份核查、批次关联校验和异常复核，错误记录一旦进入系统，便会被后续环节沿用，作为“可信记录”沿供应链传递，影响追溯结果。' },
    { type: 'h2', text: '1.2 跨主体协同' },
    { type: 'p', text:
      '生产、仓储、加工、物流和销售主体通常通过各自的业务系统管理本环节记录。' +
      '各系统的批次编码、字段定义和访问权限不尽相同，同一批次在不同环节的记录难以对应和核对。' +
      '中心化追溯平台可汇集各方数据，但数据由平台运营方集中保管，其他参与方和监管部门难以独立核验记录是否被修改；' +
      '跨主体共享仍依赖人工对账和点对点接口，协调成本较高。一旦发生质量安全问题，难以快速确认问题批次经过的环节及相应的责任主体。' },
    { type: 'h2', text: '1.3 证据留存' },
    { type: 'p', text:
      '产地环境照片、质量检测报告和冷链监控视频等证据文件体量大、增长快，常规做法是存放在企业或平台的文件服务器中。' +
      '文件服务器按存储位置访问文件，便于保存和调取。' +
      '然而，缺少稳定的文件索引、校验依据和留存管理时，文件一旦被替换、删除或迁移，后续环节和监管部门难以确认取回的文件是否为当初提交的原件，证据也就难以支撑追溯结论。' },

    // ---------------- Section 2: what blockchain contributes, stage by stage ----------------
    { type: 'h1', text: '2 区块链对农产品溯源的支撑作用' },
    { type: 'p', text:
      '区块链技术结合了公钥密码学、点对点（Peer-to-peer，P2P）网络、分布式账本、共识机制和智能合约等技术。' +
      '账本由参与节点按协议共同维护，节点之间通过P2P网络直接通信，网络结构和传输协议影响系统的可扩展性与交易确认速度[@si2024,@ni2024]。' +
      '区块通过哈希值前后关联，交易经共识和验证后写入账本；智能合约是部署在链上的程序，可按参与方约定的规则处理交易。' +
      '按参与方式，区块链可分为公有链、联盟链和私有链。公有链通常允许开放参与，公开可见的数据难以满足商业信息的分级共享要求；' +
      '联盟链只允许经过许可的组织加入，在权限控制和隐私保护方面更适合由企业和监管部门共同参与的供应链场景，代表性平台有Hyperledger Fabric、FISCO BCOS和ChainMaker等。' +
      '下面按第1节的顺序，说明区块链在各环节的支撑作用及其适用条件。' },
    { type: 'h2', text: '2.1 源头采集' },
    { type: 'p', text:
      '区块链节点在写入交易前，会验证提交者的签名并执行智能合约规定的校验规则。' +
      '将溯源规则写入智能合约后，可在记录提交时检查提交者权限、批次标识、必填字段以及前序环节记录是否齐全，不符合规则的记录不能写入账本。' +
      '记录写入后，区块的哈希关联和多节点保存使单方改动的历史记录与其他节点保存的记录不一致，改动能够被发现，从而为事后追溯提供可核验的历史记录。' +
      '但交易校验只能检查记录是否符合提交规则，不能判断记录是否与现场实际一致；错误数据一旦通过校验，区块链会将其完整保存下来。' +
      '因此，源头数据的质量仍取决于上链前的采集与核验。' },
    { type: 'h2', text: '2.2 跨主体协同' },
    { type: 'p', text:
      '分布式账本由参与同一账本的节点共同维护，获得授权的参与方可通过应用提交或查询记录[@jin2022]。' +
      '针对各主体记录分散、同一批次难以跨环节核对的问题，分布式账本为获得授权的参与方提供了共同认可的数据来源。' +
      '参与方按统一批次标识提交或查询关键事件时，可直接核对上下游记录，减少逐环节对账的工作量，降低信息核对与协调的成本。' +
      '智能合约还可将入库、质检和结算等环节的约定规则程序化，在条件满足时自动执行，减少人工操作失误和履约纠纷。' +
      '但账本共享并不意味着数据向所有参与方公开。采购价格、客户信息等属于商业秘密，成员准入、共享范围、访问权限和记录责任应由参与方事先约定，并通过联盟链的许可机制执行。' },
    { type: 'h2', text: '2.3 证据留存' },
    { type: 'p', text:
      '证据文件不宜直接写入区块链。账本由各节点完整复制，大文件上链会造成账本膨胀，影响数据同步与查询效率。' +
      '较为可行的做法是在账本中登记证据文件的索引和摘要，原始文件存放在链下。文件摘要随交易写入账本后难以被单方改动，' +
      '后续取回文件时可重新计算摘要并与链上记录比对，据此判断文件是否被替换。' +
      '将关键数据摘要上链、原始文件存入分布式存储的“链上链下—双存储”模式，已在可信检测数据存储、政府数据共享等领域得到应用[@tang2022,@zhou2023]。' +
      '但账本只能证明文件是否与登记时一致，原始文件的留存和可用性仍依赖链下存储的管理。' },
    { type: 'p', text:
      '上述分析表明，区块链可为记录校验、跨主体共享和证据登记提供支持。将这些能力用于农产品溯源，需要在源头采集、跨主体协同和证据留存3个环节分别落实。' },

    // ---------------- Section 3: construction pathway ----------------
    { type: 'h1', text: '3 可信农产品供应链的构建路径' },
    { type: 'p', text:
      '可信农产品供应链以批次标识串联各环节记录，围绕源头采集、跨主体协同和证据留存3个环节，' +
      '提出源头数据采集与核验、联盟链多主体协同和链上链下融合存储3项构建措施。' +
      '各环节的现有不足、区块链的支撑作用与构建措施的对应关系见表1，整体流程见图1。' },
    { type: 'table', key: 'tab1', caption: '表1 农产品溯源各环节的现有不足、区块链支撑作用与构建措施',
      enCaption: 'Table 1 Shortcomings of existing technology, supporting role of blockchain, and construction measures at each traceability stage',
      header: ['环节', '现有技术及不足', '区块链的支撑作用', '构建措施'],
      widths: [1150, 2800, 2800, 3000],
      bodyAlign: ['center', 'left', 'left', 'left'],
      rows: [
        ['源头采集',
          '人工填报、传感器和批次标签可采集数据；漏录、设备故障和标签错绑会影响原始记录',
          '交易校验和可核验的历史记录有助于检查提交规则及记录变动；现场数据质量取决于上链前的采集与核验',
          '3.1 源头数据采集与核验：登记设备，关联批次，校验关键字段，复核异常并记录处理结果'],
        ['跨主体协同',
          '各主体通过业务系统管理本环节记录；批次编码、字段和访问权限差异使跨环节记录难以对应和核对',
          '分布式账本使授权主体能够核对同一批次的关键事件；共享范围和记录责任由参与方约定',
          '3.2 联盟链多主体协同：统一批次标识，明确成员准入及提交、查询权限，按Fabric背书、排序、验证流程处理关键记录'],
        ['证据留存',
          '文件服务器便于保存图片、报告和视频；缺少稳定索引、校验依据和留存管理时，难以核对原始证据',
          '账本可登记证据索引和文件摘要，为后续核对提供依据；原始文件的留存和可用性依赖链下管理',
          '3.3 链上链下融合存储：链上登记批次、关键事件、内容标识和文件摘要，链下保存原件并开展备份和可用性检查'],
      ] },
    { type: 'p', text:
      '如图1所示，种植主体、物流中心、加工企业、终端零售商和终端消费者之间同时存在物流和信息流，冷链物流运输贯穿各环节。' +
      '种植主体记录种植基地、化肥使用、除草和浇灌等种植信息；物流中心记录入仓时间、除杂干燥、库存周期和存储环境等仓储管理数据；' +
      '加工企业记录清洗烘干、质量检测、加工分级和分拣包装等加工生产数据；终端零售商记录销售时间、人员地点、销售价格和销售库存等零售销售数据；' +
      '冷链物流运输环节记录承运方信息、运输车辆、运输路径和温湿度实时监控数据；终端消费者查询时形成消费查询数据。' +
      '各环节的关键批次事件经溯源链码校验后写入联盟链，相邻环节可按批次标识开展外部溯源，涉及个人身份和价格的明细由受控业务系统保存。' +
      '政府监管机构、消费者溯源终端、供应链参与方、质检部门、科研机构与高校以及企业按各自权限查询链上信息。' +
      '在这一流程中，3.1节的措施用于核验进入溯源链码前的记录，3.2节明确各主体提交与查询记录的规则，3.3节管理随批次记录产生的证据文件。' },
    { type: 'fig', key: 'fig1', caption: '图1 农产品供应链溯源流程' },
    { type: 'h2', text: '3.1 源头数据采集与核验' },
    { type: 'p', text:
      '源头记录一旦出错，后续环节会沿用错误记录，链上校验也难以发现。' +
      '为此，可在农田、仓库和冷链车等关键场景部署传感器、RFID标签和摄像头等物联网设备，自动采集环境参数、地理位置和操作过程等信息，减少人工转录[@han2025]。' +
      '在此基础上，从4个方面开展源头核验：一是登记设备，为每台设备分配唯一标识，登记其所属主体和安装位置，采集记录附带设备标识和采集时间，由设备或边缘网关签名后提交；' +
      '二是关联批次，将采集记录与农产品批次标识绑定，标签更换或批次拆分、合并时同步登记新旧标识的对应关系；' +
      '三是校验关键字段，由网关或溯源链码核验设备身份和提交主体权限，检查字段完整性、取值范围、批次关联关系和时间顺序；' +
      '四是复核异常，对缺失、超出阈值或相互矛盾的记录进行标记，交由责任主体复核，并将处理结果与原记录一并登记。' },
    { type: 'p', text:
      '签名可用于核验签名方身份和签名后记录的完整性，但不能替代对现场事实的判断，因此还需结合设备校准维护、业务单据核对和必要的人工抽检。' +
      '上述措施有助于降低错误记录进入账本的可能性，也可为生产环节的精准管理积累数据。' },
    { type: 'h2', text: '3.2 联盟链多主体协同' },
    { type: 'p', text:
      '各主体的批次编码、记录口径和访问权限不同，是跨环节记录难以对应和核对的主要原因。' +
      '为此，可采用Hyperledger Fabric联盟链，统一批次标识和关键事件的记录格式，明确成员准入以及各角色的提交、查询权限，按背书、排序、验证流程处理关键记录。' +
      '图2为Hyperledger Fabric联盟链业务网络架构。用户终端、企业资源计划（Enterprise resource planning，ERP）系统和采集设备等参与者通过应用程序接口（API）调用业务应用，' +
      '业务应用再通过软件开发工具包（SDK）与区块链网络交互；组织A和组织B分别维护各自的节点，加入通道的节点维护该通道的账本，' +
      '承担背书任务的节点安装并执行智能合约（链码），排序服务负责交易排序与出块。' },
    { type: 'p', text:
      '一笔溯源交易的处理过程为：业务应用以授权身份向背书节点提交交易提案；背书节点执行链码并按背书策略返回签名结果；应用收集足够的背书后将交易提交至排序服务；' +
      '排序服务对交易排序并打包成区块，分发给通道内的节点；节点验证背书策略和数据版本后提交区块，有效交易更新账本状态。' +
      '在这一过程中，参与方使用可信证书机构签发的证书，成员服务提供者（Membership Service Provider，MSP）负责按配置验证身份及其所属组织；' +
      '背书策略可规定关键记录须由上下游多个组织共同确认，避免单一主体随意写入；通道和私有数据集合可将价格等敏感信息限定在相关组织之间。' +
      '由此，各主体按统一批次标识和链码规则提交与核验记录，监管部门和消费者按授权范围查询，不同角色的提交、核验和查询职责得以明确。' },
    { type: 'fig', key: 'fig2', caption: '图2 Hyperledger Fabric联盟链业务网络架构' },
    { type: 'p', text:
      '联盟链中的身份证书、交易签名和数据加密均依赖密码算法。在需要采用商用密码的部署场景中，可按具体的安全要求评估SM2签名、SM3摘要和SM4加密的集成方案，' +
      '并验证证书、密钥管理与系统兼容性。已有研究将国密算法嵌入Hyperledger Fabric平台底层，并验证了其可行性与性能[@cao2021]；' +
      '相关研究还设计了基于国密算法的区块链交易数据隐私保护方案[@wang2023]，可为联盟链在农产品溯源中的部署提供参考。' },
    { type: 'h2', text: '3.3 链上链下融合存储' },
    { type: 'p', text:
      '证据文件存放在文件服务器中时，后续难以确认取回的文件是否为原件；直接上链又会使账本膨胀。为此，可采用链上链下融合存储。' +
      '链上登记批次标识、关键业务事件、提交主体、时间戳、证据文件的内容标识及文件摘要；产地照片、检测报告、监控视频等原始文件存储在星际文件系统（InterPlanetary File System，IPFS）中。' +
      'IPFS是一种点对点分布式文件系统，按内容而非存储位置定位文件，并根据内容及其组织方式生成内容标识（Content Identifier，CID）；在相同导入规则下，内容变化会使CID随之变化。' },
    { type: 'p', text:
      '查询时依据链上登记的CID从IPFS取回文件，再按入库时约定的摘要算法计算文件摘要，与链上单独登记的摘要比对。CID用于寻址，文件摘要用于独立核验取回的文件。' +
      'IPFS节点可能清理未固定的数据，因此还需结合文件固定、多节点备份和定期可用性检查管理证据留存，降低保存期内文件不可获取的风险。' },

    // ---------------- Section 4 ----------------
    { type: 'h1', text: '4 结语与展望' },
    { type: 'p', text:
      '本文围绕农产品批次记录如何从源头采集、跨主体使用到证据调取全程保持可核验这一问题，按源头采集、跨主体协同和证据留存3个环节，' +
      '梳理了现有溯源技术的不足和区块链的支撑作用，并提出了相应的构建路径。' +
      '现有技术中，人工填报和物联网感知难以避免漏录、设备故障和标签错绑，分散的业务系统使跨环节记录难以对应和核对，文件服务器缺少稳定的证据索引和校验依据。' +
      '区块链可为记录校验、跨主体共享和证据登记提供支持，但现场数据质量、共享范围和原始文件留存仍需配套措施。' +
      '据此提出的源头数据采集与核验、联盟链多主体协同和链上链下融合存储3项措施，以批次标识相互衔接，可为农产品全程可信溯源提供参考。' },
    { type: 'p', text:
      '需要指出的是，上述路径是在梳理相关研究基础上提出的框架性方案，其性能和成本仍需在具体农产品场景中验证。区块链在农业供应链的规模化应用还面临以下挑战：' +
      '一是共识过程会带来一定的交易延迟和计算开销，建设和维护成本相对较高，需要探索更轻量化、低成本的解决方案；' +
      '二是链上数据共享可能泄露企业商业秘密和个人隐私，如何在保障可追溯性的同时实现数据的选择性共享，仍需深入研究；' +
      '三是农业数据上链标准、接口规范和跨链协议尚不统一，容易形成新的“区块链孤岛”。' },
    { type: 'p', text:
      '未来，区块链在农业供应链领域的应用将朝着智能化、生态化和普惠化的方向发展。一是与人工智能融合，基于可信、时序化的供应链数据开展产量预测、病虫害预警和智能物流调度；' +
      '二是借助跨链技术实现不同区域、不同品类农业区块链的互联互通，推动农业数据要素安全确权、流转和交易；' +
      '三是与供应链金融协同创新，基于链上可信的交易记录和资产凭证，为中小农业经营主体提供更便捷、低成本的融资服务。' },
  ],
};

// ---- Number citations by first appearance and order the reference list to match ----
const order = [];
const CITE = /\[@([A-Za-z0-9]+(?:,@[A-Za-z0-9]+)*)\]/g;
function numberCites(text) {
  return text.replace(CITE, (_, group) => {
    const nums = group.split(',@').map((key) => {
      if (!(key in REFS)) throw new Error(`unknown reference key: ${key}`);
      if (!order.includes(key)) order.push(key);
      return order.indexOf(key) + 1;
    }).sort((a, b) => a - b);
    const parts = [];
    for (let i = 0; i < nums.length;) {
      let j = i;
      while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
      parts.push(j > i ? `${nums[i]}-${nums[j]}` : `${nums[i]}`);
      i = j + 1;
    }
    return `[${parts.join(',')}]`;
  });
}
for (const b of C.body) if (b.text) b.text = numberCites(b.text);
const uncited = Object.keys(REFS).filter((k) => !order.includes(k));
if (uncited.length) throw new Error(`uncited references: ${uncited.join(', ')}`);
C.references = order.map((k) => REFS[k]);
C.referenceKeys = order;

module.exports = C;
