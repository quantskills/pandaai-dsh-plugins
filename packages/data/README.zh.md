# PandaAI Data

把 PandaData 官方远程 MCP 映射成 DeepSeek Harness 工具：认证状态、SDK 状态、方法列表、方法搜索、方法文档和数据调用。模型工具名保持 `mcp__pandadata__*` 稳定命名，保留服务端 schema，并附加来源、工具、方法、脱敏参数、查询时间、截止时间、warning 和内容哈希。

本 Bundle 会自动装配 PandaAI Connect 与 DSH Authorization。Agent 必须按 `search_methods → get_method_doc → call_pandadata` 使用，不能猜测方法名或参数。大文本结果兼容 DSH Spill policy。
