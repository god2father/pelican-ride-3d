# 鹈鹕骑行记

[在线体验](https://pelican-3d-q72f.daringrowan16.chatgpt.site) · [V2 场景精修 PRD](PRD.md)

Three.js 微缩骑行场景。包含麦田、花园、海滨、秋林、雪原、星空与徐州。当前提交为七场景基线，PRD 描述下一阶段。

## 本地启动

使用 Node.js 22，依次执行以下命令。

~~~sh
npm ci
npm test
npm run build
npx --yes serve dist
~~~

按终端地址访问。部署静态网站时上传 dist 目录。dist/index.html 为手写入口，构建会重新生成 chainring.glb 和 dist/ride.js。

## 代码导览

- main.js 负责角色、车辆、交互与渲染循环。generate.mjs 调用 Sculta 的 Rust/WASM 引擎生成牙盘。
- route.js 负责路径和地面坡度，worlds.js 管理主题，sweep.js 负责模型从右向左替换。
- landscape.js 和 atmosphere.js 提供麦田场景，seasons.js 包含五种自然主题，xuzhou.js 负责徐州，photo.js 实现后处理。
- test.mjs 在 Node 中验证场景循环、实例矩阵与水面参数。视觉与帧率仍须在 WebGL 浏览器中验证。
