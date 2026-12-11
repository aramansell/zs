(function (global) {
  'use strict';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hotspotAttr(target, match, tagText, bottom) {
    if (target !== match) return { cls: '', tag: '' };
    var pos = bottom ? ' bottom' : '';
    var label = tagText ? '<span class="hotspot-tag' + pos + '">' + esc(tagText) + '</span>' : '';
    return { cls: ' is-hotspot', tag: label };
  }

  var DRIVE_LOGO_SVG =
    '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M8.5 3L2 14.5L5.2 20L11.7 8.5L8.5 3Z" fill="#0F9D58"/>' +
    '<path d="M8.5 3H15.5L22 14.5H15L8.5 3Z" fill="#F4B400"/>' +
    '<path d="M5.2 20L8.5 14.5H22L18.8 20H5.2Z" fill="#4285F4"/>' +
    '</svg>';

  var SLIDES_ICON_SVG =
    '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="4" y="2" width="16" height="20" rx="2.5" fill="#F59E0B"/>' +
    '<rect x="7" y="9" width="10" height="7" rx="1" fill="#FFFFFF"/>' +
    '</svg>';

  function renderSlidesIntro(cfg) {
    return (
      '<div class="mockup-stage" role="img" aria-label="' + esc(cfg.ariaLabel || 'Three colorful slide cards showing a cover slide, a story slide, and an ending slide.') + '">' +
        '<div class="mockup-window" style="background:#F8FAFC;">' +
          '<div class="intro-trio">' +
            '<div class="intro-slide-card">' +
              '<span class="intro-slide-num">Slide 1</span>' +
              '<div class="intro-slide-screen" style="background:#DBEAFE;border:2px solid #93C5FD;">' +
                '<div style="font-size:22px;">🐶</div>' +
                '<div style="font-weight:700;color:#1E3A8A;">All About Dogs</div>' +
                '<div style="font-size:11px;color:#334155;">By Maya</div>' +
              '</div>' +
            '</div>' +
            '<div class="intro-slide-card">' +
              '<span class="intro-slide-num">Slide 2</span>' +
              '<div class="intro-slide-screen" style="background:#ECFDF5;border:2px solid #86EFAC;">' +
                '<div style="font-size:22px;">🦴</div>' +
                '<div style="font-weight:700;color:#14532D;">Dogs Love Play</div>' +
                '<div style="font-size:11px;color:#334155;">Picture + Words</div>' +
              '</div>' +
            '</div>' +
            '<div class="intro-slide-card">' +
              '<span class="intro-slide-num">Slide 3</span>' +
              '<div class="intro-slide-screen" style="background:#FEF3C7;border:2px solid #FCD34D;">' +
                '<div style="font-size:22px;">🌟</div>' +
                '<div style="font-weight:700;color:#78350F;">The End!</div>' +
                '<div style="font-size:11px;color:#334155;">Thank You</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderDriveHome(cfg) {
    var t = cfg.highlight || '';
    var tag = cfg.tag || 'Click here!';
    var hLogo = hotspotAttr(t, 'driveLogo', tag, true);
    var hNew = hotspotAttr(t, 'newBtn', tag, false);
    var hRecent = hotspotAttr(t, 'recentNav', tag, false);
    var hSlidesItem = hotspotAttr(t, 'googleSlidesItem', tag, false);
    var hFolderItem = hotspotAttr(t, 'newFolderItem', tag, false);
    var hFileRow = hotspotAttr(t, 'fileRow', tag, false);
    var hDragFolder = hotspotAttr(t, 'dragToFolder', tag, false);

    var dropdownHtml = '';
    if (cfg.openMenu === 'newMenu') {
      dropdownHtml =
        '<div class="drive-dropdown">' +
          '<div class="drive-menu-row' + hFolderItem.cls + '" style="background:#F8FAFC;">' +
            '<span>📁</span><span>New folder</span>' + hFolderItem.tag +
          '</div>' +
          '<div style="height:1px;background:#E2E8F0;margin:2px 0;"></div>' +
          '<div class="drive-menu-row"><span>📄</span><span>Google Docs</span></div>' +
          '<div class="drive-menu-row"><span>📊</span><span>Google Sheets</span></div>' +
          '<div class="drive-menu-row' + hSlidesItem.cls + '" style="background:#FFFBEB;">' +
            SLIDES_ICON_SVG + '<span>Google Slides</span>' + hSlidesItem.tag +
          '</div>' +
        '</div>';
    }

    var dragHintHtml = '';
    if (t === 'dragToFolder') {
      dragHintHtml =
        '<div style="margin-top:8px;padding:8px 10px;border:2px dashed #1D4ED8;border-radius:8px;background:#EFF6FF;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;color:#1E3A8A;">' +
          '<span>🟨 My Slide Show</span>' +
          '<span style="font-size:18px;">➡️</span>' +
          '<span class="' + hDragFolder.cls + '" style="background:#FFFFFF;padding:4px 10px;border-radius:8px;border:1.5px solid #93C5FD;">📁 My Slides Folder' + hDragFolder.tag + '</span>' +
        '</div>';
    }

    return (
      '<div class="mockup-stage" role="img" aria-label="' + esc(cfg.ariaLabel || 'Google Drive screen') + '">' +
        '<div class="mockup-window">' +
          '<div class="mockup-chrome">' +
            '<span class="chrome-dot"></span><span class="chrome-dot"></span><span class="chrome-dot"></span>' +
            '<span class="chrome-url">drive.google.com</span>' +
          '</div>' +
          '<div class="drive-topbar">' +
            '<div class="drive-brand' + hLogo.cls + '">' + DRIVE_LOGO_SVG + '<span>Drive</span>' + hLogo.tag + '</div>' +
            '<div class="drive-search-bar">🔍 Search in Drive</div>' +
          '</div>' +
          '<div class="drive-body">' +
            '<div class="drive-sidebar">' +
              '<div class="drive-new-btn' + hNew.cls + '"><span>➕</span><span>New</span>' + hNew.tag + '</div>' +
              dropdownHtml +
              '<div class="drive-nav-item' + (t === 'recentNav' ? '' : ' active') + '">🏠 My Drive</div>' +
              '<div class="drive-nav-item' + (t === 'recentNav' ? ' active' : '') + hRecent.cls + '">🕒 Recent' + hRecent.tag + '</div>' +
              '<div class="drive-nav-item">⭐ Starred</div>' +
              '<div class="drive-nav-item">🗑️ Trash</div>' +
            '</div>' +
            '<div class="drive-main">' +
              '<div class="drive-section-label">Folders</div>' +
              '<div class="drive-folder-pill">📁 My Slides Folder</div>' +
              '<div class="drive-section-label">Files</div>' +
              '<div class="drive-file-list">' +
                '<div class="drive-file-row' + hFileRow.cls + '">' +
                  '<span style="display:flex;align-items:center;gap:8px;">' + SLIDES_ICON_SVG + '<span>All About Dogs</span></span>' +
                  '<span style="font-size:11px;color:#64748B;">Opened today</span>' +
                  hFileRow.tag +
                '</div>' +
                '<div class="drive-file-row">' +
                  '<span style="display:flex;align-items:center;gap:8px;"><span>📄</span><span>My Story</span></span>' +
                  '<span style="font-size:11px;color:#64748B;">Last week</span>' +
                '</div>' +
              '</div>' +
              dragHintHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSlidesEditor(cfg) {
    var t = cfg.highlight || '';
    var tag = cfg.tag || 'Click here!';

    var hTitle = hotspotAttr(t, 'titleBox', tag, true);
    var hCloud = hotspotAttr(t, 'cloudSave', tag, true);
    var hComment = hotspotAttr(t, 'commentBtn', tag, true);
    var hSlideshow = hotspotAttr(t, 'slideshowBtn', tag, true);
    var hShare = hotspotAttr(t, 'shareBtn', tag, true);

    var hFileMenu = hotspotAttr(t, 'fileMenu', tag, false);
    var hInsertMenu = hotspotAttr(t, 'insertMenu', tag, false);
    var hSlideMenu = hotspotAttr(t, 'slideMenu', tag, false);

    var hUndo = hotspotAttr(t, 'undoBtn', tag, true);
    var hNewSlide = hotspotAttr(t, 'newSlideBtn', tag, true);
    var hNewSlideArrow = hotspotAttr(t, 'newSlideArrow', tag, true);
    var hTextBoxBtn = hotspotAttr(t, 'textBoxBtn', tag, true);
    var hImageBtn = hotspotAttr(t, 'imageBtn', tag, true);
    var hShapeBtn = hotspotAttr(t, 'shapeBtn', tag, true);
    var hFillBtn = hotspotAttr(t, 'fillBtn', tag, true);
    var hBorderBtn = hotspotAttr(t, 'borderBtn', tag, true);
    var hFontSize = hotspotAttr(t, 'fontSizeBtn', tag, true);
    var hBold = hotspotAttr(t, 'boldBtn', tag, true);
    var hTextColor = hotspotAttr(t, 'textColorBtn', tag, true);
    var hLinkBtn = hotspotAttr(t, 'linkBtn', tag, true);
    var hBulletBtn = hotspotAttr(t, 'bulletBtn', tag, true);
    var hBgBtn = hotspotAttr(t, 'bgBtn', tag, true);
    var hLayoutBtn = hotspotAttr(t, 'layoutBtn', tag, true);
    var hThemeBtn = hotspotAttr(t, 'themeBtn', tag, true);
    var hTransitionBtn = hotspotAttr(t, 'transitionBtn', tag, true);

    var hThumb1 = hotspotAttr(t, 'thumb1', tag, false);
    var hThumb2 = hotspotAttr(t, 'thumb2', tag, false);
    var hNotes = hotspotAttr(t, 'speakerNotes', tag, false);

    var titleText = cfg.docTitle || 'Untitled presentation';

    // Side panel
    var sidePanelHtml = '';
    if (cfg.sidePanel === 'themes') {
      var hThemePick = hotspotAttr(t, 'themePick', tag, false);
      sidePanelHtml =
        '<div class="slides-sidepanel">' +
          '<div class="sidepanel-title">Themes</div>' +
          '<div class="' + hThemePick.cls + '" style="background:#1E293B;color:#FFFFFF;padding:8px;border-radius:6px;font-size:11px;font-weight:700;text-align:center;">Dark Blue' + hThemePick.tag + '</div>' +
          '<div style="background:#FEF3C7;color:#78350F;padding:8px;border-radius:6px;font-size:11px;font-weight:700;text-align:center;border:1px solid #FCD34D;">Sunny Yellow</div>' +
          '<div style="background:#ECFDF5;color:#14532D;padding:8px;border-radius:6px;font-size:11px;font-weight:700;text-align:center;border:1px solid #86EFAC;">Forest Green</div>' +
        '</div>';
    } else if (cfg.sidePanel === 'imageSearch') {
      var hSearchBox = hotspotAttr(t, 'webSearchInput', tag, false);
      sidePanelHtml =
        '<div class="slides-sidepanel">' +
          '<div class="sidepanel-title">Search the web</div>' +
          '<div class="' + hSearchBox.cls + '" style="border:1.5px solid #94A3B8;border-radius:6px;padding:4px 6px;font-size:11px;background:#F8FAFC;">🔍 puppy' + hSearchBox.tag + '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:4px;">' +
            '<div style="background:#DBEAFE;border-radius:5px;padding:8px;text-align:center;font-size:18px;">🐶</div>' +
            '<div style="background:#FEF3C7;border-radius:5px;padding:8px;text-align:center;font-size:18px;">🐕</div>' +
          '</div>' +
          '<div style="margin-top:auto;background:#1D4ED8;color:#FFFFFF;border-radius:6px;padding:4px;text-align:center;font-size:11px;font-weight:700;">Insert</div>' +
        '</div>';
    } else if (cfg.sidePanel === 'motion') {
      var hMotionPick = hotspotAttr(t, 'motionPick', tag, false);
      sidePanelHtml =
        '<div class="slides-sidepanel">' +
          '<div class="sidepanel-title">Motion</div>' +
          '<div style="font-size:11px;font-weight:700;color:#475569;">Slide transition</div>' +
          '<div class="' + hMotionPick.cls + '" style="border:1.5px solid #94A3B8;border-radius:6px;padding:5px;font-size:11px;background:#F8FAFC;font-weight:700;">Fade ▾' + hMotionPick.tag + '</div>' +
          '<div style="margin-top:6px;background:#0F766E;color:#FFFFFF;border-radius:6px;padding:5px;text-align:center;font-size:11px;font-weight:700;">▶ Play</div>' +
        '</div>';
    } else if (cfg.sidePanel === 'comments') {
      var hCommentCard = hotspotAttr(t, 'commentCard', tag, false);
      sidePanelHtml =
        '<div class="slides-sidepanel">' +
          '<div class="sidepanel-title">Comments</div>' +
          '<div class="' + hCommentCard.cls + '" style="background:#FEF3C7;border:1.5px solid #F59E0B;border-radius:6px;padding:6px;font-size:11px;">' +
            '<div style="font-weight:700;">Ms. Lee</div>' +
            '<div>Great picture! 🌟</div>' +
            hCommentCard.tag +
          '</div>' +
        '</div>';
    } else if (cfg.sidePanel === 'background') {
      var hColorPick = hotspotAttr(t, 'bgColorPick', tag, false);
      sidePanelHtml =
        '<div class="slides-sidepanel">' +
          '<div class="sidepanel-title">Background</div>' +
          '<div style="font-size:11px;font-weight:700;color:#475569;">Color</div>' +
          '<div class="' + hColorPick.cls + '" style="display:flex;gap:4px;padding:4px;border:1px solid #CBD5E1;border-radius:6px;">' +
            '<span style="width:18px;height:18px;border-radius:50%;background:#DBEAFE;border:1px solid #1D4ED8;"></span>' +
            '<span style="width:18px;height:18px;border-radius:50%;background:#FEF3C7;border:1px solid #D97706;"></span>' +
            '<span style="width:18px;height:18px;border-radius:50%;background:#DCFCE7;border:1px solid #15803D;"></span>' +
            hColorPick.tag +
          '</div>' +
          '<div style="margin-top:auto;background:#C2410C;color:#FFFFFF;border-radius:6px;padding:5px;text-align:center;font-size:11px;font-weight:700;">Done</div>' +
        '</div>';
    }

    // Dropdown Menu inside workspace
    var dropdownHtml = '';
    if (cfg.openDropdown === 'imageUpload') {
      var hUpload = hotspotAttr(t, 'uploadComputer', tag, false);
      dropdownHtml =
        '<div class="slides-dropdown-menu">' +
          '<div class="' + hUpload.cls + '" style="padding:5px 7px;border-radius:5px;font-weight:700;background:#EFF6FF;">💻 Upload from computer' + hUpload.tag + '</div>' +
          '<div style="padding:5px 7px;font-size:12px;">🔍 Search the web</div>' +
          '<div style="padding:5px 7px;font-size:12px;">📁 Drive</div>' +
        '</div>';
    } else if (cfg.openDropdown === 'insertVideo') {
      var hVid = hotspotAttr(t, 'videoMenu', tag, false);
      dropdownHtml =
        '<div class="slides-dropdown-menu">' +
          '<div style="padding:4px 7px;font-size:12px;">🖼️ Image</div>' +
          '<div style="padding:4px 7px;font-size:12px;">🔤 Text box</div>' +
          '<div class="' + hVid.cls + '" style="padding:5px 7px;border-radius:5px;font-weight:700;background:#F0FDFA;">▶️ Video' + hVid.tag + '</div>' +
          '<div style="padding:4px 7px;font-size:12px;">⬜ Shape</div>' +
        '</div>';
    } else if (cfg.openDropdown === 'insertTable') {
      var hTbl = hotspotAttr(t, 'tableMenu', tag, false);
      dropdownHtml =
        '<div class="slides-dropdown-menu">' +
          '<div style="padding:4px 7px;font-size:12px;">🖼️ Image</div>' +
          '<div class="' + hTbl.cls + '" style="padding:5px 7px;border-radius:5px;font-weight:700;background:#F0FDFA;">▦ Table (2 × 3)' + hTbl.tag + '</div>' +
          '<div style="padding:4px 7px;font-size:12px;">🔗 Link</div>' +
        '</div>';
    } else if (cfg.openDropdown === 'insertAnimation') {
      var hAnim = hotspotAttr(t, 'animationMenu', tag, false);
      dropdownHtml =
        '<div class="slides-dropdown-menu">' +
          '<div style="padding:4px 7px;font-size:12px;">🖼️ Image</div>' +
          '<div style="padding:4px 7px;font-size:12px;">🔗 Link</div>' +
          '<div class="' + hAnim.cls + '" style="padding:5px 7px;border-radius:5px;font-weight:700;background:#F0FDFA;">✨ Animation' + hAnim.tag + '</div>' +
        '</div>';
    } else if (cfg.openDropdown === 'fileDownload') {
      var hPdf = hotspotAttr(t, 'downloadPdf', tag, false);
      dropdownHtml =
        '<div class="slides-dropdown-menu" style="left:14px;">' +
          '<div style="padding:4px 7px;font-size:12px;">📄 Share</div>' +
          '<div class="' + hPdf.cls + '" style="padding:5px 7px;border-radius:5px;font-weight:700;background:#FFF1F2;">⬇️ Download → PDF' + hPdf.tag + '</div>' +
          '<div style="padding:4px 7px;font-size:12px;">🖨️ Print</div>' +
        '</div>';
    } else if (cfg.openDropdown === 'layoutPicker') {
      var hLay = hotspotAttr(t, 'layoutOption', tag, false);
      dropdownHtml =
        '<div class="slides-dropdown-menu" style="left:60px;">' +
          '<div style="font-size:11px;font-weight:700;color:#64748B;padding:2px 6px;">Pick a Layout</div>' +
          '<div style="padding:4px 7px;font-size:12px;">Title slide</div>' +
          '<div class="' + hLay.cls + '" style="padding:5px 7px;border-radius:5px;font-weight:700;background:#ECFDF5;">Title and body' + hLay.tag + '</div>' +
          '<div style="padding:4px 7px;font-size:12px;">Blank</div>' +
        '</div>';
    } else if (cfg.openDropdown === 'shapePicker') {
      var hShp = hotspotAttr(t, 'shapeChoice', tag, false);
      dropdownHtml =
        '<div class="slides-dropdown-menu" style="left:140px;">' +
          '<div style="font-size:11px;font-weight:700;color:#64748B;padding:2px 6px;">Shapes</div>' +
          '<div class="' + hShp.cls + '" style="padding:6px 8px;border-radius:5px;font-weight:700;background:#F5F3FF;">⭐ Star / 🔵 Circle / ❤️ Heart' + hShp.tag + '</div>' +
        '</div>';
    }

    // Canvas content
    var canvasHtml = '';
    var canvasBg = cfg.canvasBg || '#FFFFFF';
    var canvasThemeText = cfg.canvasTextColor || '#1E293B';

    if (cfg.canvas === 'titleBox') {
      var hBox1 = hotspotAttr(t, 'canvasTitle', tag, false);
      canvasHtml =
        '<div class="canvas-text-box' + hBox1.cls + '" style="font-size:19px;font-weight:700;">Click to add title' + hBox1.tag + '</div>' +
        '<div class="canvas-text-box" style="font-size:13px;color:#64748B;">Click to add subtitle</div>';
    } else if (cfg.canvas === 'subtitleBox') {
      var hBox2 = hotspotAttr(t, 'canvasSubtitle', tag, false);
      canvasHtml =
        '<div class="canvas-text-box" style="font-size:18px;font-weight:700;">All About Space</div>' +
        '<div class="canvas-text-box' + hBox2.cls + '" style="font-size:14px;color:#1D4ED8;font-weight:600;">By Alex' + hBox2.tag + '</div>';
    } else if (cfg.canvas === 'bigWords') {
      canvasHtml =
        '<div class="canvas-text-box" style="background:#DBEAFE;border-color:#2563EB;">' +
          '<span style="font-size:22px;font-weight:700;color:#1E3A8A;">My Favorite Animal</span>' +
        '</div>' +
        '<div style="font-size:11px;color:#475569;">Highlight words first, then change size</div>';
    } else if (cfg.canvas === 'boldColorWords') {
      canvasHtml =
        '<div class="canvas-text-box" style="background:#FEF3C7;border-color:#D97706;">' +
          '<span style="font-size:18px;font-weight:700;color:#B91C1C;">Red Bold Title!</span>' +
        '</div>';
    } else if (cfg.canvas === 'bulletList') {
      canvasHtml =
        '<div class="canvas-text-box" style="font-size:15px;font-weight:700;">Fun Facts</div>' +
        '<div class="canvas-text-box" style="text-align:left;font-size:13px;padding:8px 14px;">' +
          '• Dogs like to run<br>• Dogs wag their tails<br>• Dogs are good friends' +
        '</div>';
    } else if (cfg.canvas === 'movePicture') {
      var hPicMove = hotspotAttr(t, 'pictureCenter', tag, false);
      canvasHtml =
        '<div style="width:100%;display:flex;justify-content:space-around;align-items:center;">' +
          '<div class="canvas-picture-box' + hPicMove.cls + '">🐶<br>Drag middle ✥' + hPicMove.tag + '</div>' +
          '<div style="font-size:20px;font-weight:700;color:#6D28D9;">➡️</div>' +
          '<div style="width:80px;height:60px;border:2px dashed #94A3B8;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#64748B;">Drop here</div>' +
        '</div>';
    } else if (cfg.canvas === 'resizeCorner') {
      var hCorner = hotspotAttr(t, 'cornerHandle', tag, false);
      canvasHtml =
        '<div class="canvas-picture-box">' +
          '<span class="resize-handle tl"></span>' +
          '<span class="resize-handle tr' + hCorner.cls + '">' + hCorner.tag + '</span>' +
          '<span class="resize-handle bl"></span>' +
          '<span class="resize-handle br"></span>' +
          '🐶<br>Drag corner! ↘' +
        '</div>';
    } else if (cfg.canvas === 'shapeColored') {
      var hShapeCanvas = hotspotAttr(t, 'canvasShape', tag, false);
      canvasHtml =
        '<div class="' + hShapeCanvas.cls + '" style="padding:14px 26px;border-radius:999px;background:#A855F7;color:#FFFFFF;font-weight:700;font-size:16px;border:3px solid #581C87;">' +
          '⭐ Great Job!' + hShapeCanvas.tag +
        '</div>';
    } else if (cfg.canvas === 'freeTextBox') {
      canvasHtml =
        '<div style="display:flex;gap:12px;align-items:center;">' +
          '<div class="canvas-picture-box" style="width:100px;height:72px;">🐶</div>' +
          '<div class="canvas-text-box" style="width:140px;font-size:12px;font-weight:700;">This is my puppy!</div>' +
        '</div>';
    } else if (cfg.canvas === 'pictureBorder') {
      var hPicFrame = hotspotAttr(t, 'canvasPicture', tag, false);
      canvasHtml =
        '<div class="canvas-picture-box' + hPicFrame.cls + '" style="border:6px solid #EA580C;background:#FFEDD5;color:#9A3412;">' +
          '🌻<br>Framed Photo' + hPicFrame.tag +
        '</div>';
    } else if (cfg.canvas === 'videoEmbed') {
      canvasHtml =
        '<div style="width:185px;height:105px;background:#1E293B;color:#FFFFFF;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">' +
          '<div style="width:42px;height:28px;background:#DC2626;border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:700;">▶</div>' +
          '<div style="font-size:11px;font-weight:700;">YouTube Video</div>' +
        '</div>';
    } else if (cfg.canvas === 'linkWord') {
      canvasHtml =
        '<div class="canvas-text-box" style="font-size:15px;">' +
          'Learn more: <span style="color:#1D4ED8;text-decoration:underline;font-weight:700;">NASA Kids Club</span>' +
        '</div>';
    } else if (cfg.canvas === 'tableGrid') {
      canvasHtml =
        '<table style="border-collapse:collapse;width:85%;font-size:12px;text-align:center;">' +
          '<tr style="background:#CCFBF1;font-weight:700;"><td style="border:1.5px solid #0F766E;padding:5px;">Animal</td><td style="border:1.5px solid #0F766E;padding:5px;">Food</td></tr>' +
          '<tr><td style="border:1.5px solid #0F766E;padding:5px;">Dog</td><td style="border:1.5px solid #0F766E;padding:5px;">Kibble</td></tr>' +
          '<tr><td style="border:1.5px solid #0F766E;padding:5px;">Rabbit</td><td style="border:1.5px solid #0F766E;padding:5px;">Carrots</td></tr>' +
        '</table>';
    } else {
      canvasHtml =
        '<div style="font-size:18px;font-weight:700;color:' + canvasThemeText + ';">' + esc(cfg.canvasTitle || 'All About Dogs') + '</div>' +
        '<div style="font-size:13px;color:' + canvasThemeText + ';opacity:0.85;">' + esc(cfg.canvasSubtitle || 'My Slide Show') + '</div>';
    }

    var workspaceClass = 'slides-workspace' + (cfg.sidePanel ? ' has-panel' : '');
    var slideCount = cfg.slideCount || 2;
    var thumbsHtml =
      '<div class="thumb-card">' +
        '<span class="thumb-num">1</span>' +
        '<div class="thumb-box active' + hThumb1.cls + '">Title' + hThumb1.tag + '</div>' +
      '</div>';
    if (slideCount >= 2) {
      thumbsHtml +=
        '<div class="thumb-card">' +
          '<span class="thumb-num">2</span>' +
          '<div class="thumb-box' + hThumb2.cls + '">' + (t === 'thumb2' ? 'Slide 2' : 'Story') + hThumb2.tag + '</div>' +
        '</div>';
    }
    if (slideCount >= 3) {
      thumbsHtml +=
        '<div class="thumb-card">' +
          '<span class="thumb-num">3</span>' +
          '<div class="thumb-box">The End</div>' +
        '</div>';
    }

    return (
      '<div class="mockup-stage" role="img" aria-label="' + esc(cfg.ariaLabel || 'Google Slides editor screen') + '">' +
        '<div class="mockup-window">' +
          '<div class="slides-topbar">' +
            '<div class="slides-top-left">' +
              SLIDES_ICON_SVG +
              '<div>' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                  '<span class="slides-title-box' + hTitle.cls + '">' + esc(titleText) + hTitle.tag + '</span>' +
                  '<span class="slides-cloud-badge' + hCloud.cls + '">☁️✓ Saved to Drive' + hCloud.tag + '</span>' +
                '</div>' +
                '<div class="slides-menu-bar">' +
                  '<span class="slides-menu-item' + hFileMenu.cls + '">File' + hFileMenu.tag + '</span>' +
                  '<span class="slides-menu-item">Edit</span>' +
                  '<span class="slides-menu-item">View</span>' +
                  '<span class="slides-menu-item' + hInsertMenu.cls + '">Insert' + hInsertMenu.tag + '</span>' +
                  '<span class="slides-menu-item">Format</span>' +
                  '<span class="slides-menu-item' + hSlideMenu.cls + '">Slide' + hSlideMenu.tag + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="slides-top-right">' +
              '<span class="slides-action-btn' + hComment.cls + '">💬' + hComment.tag + '</span>' +
              '<span class="slides-action-btn' + hSlideshow.cls + '">▶ Slideshow' + hSlideshow.tag + '</span>' +
              '<span class="slides-action-btn slides-share-btn' + hShare.cls + '">🔒 Share' + hShare.tag + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="slides-toolbar">' +
            '<span class="tb-btn' + hUndo.cls + '" title="Undo">↩️' + hUndo.tag + '</span>' +
            '<span class="tb-btn' + hNewSlide.cls + '" title="New slide">➕' + hNewSlide.tag + '</span>' +
            '<span class="tb-btn' + hNewSlideArrow.cls + '" title="New slide layout">▾' + hNewSlideArrow.tag + '</span>' +
            '<span class="tb-sep"></span>' +
            '<span class="tb-btn' + hTextBoxBtn.cls + '" title="Text box">[T]' + hTextBoxBtn.tag + '</span>' +
            '<span class="tb-btn' + hImageBtn.cls + '" title="Insert image">🖼️' + hImageBtn.tag + '</span>' +
            '<span class="tb-btn' + hShapeBtn.cls + '" title="Shape">◯' + hShapeBtn.tag + '</span>' +
            '<span class="tb-btn' + hFillBtn.cls + '" title="Fill color">🪣' + hFillBtn.tag + '</span>' +
            '<span class="tb-btn' + hBorderBtn.cls + '" title="Border color">✏️' + hBorderBtn.tag + '</span>' +
            '<span class="tb-sep"></span>' +
            '<span class="tb-btn' + hFontSize.cls + '" title="Font size">- 24 +' + hFontSize.tag + '</span>' +
            '<span class="tb-btn' + hBold.cls + '" title="Bold">B' + hBold.tag + '</span>' +
            '<span class="tb-btn' + hTextColor.cls + '" title="Text color"><u>A</u>' + hTextColor.tag + '</span>' +
            '<span class="tb-btn' + hLinkBtn.cls + '" title="Insert link">🔗' + hLinkBtn.tag + '</span>' +
            '<span class="tb-btn' + hBulletBtn.cls + '" title="Bulleted list">•≡' + hBulletBtn.tag + '</span>' +
            '<span class="tb-sep"></span>' +
            '<span class="tb-btn' + hBgBtn.cls + '">Background' + hBgBtn.tag + '</span>' +
            '<span class="tb-btn' + hLayoutBtn.cls + '">Layout' + hLayoutBtn.tag + '</span>' +
            '<span class="tb-btn' + hThemeBtn.cls + '">Theme' + hThemeBtn.tag + '</span>' +
            '<span class="tb-btn' + hTransitionBtn.cls + '">Transition' + hTransitionBtn.tag + '</span>' +
          '</div>' +

          '<div class="' + workspaceClass + '">' +
            dropdownHtml +
            '<div class="slides-rail">' + thumbsHtml + '</div>' +
            '<div class="slides-canvas-area">' +
              '<div class="slides-canvas" style="background:' + canvasBg + ';">' +
                canvasHtml +
              '</div>' +
            '</div>' +
            sidePanelHtml +
          '</div>' +

          '<div class="slides-notes-bar' + hNotes.cls + '">' +
            '📝 Click to add speaker notes' + (cfg.notesExample ? ' — <strong>"' + esc(cfg.notesExample) + '"</strong>' : '') +
            hNotes.tag +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderKeyboard(cfg) {
    var keys = cfg.keys || ['Esc'];
    var keysHtml = keys
      .map(function (k) {
        return '<span class="keycap-big is-hotspot">' + esc(k) + '<span class="hotspot-tag">' + esc(cfg.tag || 'Press key!') + '</span></span>';
      })
      .join('');

    return (
      '<div class="mockup-stage" role="img" aria-label="' + esc(cfg.ariaLabel || 'Keyboard key visual') + '">' +
        '<div class="keyboard-scene">' +
          '<div style="display:flex;gap:14px;align-items:center;">' + keysHtml + '</div>' +
          '<div style="font-size:20px;font-weight:700;color:#475569;">➡️</div>' +
          '<div style="background:#EFF6FF;border:2px solid #93C5FD;border-radius:10px;padding:12px 16px;font-weight:700;color:#1E3A8A;max-width:240px;">' +
            esc(cfg.resultText || 'Action happens on your slide!') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderShareDialog(cfg) {
    var t = cfg.highlight || 'emailBox';
    var hEmail = hotspotAttr(t, 'emailBox', '1. Type email', false);
    var hSend = hotspotAttr(t, 'sendBtn', '2. Click Send!', false);
    return (
      '<div class="mockup-stage" role="img" aria-label="' + esc(cfg.ariaLabel || 'Google Slides share popup box') + '">' +
        '<div class="share-dialog-scene">' +
          '<div class="share-card">' +
            '<div style="font-weight:700;font-size:16px;margin-bottom:10px;">Share "All About Dogs"</div>' +
            '<div class="' + hEmail.cls + '" style="border:2px solid #94A3B8;border-radius:8px;padding:8px 10px;background:#F8FAFC;font-size:13px;margin-bottom:12px;">' +
              'teacher@school.org' + hEmail.tag +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span style="font-size:12px;color:#475569;font-weight:600;">Role: Editor ▾</span>' +
              '<span class="' + hSend.cls + '" style="background:#1D4ED8;color:#FFFFFF;padding:7px 18px;border-radius:999px;font-weight:700;font-size:13px;">Send' + hSend.tag + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderFullscreenView(cfg) {
    var t = cfg.highlight || 'slide';
    var hNext = hotspotAttr(t, 'nextControl', 'Click or press →', false);
    var hEsc = hotspotAttr(t, 'escBadge', 'Press Esc to leave', false);
    return (
      '<div class="mockup-stage" role="img" aria-label="' + esc(cfg.ariaLabel || 'Full screen slide show view') + '">' +
        '<div class="fullscreen-scene">' +
          '<div class="fullscreen-slide">' +
            '<div style="font-size:28px;">🐶</div>' +
            '<div style="font-size:20px;font-weight:700;color:#78350F;">All About Dogs</div>' +
            '<div style="font-size:13px;color:#92400E;">Full Screen Slide Show!</div>' +
          '</div>' +
          '<div style="width:100%;max-width:440px;display:flex;justify-content:space-between;align-items:center;">' +
            '<div class="' + hNext.cls + '" style="background:#334155;color:#FFFFFF;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700;">◀ &nbsp; Slide 1 &nbsp; ▶' + hNext.tag + '</div>' +
            '<div class="' + hEsc.cls + '" style="background:#334155;color:#FFFFFF;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700;">Press <kbd style="background:#FFFFFF;color:#0F172A;padding:1px 6px;border-radius:4px;">Esc</kbd> to exit' + hEsc.tag + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function render(cfg) {
    if (!cfg || !cfg.type) return '';
    switch (cfg.type) {
      case 'slidesIntro':
        return renderSlidesIntro(cfg);
      case 'driveHome':
        return renderDriveHome(cfg);
      case 'slidesEditor':
        return renderSlidesEditor(cfg);
      case 'keyboard':
        return renderKeyboard(cfg);
      case 'shareDialog':
        return renderShareDialog(cfg);
      case 'fullscreenView':
        return renderFullscreenView(cfg);
      default:
        return '';
    }
  }

  global.SlideVisuals = { render: render };
})(window);
