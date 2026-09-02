# 横向滚动画廊

纵向滚动驱动的横向画廊。页面上下滚动时，画廊沿水平方向平移；照片以相框样式随机散落，可拖拽查看。

<p align="center">
  <img width="1065" alt="Preview" src="https://github.com/user-attachments/assets/96e2ff74-8f89-462c-8869-c1864a40557f" />
</p>

## 功能

- **滚动劫持**：`position: sticky` + `ScrollTrigger`，把纵向滚动进度映射成横向位移
- **平滑滚动**：Lenis 处理滚轮惯性，滚动更顺
- **散落相框**：每组照片随机位置与旋转角，金边相框样式
- **可拖拽**：GSAP Draggable，按下时放大并回正，松开后恢复倾斜
- **自适应**：窗口缩放时重算横向行程，离开画廊后仍对齐到末尾

## 技术栈

| 库 | 用途 |
| --- | --- |
| [GSAP](https://gsap.com/) | 动画与变换 |
| [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | 滚动进度驱动横向位移 |
| [Draggable](https://gsap.com/docs/v3/Plugins/Draggable/) | 照片拖拽 |
| [Lenis](https://github.com/darkroomengineering/lenis) | 平滑滚动 |

无需构建工具，浏览器直接打开即可。

## 快速开始

```bash
git clone https://github.com/maoxiancat/Horizontal-scrolling-gallery.git
cd Horizontal-scrolling-gallery
```

用本地静态服务器打开（推荐，避免部分浏览器对本地文件的限制）：

```bash
npx serve "Horizontal scrolling gallery"
```

或直接用浏览器打开：

```
Horizontal scrolling gallery/index.html
```

## 项目结构

```
Horizontal-scrolling-gallery/
└── Horizontal scrolling gallery/
    ├── index.html
    ├── index.css
    ├── index.js
    └── source/img/          # 替换这里的图片
```

## 实现原理

1. `#pics_container` 设为 `sticky`，滚动时画廊视口钉在屏幕上。
2. 根据画廊总宽度与窗口宽度算出横向行程 `distance`，并把 `#pics_background` 的高度设为这段行程，从而用纵向滚动距离换水平位移。
3. `ScrollTrigger` 在 `onUpdate` 里用 `progress * distance` 更新 `#pics_box` 的 `translateX`。
4. 每张照片在所属 `.pic_box` 内随机落点，绑定 Draggable。

核心逻辑在 `index.js` 的 `scrollbox` 对象：

```js
create_scrolltrigger() {
    ScrollTrigger.create({
        trigger: this.pics_background,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
            this.pics_box.style.transform =
                `translateX(-${self.progress * this.distance}px)`;
        }
    });
}
```

## 自定义

- **换图**：把 `source/img/` 里的文件换成自己的图片，并改 `index.html` 中对应的 `src`。
- **组数 / 每组张数**：增删 `.pic_box` 及其内部的 `<div>`。
- **相框大小**：改 `index.css` 里 `.pic_box` 的 `width` / `height` 和 `.move_pic` 的 `width`。
- **散落范围**：改 `index.js` 里随机 `x` / `y` 和 `rotation` 的区间。
