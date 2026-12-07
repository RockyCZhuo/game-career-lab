Object.assign(gcl59Analyses,{
  "1|策划|0|1": {
    "game": "Patrick's Parabox",
    "title": "A Box You Can Walk Into: Rethinking Puzzle States in Patrick’s Parabox",
    "titleZh": "可以走进去的箱子：《Patrick's Parabox》如何重新定义谜题状态",
    "scope": "Patrick Traynor (2022), documented box nesting mechanic; not a specification of the game's internal engine.",
    "sources": [
      [
        "Patrick Traynor, Patrick’s Parabox official website",
        "https://www.patricksparabox.com/"
      ],
      [
        "Patrick Traynor, official Steam page",
        "https://store.steampowered.com/app/1260520/Patricks_Parabox/"
      ],
      [
        "GDC, System-Centric Puzzle Design in Patrick’s Parabox — developer presentation (further viewing)",
        "https://www.youtube.com/watch?v=HAvS-RwkjdA"
      ],
      [
        "Wikipedia, Patrick's Parabox (secondary description of box entry/exit and goals)",
        "https://en.wikipedia.org/wiki/Patrick%27s_Parabox"
      ]
    ],
    "en": [
      "A box has a wonderfully unremarkable role in a traditional pushing puzzle. It occupies a square, obstructs the way and must eventually be moved somewhere else. Patrick's Parabox (Patrick Traynor, 2022) keeps these familiar objects but makes a rather mischievous addition: a box can also be a place. Boxes can be moved into and out of one another, and the player can enter their interiors [1, 4]. The consequences of this small departure are considerable. It becomes difficult to explain the game using the ordinary vocabulary of a character moving across a flat arrangement of tiles.",
      "Take the idea of a position. If someone describes an object as standing at a particular row and column, that description works only when the relevant board is understood. In Patrick's Parabox, the board may itself be contained in a box. Moving the box can change where its interior is situated in relation to the rest of the puzzle. The player may remain in the same square inside it, even as its relationship with the enclosing space changes. This thought experiment follows from the advertised nesting mechanic [1, 2]; it is not intended as a reconstruction of a particular numbered level. A description of the state would need to account for the object and the space to which its coordinates belong.",
      "Fortunately, the game does not expect the player to contemplate a table of such coordinates. The recursive arrangement is visible. On one scale a box can be moved as a piece; at another scale its contents become a space worth examining. The player can use the representation to reason about the puzzle, rather than learning all its rules through abstract explanation.",
      "That visual solution becomes especially important when the design introduces a box that contains itself, one of the possibilities described on the official site [1]. A simple family tree of containers would be convenient for describing boxes within larger boxes, but it would make self-containment look like an error. Here it is something the player is expressly invited to investigate. One can understand the significance of that exception without knowing how the developer happens to represent the relationship in code. The latter would require evidence about the implementation, not just an ingenious looking puzzle on the screen.",
      "Patrick's Parabox is in part a game about changing one's mind about the things one sees. An obstacle that appeared to occupy a single square may turn out to be a whole space in which a problem can be solved. The challenge for a designer drawing its states is to preserve that duality: a perfectly tidy diagram showing only the permitted directions of movement would miss the source of the game's fascination. It is the changing relationship between objects, rather than the novelty of a pushing command, that deserves to be explained."
    ],
    "zh": [
      "在传统推箱谜题中，箱子扮演着极其普通的角色：它占据一个格子，挡住通路，最终要被推到其他地方。《Patrick's Parabox》（Patrick Traynor，2022）保留了这种熟悉的物件，却加入了一个颇为顽皮的设定——箱子本身也可以是一个地方。箱子能被推入或推出其他箱子，玩家也能进入里面。[1][4] 这样一个微小的变动产生了相当深远的后果。用传统棋盘上角色走格子的语言，已经很难完整解释这款游戏。",
      "拿“位置”来说。某物位于第几行、第几列，只有在大家知道它属于哪块棋盘时才有意义。在本作中，棋盘本身可能就位于箱子里。移动这个箱子，会改变其内部与外部谜题空间的关系；玩家有可能仍在箱内同一个格子，却与外层空间形成了新的关系。这个思想实验依据的是公开介绍的嵌套机制，[1][2] 而非对某个编号关卡的复原。描述状态时，需要同时说明对象，以及坐标属于哪个空间。",
      "好在游戏并不指望玩家盯着一张这样的坐标表思考。递归关系是可以看得见的：在一个尺度上，箱子是能够移动的棋子；换一个尺度，它的内部就成了值得探索的空间。玩家可以借助可见的表征推理，不必通过抽象说明学习所有规则。",
      "当设计引入自身包含自身的箱子时，这种表征变得格外重要。官网明确将自我包含列为可以探索的一种可能性。[1] 传统的容器树状图很方便表示大箱套小箱的关系，却会把自我包含视为错误。这里它偏偏是玩家受邀研究的内容。不需要知道开发者究竟如何用代码表示这项关系，也可以理解例外的意义；若要研究具体实现，还需要独立的实现依据，而不能只凭画面推测。",
      "《Patrick's Parabox》在某种程度上是一款让人不断改变对眼前事物的看法的游戏。原本只占一个格子的障碍，可能变成可以解谜的整个空间。策划绘制状态图时，应当保留这种双重身份：一张只表示允许移动方向的整洁图表，反而遗漏了游戏迷人的根源。真正值得解释的，是对象之间不断改变的关系，而不是推箱指令有多少新奇之处。"
    ]
  },
  "2|游戏UI/UX|4|3": {
    "game": "God of War Ragnarök",
    "title": "Against the Background: Designing Readable Information in God of War Ragnarök",
    "titleZh": "让信息从背景中显现：《战神：诸神黄昏》的可读性设计",
    "scope": "Santa Monica Studio (2022), documented UI text, icon and High Contrast controls; analysis of official documentation, no actual usability measurements.",
    "sources": [
      [
        "PlayStation, God of War Ragnarök accessibility options (UI text size, icon size, High Contrast HUD, High Contrast Display)",
        "https://www.playstation.com/en-us/games/god-of-war-ragnarok/accessibility/"
      ],
      [
        "Santa Monica Studio, God of War Ragnarök Accessibility Features (2022 announcement)",
        "https://sms.playstation.com/stories/god-of-war-ragnarok-accessibility-features"
      ],
      [
        "GDC, God of War Ragnarök: Building the UI for a AAA Sequel (further viewing)",
        "https://www.youtube.com/watch?v=C5gfkeFXDq8"
      ]
    ],
    "en": [
      "One of the most revealing aspects of the accessibility menu in God of War Ragnarök (Santa Monica Studio, 2022) is that it allows the player to enlarge text without necessarily enlarging icons. Sony's published feature list specifies independent controls for these elements [1, 2]. The distinction seems small, yet it challenges the idea that readability can be settled once and for all when an interface mockup is approved. Someone who plays from the other side of a room may have rather different difficulties from the designer sitting directly in front of a monitor.",
      "Words and symbols also do different jobs. An enlarged menu label may make several similar options easier to distinguish. A map icon or an interaction prompt, by contrast, has to be found among other elements before it can be read. The icon control in Ragnarök applies to such things as prompts and map elements [1]. Enlarging every visible object to solve a problem with text would use space unnecessarily. Increasing a few prompt symbols may help someone who has no difficulty reading the menu. A separate option expresses a distinction between these two activities that a global scale adjustment would overlook.",
      "The game's contrast settings make an even sharper distinction. High Contrast HUD gives interface elements a darker backing. High Contrast Display allows the player to highlight categories of objects in the world, including interactable items and traversal markings, and to alter the contrast of the surroundings [1, 2]. The first option addresses interference immediately behind an overlay. The second addresses the difficulty of picking an important object out of the environment itself. A player searching for a marked ledge does not encounter quite the same visual problem as someone trying to read a line of text over a busy image.",
      "These options have implications beyond the accessibility menu. The vibrant, richly detailed world is part of the game's visual identity, and it need not look identical for every player in order for the underlying activity to remain recognizable. A highlighting palette lets different visual properties acquire importance depending on the player's requirements. In that sense, the relevant design achievement is not the selection of one ideal colour combination, but the separation of visual distinctions that carry information from the presentation of the world as a whole.",
      "There are limits to what the documentation can establish. The studio qualifies some settings by their applicability, and certain visual modes behave differently in menus and cinematics [1, 2]. Larger text can occupy more space; a chosen palette may not suit every background. A beautifully readable example image is therefore no substitute for inspecting the actual screens and important actions at the available sizes and settings.",
      "What Ragnarök brings into focus is the difference between an appealing picture and a legible game. A readable interface must continue doing its job when a player's circumstances change. Its strongest visual effects are those that help information survive the environment in which it appears, rather than demanding that the player adapt to every detail of that environment."
    ],
    "zh": [
      "《战神：诸神黄昏》（Santa Monica Studio，2022）的无障碍设置中，有一点很值得留意：玩家放大文字时，并不一定要同时放大图标。索尼公布的功能清单为二者分别提供了设置。[1][2] 区别看起来不大，却动摇了一个常见想法——只要一张界面设计稿得到认可，其可读性就算确定了。坐在房间另一头玩游戏的人，可能与正对显示器的设计师遇到完全不同的问题。",
      "文字和符号承担的职责也不同。放大菜单中的词语，能使几个相似选项更容易区分；地图图标或者互动提示首先要从其他元素中被发现，然后才能被读懂。《诸神黄昏》的图标尺寸设置可以作用于操作提示和地图元素等对象。[1] 为解决文字问题而放大所有可见内容，会占据不必要的空间；只增大一些提示符号，反倒可能帮助那些阅读文字毫无困难的玩家。独立设置体现了统一缩放无法顾及的区别。",
      "游戏的对比度设置进一步说明了这种差异。High Contrast HUD 为界面元素增加深色衬底；High Contrast Display 则允许玩家突出显示游戏世界中的互动对象、通行标记等类别，并调整周围环境的对比关系。[1][2] 前者处理叠加界面背后的干扰，后者处理在环境本身中挑出重要对象的困难。寻找可通行标记的玩家，与在复杂画面上阅读一行文字的人，面临的并不是同一种视觉问题。",
      "这些设置的意义并不限于无障碍菜单。鲜艳而细致的世界是本作美术风格的一部分，但并不需要每位玩家看到完全相同的画面，才能理解同一种行动。高对比调色可以让不同视觉属性根据玩家需要获得不同优先级。这样看来，设计的价值不在于选出唯一理想的配色，而在于将传递信息的视觉区别与整个世界的表现方式适当分离。",
      "官方说明能够证明的内容仍然有限。工作室对部分设置的适用条件作了限定，有些显示模式在菜单与过场中还具有不同表现。[1][2] 更大的文字会占用更多空间，玩家选定的配色也未必适合每种背景。一张清晰漂亮的示例图，代替不了在实际界面、尺寸和设置中检验重要操作。",
      "《诸神黄昏》让我们看清了漂亮画面与易读游戏的区别。当玩家的使用条件改变时，易读界面仍然能够发挥作用。真正有价值的视觉效果，应当帮助关键信息从其出现的环境中被辨认，而不是要求玩家自己去适应环境里的每一种细节。"
    ]
  }
});
