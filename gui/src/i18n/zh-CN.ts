export default {
  common: {
    submit: "提交",
    cancel: "取消",
    save: "保存",
    delete: "删除",
    edit: "编辑",
    close: "关闭",
    collapseSections: "收起部分",
    expandSections: "展开部分",
    helpful: "有帮助",
    unhelpful: "没帮助",
    copy: "复制",
    copied: "已复制",
    continueGeneration: "继续生成",
  },
  chat: {
    placeholder: "输入任何问题，'/' 查看提示，'@' 添加上下文",
    followUp: "询问后续问题",
    newChat: "新建聊天",
    thinking: "思考中...",
    sendMessage: "发送消息",
    somethingWentWrong: "出现了问题",
    restart: "重新启动",
    cannotSubmitWhileAwaitingTool: "等待工具确认时无法提交消息",
    freeTrialLimitReached: "您已达到免费试用限制。请配置模型以继续使用。",
    noSelectedModel: "未选择聊天模型",
    lastSession: "上一个会话",
    viewHistory: "查看历史",
    newSession: "新建会话",
  },
  config: {
    title: "配置",
    models: "模型",
    settings: "设置",
    helpCenter: "帮助中心",
  },
  editor: {
    dragImage: "拖放图片到此处",
    dropToUpload: "释放鼠标上传图片",
  },
  // 添加各个模块的标题翻译
  models: {
    title: "模型",
    select: "选择模型",
    selectModel: "选择{0}模型",
    add: "添加模型",
    addModels: "添加模型",
    missingApiKey: "缺少 API 密钥",
    toggleHint: "切换模型",
    provider: "提供商",
    installProvider: "安装提供商",
    model: "模型",
    apiKey: "API 密钥",
    connect: "连接",
    dontSeeProvider: "没有看到您的提供商？",
    clickHere: "点击这里",
    viewFullList: "查看完整列表",
    enterApiKey: "输入您的 {0} API 密钥",
    createApiKey: "创建 {0} API 密钥",
    freeTrialLimit: "您已达到免费试用限制 {0} 次免费输入。要继续使用 Continue，您可以使用自己的 API 密钥，或使用本地 LLM。要了解更多选项，请查看我们的",
    documentation: "文档",
    willUpdateYour: "这将更新您的",
    configFile: "配置文件",
  },
  assistant: {
    new: "新建助手",
    create: "创建你的第一个助手",
    errors: "错误",
    toggle: "切换",
    personal: "个人",
    local: "本地助手",
  },
  modelRoles: {
    autocomplete: "代码补全",
    apply: "代码应用",
    edit: "代码编辑",
    embed: "文本嵌入",
    rerank: "结果重排",
    chat: "对话聊天",
    summarize: "内容摘要",
    // 添加模型角色描述
    chatDescription: "用于聊天界面",
    autocompleteDescription: "用于生成代码补全建议",
    editDescription: "用于内联编辑",
    applyDescription: "用于将生成的代码块应用到文件中",
    embedDescription: "用于为 @codebase 和 @docs 上下文提供者生成和查询嵌入",
    rerankDescription: "用于对 @codebase 和 @docs 上下文提供者的结果进行重新排序",
    noModels: "没有{0}模型",
    usingChatModel: "。使用聊天模型",
  },
  rules: {
    title: "规则",
    add: "添加规则",
    explore: "探索规则",
  },
  docs: {
    title: "文档",
    add: "添加文档",
    explore: "探索文档",
  },
  prompts: {
    title: "提示词",
    add: "添加提示词",
    explore: "探索提示词",
  },
  tools: {
    title: "工具",
  },
  mcpServers: {
    title: "MCP服务器",
    add: "添加MCP服务器",
    explore: "探索MCP服务器",
  },
  
  // 添加用户设置相关的翻译
  userSettings: {
    title: "用户设置",
    showSessionTabs: "显示会话标签",
    wrapCodeblocks: "代码块自动换行",
    showChatScrollbar: "显示聊天滚动条",
    textToSpeechOutput: "文本转语音输出",
    enableSessionTitles: "启用会话标题",
    formatMarkdown: "格式化 Markdown",
    allowAnonymousTelemetry: "允许匿名遥测",
    enableIndexing: "启用索引",
    fontSize: "字体大小",
    multilineAutocompletions: "多行自动完成",
    disableAutocompleteInFiles: "在以下文件中禁用自动完成",
    commaSeperatedList: "逗号分隔列表",
  },
  
  // 添加帮助中心相关的翻译
  helpCenter: {
    documentation: "文档",
    documentationDesc: "了解如何配置和使用 Continue",
    issues: "遇到问题？",
    issuesDesc: "在 GitHub 上告诉我们，我们会尽力解决",
    community: "加入社区！",
    communityDesc: "加入我们的 Discord 以获取最新动态",
    tokenUsage: "令牌用量",
    tokenUsageDesc: "查看各模型的每日令牌使用情况",
    quickstart: "快速入门",
    quickstartDesc: "重新打开快速入门和教程文件"
  },
  // 添加键盘快捷键相关的翻译
  keyboardShortcuts: {
    title: "键盘快捷键",
    toggleSelectedModel: "切换选中的模型",
    editHighlightedCode: "编辑高亮代码",
    newChat: "新建聊天/使用选中代码新建聊天/如果聊天已聚焦则关闭侧边栏",
    cancelResponse: "取消响应",
    toggleInlineEditFocus: "切换内联编辑焦点",
    focusCurrentChat: "聚焦当前聊天/将选中代码添加到当前聊天/如果聊天已聚焦则关闭侧边栏",
    debugTerminal: "调试终端",
    rejectDiff: "拒绝差异",
    acceptDiff: "接受差异",
    rejectTopChangeInDiff: "拒绝差异中的顶部更改",
    acceptTopChangeInDiff: "接受差异中的顶部更改",
    toggleAutocompleteEnabled: "切换自动完成启用状态",
    toggleFullScreen: "切换全屏",
    quickInput: "快速输入",
    toggleSidebar: "切换侧边栏"
  },
  // 添加索引设置相关的翻译
  indexing: {
    title: "@codebase 索引",
    description: "您代码库的本地嵌入",
    disabled: "索引已禁用",
    enableTip: "打开设置并切换启用索引以重新启用"
  },
  // 添加索引状态相关的翻译
  indexingStatus: {
    complete: "索引完成",
    nothingToIndex: "没有内容需要索引",
    disabled: "索引已在 config.json 中禁用",
    starting: "开始索引",
    startingWithDots: "开始索引...",
    discoveringFiles: "正在发现 {0} 中的文件...",
    indexingFile: "正在索引文件 {0}...",
    cancelled: "索引已取消",
    paused: "索引已暂停",
    failed: "索引失败: {0}",
    planningChanges: "正在为 {0} 索引规划更改..."
  },
  // 添加索引进度子文本相关的翻译
  indexingProgressSubtext: {
    clickToReindex: "点击重新索引",
    clickToPause: "点击暂停",
    clickToResume: "点击恢复",
    clickToRetry: "点击重试",
    clickToOpenConfig: "点击打开助手配置",
    clickToRestart: "点击重启"
  },
  // 添加索引进度标题文本相关的翻译
  indexingProgressTitle: {
    complete: "索引完成",
    initializing: "初始化中",
    inProgress: "索引进行中",
    paused: "索引已暂停",
    failed: "索引失败",
    disabled: "索引已禁用",
    cancelled: "索引已取消"
  },
  // 添加模式选择相关的翻译
  modeSelect: {
    agent: "智能助手",
    chat: "聊天",
    edit: "编辑",
    notSupported: "(不支持)",
    forNextMode: "切换下一个模式"
  },
  // 添加输入工具栏相关的翻译
  inputToolbar: {
    attachImage: "附加图片",
    addContext: "添加上下文（文件、文档、网址等）",
    activeFile: "活动文件",
    noActiveFile: "无活动文件",
    codebase: "代码库",
    submitWithCodebase: "提交时包含代码库作为上下文",
    escToExit: "按 Esc 退出",
    enter: "发送"
  },
  // 添加配置页面标签相关的翻译
  configTabs: {
    settings: "设置",
    indexing: "索引",
    help: "帮助",
    shortcuts: "快捷键"
  },
  // 添加历史页面相关的翻译
  history: {
    title: "历史",
    sessionDataSaved: "所有会话数据保存在 ~/.continue/sessions"
  },
};