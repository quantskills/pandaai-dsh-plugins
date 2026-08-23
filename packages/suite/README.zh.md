# PandaAI Suite

PandaAI for DeepSeek Harness 的推荐组合安装包，一次启用：

- PandaAI Connect
- PandaAI Data
- PandaAI Data View
- PandaAI Experience
- PandaAI Research

Suite 按依赖顺序装配五个插件；不要在同一个 DSH profile 中同时重复添加 Suite 与单插件 Bundle。

```bash
dsh plugin --profile web add @panda-ai/dsh-suite
```

本地未发布 RC 还需要通过 tarball overrides 提供五个精确依赖，详见仓库根目录 `docs/install.zh.md`。
