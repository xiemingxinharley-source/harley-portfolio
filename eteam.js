const eteamSections = [
  ["Project overview", "My Contributions", "Instructional Video"],
  ["项目概览", "我的贡献", "教学视频"],
  ["項目概覽", "我的貢獻", "教學影片"]
];

const eteamProjects = [
  {
    slug: "alien-shooting",
    cover: "eteam_home.png",
    boards: [
      { file: "eteam_character.png", tool: "Procreate" },
      { file: "eteam_3d.png", tool: "Blender" }
    ],
    copy: [
      ["VR Alien Shooting Game", "Client Project", "A virtual reality alien shooting game developed for an external client, featuring original 3D character designs and immersive sci-fi gameplay.", ["Designed the alien characters based on the project’s visual direction.", "Created 3D character models.", "Developed character appearances and visual details for the VR game."], ["Character Design", "3D Modeling", "VR Game Development"]],
      ["VR 外星人射击游戏", "客户项目", "为客户开发的 VR 射击游戏，以原创三维角色营造科幻场景。", ["根据项目的视觉方向设计外星人角色。", "制作 3D 角色模型。", "完善 VR 游戏中的角色造型与视觉细节。"], ["角色设计", "3D 建模", "VR 游戏开发"]],
      ["VR 外星人射擊遊戲", "客戶項目", "為客戶開發的 VR 射擊遊戲，以原創 3D 角色營造科幻場景。", ["按照項目的視覺方向設計外星人角色。", "製作 3D 角色模型。", "完善 VR 遊戲中的角色造型與視覺細節。"], ["角色設計", "3D 建模", "VR 遊戲開發"]]
    ]
  },
  {
    slug: "environment-modeling",
    cover: "sci-fi-city-props.png",
    copy: [
      ["VR Environment Modeling", "In-house Project", "I built 3D environments and visual assets for an in-house VR project.", ["Created 3D models for virtual environments.", "Developed environmental assets and scene elements.", "Contributed to the visual development of VR spaces."], ["3D Modeling", "Environment Design", "VR Development"]],
      ["VR 环境建模", "内部项目", "为团队的 VR 项目搭建三维场景，制作环境素材。", ["为虚拟环境制作 3D 模型。", "开发环境素材与场景元素。", "参与 VR 空间的视觉开发。"], ["3D 建模", "环境设计", "VR 开发"]],
      ["VR 環境建模", "內部項目", "為團隊的 VR 項目建立 3D 場景，製作環境素材。", ["為虛擬環境製作 3D 模型。", "開發環境素材與場景元素。", "參與 VR 空間的視覺開發。"], ["3D 建模", "環境設計", "VR 開發"]]
    ]
  },
  {
    slug: "chinese-character-learning",
    cover: "classroom-cover.png",
    video: "chinese-character-lesson.mp4",
    copy: [
      ["Chinese Character Learning Game", "Hong Kong Education Bureau Project", "An educational game project developed for the Hong Kong Education Bureau, designed to support Chinese character recognition through interactive digital learning experiences.", ["Produced all instructional videos for the educational game.", "Created visual learning materials.", "Developed educational video content to support Chinese character recognition."], ["Educational Video Production", "Learning Content", "Digital Education"]],
      ["汉字学习游戏", "香港教育局项目", "为香港教育局开发的互动游戏，帮助学生认识汉字。", ["制作游戏内的全部教学视频。", "制作视觉学习材料。", "开发辅助汉字识别的教学视频内容。"], ["教学视频制作", "学习内容", "数字教育"]],
      ["漢字學習遊戲", "香港教育局項目", "為香港教育局開發的互動遊戲，幫助學生辨認漢字。", ["製作遊戲內的全部教學影片。", "製作視覺學習材料。", "開發輔助漢字辨識的教學影片內容。"], ["教學影片製作", "學習內容", "數碼教育"]]
    ]
  }
];

const eteamRoute = "#work/commercial/eteam";

function eteamImage(project, file) {
  return "assets/projects/commercial-experience/eteam/" + project.slug + "/" + file;
}

function eteamTags(tags) {
  return '<ul class="eteam-tags">' + tags.map(tag => '<li>' + tag + '</li>').join("") + '</ul>';
}

function eteamPage(detail, locale, controls) {
  if (!detail) {
    return '<h2 id="work-page-title">eTeam</h2><div class="project-grid eteam-grid">' +
      eteamProjects.map(project => {
        const [title, , , , tags] = project.copy[locale];
        return '<article class="eteam-card"><a href="' + eteamRoute + '/' + project.slug + '"><img src="' +
          eteamImage(project, project.cover) + '" alt=""><div><h3>' +
          title + '</h3>' + eteamTags(tags) + '</div></a></article>';
      }).join("") + '</div>';
  }

  const [title, category, overview, contributions, tags] = detail.copy[locale];
  const current = eteamProjects.indexOf(detail);
  const count = eteamProjects.length;
  const arrows = [-1, 1].map(step => {
    const destination = eteamProjects[(current + step + count) % count];
    const label = step < 0 ? controls.previousProject : controls.nextProject;
    return '<a class="eteam-detail-arrow" hidden href="' + eteamRoute + '/' + destination.slug +
      '" aria-label="' + label + ' · ' + destination.copy[locale][0] + '"><span aria-hidden="true">' +
      (step < 0 ? '‹' : '›') + '</span></a>';
  });
  const [overviewLabel, contributionsLabel, videoLabel] = eteamSections[locale];
  const labels = [
    ["Character Design", "3D Modeling"],
    ["角色设计", "3D 建模"],
    ["角色設計", "3D 建模"]
  ][locale];
  const visuals = (detail.boards || []).map(({ file, tool }, index) => {
        const path = eteamImage(detail, file);
        return '<figure class="eteam-board"><figcaption><h4>' + labels[index] + '</h4><span>' + tool +
          '</span></figcaption><a href="' + path + '" target="_blank" rel="noopener"><img src="' + path +
          '" width="1672" height="941" loading="lazy" alt="' + labels[index] + ' · ' + tool + '"></a></figure>';
      }).join("");
  const video = detail.video
    ? '<section><h3 id="eteam-video-title">' + videoLabel + '</h3><video class="eteam-video" controls playsinline preload="metadata" aria-labelledby="eteam-video-title"><source src="' +
      eteamImage(detail, detail.video) + '" type="video/mp4"></video></section>'
    : "";
  return '<div class="eteam-detail">' +
    '<h2 id="work-page-title">' + title + '</h2><p class="eyebrow">' + category + '</p><div class="eteam-detail-switcher">' + arrows[0] + '<img class="eteam-cover eteam-feature-image" src="' +
    eteamImage(detail, detail.cover) + '" alt="' + title + '">' + arrows[1] + '</div><section><h3>' + overviewLabel + '</h3><p>' + overview +
    '</p>' + eteamTags(tags) + '</section><section><h3>' + contributionsLabel + '</h3><ul>' +
    contributions.map(contribution => '<li>' + contribution + '</li>').join("") + '</ul></section>' +
    (visuals ? '<div class="eteam-boards">' + visuals + '</div>' : '') + video + '</div>';
}
