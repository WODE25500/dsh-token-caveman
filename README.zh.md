# dsh-token-caveman

[![CI](https://github.com/WODE25500/dsh-token-caveman/actions/workflows/ci.yml/badge.svg)](https://github.com/WODE25500/dsh-token-caveman/actions/workflows/ci.yml)

**dsh-token-caveman** 是一个 DeepSeek Harness（DSH）技能，让 agent 用更少的输出 token 完成回复，同时保留所有必要信息。

它要求先给答案、直接表达，减少开场白、重复铺垫和无效措辞。它压缩风格，不压缩事实。

它是 [dsh-token-skills](https://github.com/WODE25500/dsh-token-skills) 的一层，另外三层是 handoff、rtk 和 headroom。

## 安装

本项目尚未发布到 npm。请安装 GitHub 上的 `v0.1.1` 修复版本。

### DSH 桌面端

1. 打开 **插件 → 添加插件**。
2. 添加本仓库或本地 checkout，不要使用尚未发布的 npm 包名。
3. 确认 Desktop profile 中的 `dsh-token-caveman` 已启用。
4. 新建会话。

### 命令行

需要 DSH 和已加入 `PATH` 的 `pnpm`。`--profile` 必须是你实际运行的 profile：

```powershell
dsh plugin --profile desktop add https://codeload.github.com/WODE25500/dsh-token-caveman/tar.gz/refs/tags/v0.1.1
```

`desktop` 和 `web` 是两个独立 profile，安装到其中一个不会自动作用于另一个。

安装后新建会话，然后调用 `dsh-token-caveman`。

### 验证安装

```powershell
dsh --profile desktop --dump-config | Select-String "token-caveman|skill-filesystem"
```

组合配置中应能看到：

- `token-caveman-skill-filesystem`
- `providerName: token-caveman-plugin`
- `bundledSkillDir`

## 故障排查

**安装时报 `Unexpected token`：** 请使用 `v0.1.1` 或更高版本。旧压缩包中的 `package.json` 带有 UTF-8 BOM。

**安装成功但技能未出现：** 确认插件已在实际运行的 profile 中启用，并新建会话。DSH 不会自动扫描包内的 `skills/`；bundle 必须显式注册技能 provider。

## 上游

受 [skill-caveman](https://www.npmjs.com/package/skill-caveman) 启发，本仓库提供 DSH 适配。

## 许可

MIT
