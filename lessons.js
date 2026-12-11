(function (global) {
  'use strict';

  global.CURRICULUM = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: '🚀',
      color: '#1D4ED8',
      softColor: '#EFF6FF',
      borderColor: '#93C5FD',
      description: 'Learn what a slide show is and open Google Slides in Google Drive.',
      lessons: [
        {
          id: 'gs-1',
          title: 'What Is a Slide Show?',
          level: 'starter',
          goal: 'Learn what a slide show is and how people use it.',
          visual: {
            type: 'slidesIntro',
            ariaLabel: 'Three colorful slides: Slide 1 cover about dogs, Slide 2 picture and words, Slide 3 the end.'
          },
          visualCaption: 'A slide show is like a digital picture book made of big pages called slides.',
          steps: [
            {
              text: 'Think of a slide show like a book on a screen. Each page is called a <span class="ui-chip">Slide</span>.',
              spoken: 'Step 1. Think of a slide show like a book on a screen. Each page is called a slide.'
            },
            {
              text: 'Slide 1 is the cover. It shows your big title and your name.',
              spoken: 'Step 2. Slide 1 is the cover. It shows your big title and your name.'
            },
            {
              text: 'The next slides can have words, photos, and fun shapes.',
              spoken: 'Step 3. The next slides can have words, photos, and fun shapes.'
            },
            {
              text: 'Pick a favorite topic you want to share, like dogs, space, or cooking!',
              spoken: 'Step 4. Pick a favorite topic you want to share, like dogs, space, or cooking!'
            }
          ],
          practice: 'Tell a friend or helper one topic you would like to make a slide show about!',
          quickCheck: {
            question: 'What is one page in a slide show called?',
            options: ['A slide', 'A shoe', 'A calendar'],
            correctIndex: 0,
            correctFeedback: 'Yes! Each page in a slide show is called a slide.',
            hintFeedback: 'Good try! Think about the name "Slide Show". Each page is called a slide.'
          },
          helperTip: 'Show the student a short 3-slide example on your own screen first so they can see how clicking moves from page 1 to page 2 to page 3.'
        },
        {
          id: 'gs-2',
          title: 'Open Google Drive',
          level: 'starter',
          goal: 'Open Google Drive so you have a safe place for your slide show.',
          visual: {
            type: 'driveHome',
            highlight: 'driveLogo',
            tag: 'Google Drive!',
            ariaLabel: 'Google Drive home screen with the colorful triangle Drive logo highlighted.'
          },
          visualCaption: 'Look for the colorful triangle logo that says Drive.',
          steps: [
            {
              text: 'Click the big blue <span class="ui-chip">Open Google Drive ↗</span> button below.',
              spoken: 'Step 1. Click the big blue Open Google Drive button below.'
            },
            {
              text: 'If asked to sign in, ask your teacher or helper to type your email and password.',
              spoken: 'Step 2. If asked to sign in, ask your teacher or helper to type your email and password.'
            },
            {
              text: 'Look in the top-left corner for the triangle logo that says <span class="ui-chip">Drive</span>.',
              spoken: 'Step 3. Look in the top-left corner for the triangle logo that says Drive.'
            }
          ],
          practice: 'Click "Open Google Drive" below and see if you can spot the colorful Drive triangle!',
          quickCheck: {
            question: 'What shape is the Google Drive logo?',
            options: ['A colorful triangle', 'A purple circle', 'A black star'],
            correctIndex: 0,
            correctFeedback: 'Great job! Google Drive has a colorful green, yellow, and blue triangle.',
            hintFeedback: 'Look closely at the picture above. The Drive logo is a colorful triangle!'
          },
          helperTip: 'Bookmark drive.google.com on the student’s browser bar so they can open it with one click in future sessions.'
        },
        {
          id: 'gs-3',
          title: 'Make a New Slide Show',
          level: 'starter',
          goal: 'Create a brand-new blank slide show inside Google Drive.',
          visual: {
            type: 'driveHome',
            openMenu: 'newMenu',
            highlight: 'googleSlidesItem',
            tag: 'Click Google Slides!',
            ariaLabel: 'Google Drive with the + New menu open, highlighting yellow Google Slides.'
          },
          visualCaption: 'Click + New on the left, then click yellow Google Slides.',
          steps: [
            {
              text: 'In Google Drive, click the <span class="ui-chip">+ New</span> button in the top-left corner.',
              spoken: 'Step 1. In Google Drive, click the plus New button in the top-left corner.'
            },
            {
              text: 'A list of choices will pop open.',
              spoken: 'Step 2. A list of choices will pop open.'
            },
            {
              text: 'Click the yellow icon that says <span class="ui-chip">Google Slides</span>.',
              spoken: 'Step 3. Click the yellow icon that says Google Slides.'
            },
            {
              text: 'Wait two seconds. Your brand-new slide show will open!',
              spoken: 'Step 4. Wait two seconds. Your brand-new slide show will open!'
            }
          ],
          practice: 'Open Google Drive, click "+ New", and click "Google Slides" to start your first slide show!',
          quickCheck: {
            question: 'What color is the Google Slides icon?',
            options: ['Yellow', 'Red', 'Black'],
            correctIndex: 0,
            correctFeedback: 'Awesome! Google Slides has a bright yellow icon.',
            hintFeedback: 'Look at the menu in the picture. Google Slides is the yellow one!'
          },
          helperTip: 'If a pop-up asks "Create in a shared folder?", click "Create and share" or "Create" so the student moves straight into the editor.'
        },
        {
          id: 'gs-4',
          title: 'Name Your Slide Show',
          level: 'starter',
          goal: 'Give your slide show a clear name so you can find it later.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'Untitled presentation',
            highlight: 'titleBox',
            tag: 'Click here to type name!',
            ariaLabel: 'Google Slides editor highlighting the Untitled presentation name box at the top left.'
          },
          visualCaption: 'Click where it says "Untitled presentation" in the top-left corner.',
          steps: [
            {
              text: 'Look at the top-left corner of Google Slides.',
              spoken: 'Step 1. Look at the top-left corner of Google Slides.'
            },
            {
              text: 'Click the box that says <span class="ui-chip">Untitled presentation</span>.',
              spoken: 'Step 2. Click the box that says Untitled presentation.'
            },
            {
              text: 'Type a short name for your show, like <strong>All About Dogs</strong>.',
              spoken: 'Step 3. Type a short name for your show, like All About Dogs.'
            },
            {
              text: 'Press the <kbd class="key-chip">Enter</kbd> key on your keyboard.',
              spoken: 'Step 4. Press the Enter key on your keyboard.'
            }
          ],
          practice: 'Click "Untitled presentation" in your slide show, type your favorite topic, and press Enter.',
          quickCheck: {
            question: 'Which key do you press after typing your slide show name?',
            options: ['Enter', 'Esc', 'Space'],
            correctIndex: 0,
            correctFeedback: 'Spot on! Pressing Enter locks in your new name.',
            hintFeedback: 'Try again! After typing a file name, press the big Enter key.'
          },
          helperTip: 'If the student clicks the box and nothing highlights, double-click or press Backspace to clear "Untitled presentation" before typing.'
        },
        {
          id: 'gs-5',
          title: 'Your Work Saves Automatically!',
          level: 'growing',
          goal: 'Check the cloud icon to see that Google Slides saves your work for you.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            highlight: 'cloudSave',
            tag: 'Saved!',
            ariaLabel: 'Google Slides top bar highlighting the cloud with a checkmark icon.'
          },
          visualCaption: 'The little cloud with a checkmark means your work is safely saved.',
          steps: [
            {
              text: 'You do NOT need to look for a Save button in Google Slides.',
              spoken: 'Step 1. You do not need to look for a Save button in Google Slides.'
            },
            {
              text: 'Every time you type or add a picture, Google saves it right away.',
              spoken: 'Step 2. Every time you type or add a picture, Google saves it right away.'
            },
            {
              text: 'Look at the top next to your title for the <span class="ui-chip">☁️✓ Saved to Drive</span> icon.',
              spoken: 'Step 3. Look at the top next to your title for the cloud checkmark icon.'
            }
          ],
          practice: 'Look next to your title in Google Slides and find the little cloud icon!',
          quickCheck: {
            question: 'Do you need to click a Save button in Google Slides?',
            options: ['No, it saves automatically!', 'Yes, every two minutes'],
            correctIndex: 0,
            correctFeedback: 'Yes! Google Slides saves your work automatically to Google Drive.',
            hintFeedback: 'Look at the cloud checkmark! Google Slides saves automatically for you.'
          },
          helperTip: 'Knowing their work won’t be lost reduces anxiety! Point out the "Saving..." -> "Saved to Drive" change right after they type one letter.'
        },
        {
          id: 'gs-6',
          title: 'Find Your Slide Show Again',
          level: 'growing',
          goal: 'Find and reopen a slide show you made earlier in Google Drive.',
          visual: {
            type: 'driveHome',
            highlight: 'recentNav',
            tag: 'Click Recent!',
            ariaLabel: 'Google Drive highlighting Recent in the left sidebar and All About Dogs in the list.'
          },
          visualCaption: 'Click Recent on the left, then double-click your slide show.',
          steps: [
            {
              text: 'Open Google Drive.',
              spoken: 'Step 1. Open Google Drive.'
            },
            {
              text: 'On the left side, click <span class="ui-chip">🕒 Recent</span>.',
              spoken: 'Step 2. On the left side, click Recent.'
            },
            {
              text: 'Look for your yellow slide show name in the list.',
              spoken: 'Step 3. Look for your yellow slide show name in the list.'
            },
            {
              text: 'Double-click (click two times fast) on your slide show to open it.',
              spoken: 'Step 4. Double-click, click two times fast, on your slide show to open it.'
            }
          ],
          practice: 'Go back to Google Drive, click "Recent", and double-click your slide show to open it again.',
          quickCheck: {
            question: 'How many times do you click a file in Google Drive to open it?',
            options: ['Two times fast (double-click)', 'Five times'],
            correctIndex: 0,
            correctFeedback: 'You got it! Double-clicking opens your slide show.',
            hintFeedback: 'One click only selects the file. Try two fast clicks (double-click)!'
          },
          helperTip: 'If double-clicking with a mouse or trackpad is tricky, show the student they can click the file once and press the Enter key to open it!'
        },
        {
          id: 'gs-7',
          title: 'Make a Folder for Your Slides',
          level: 'pro',
          goal: 'Create a folder in Google Drive to keep your slide shows neat.',
          visual: {
            type: 'driveHome',
            openMenu: 'newMenu',
            highlight: 'newFolderItem',
            tag: 'Click New folder!',
            ariaLabel: 'Google Drive + New menu highlighting New folder at the top.'
          },
          visualCaption: 'Click + New and choose New folder to make a home for your slide shows.',
          steps: [
            {
              text: 'In Google Drive, click <span class="ui-chip">+ New</span> in the top-left corner.',
              spoken: 'Step 1. In Google Drive, click plus New in the top-left corner.'
            },
            {
              text: 'Click <span class="ui-chip">📁 New folder</span> at the top of the list.',
              spoken: 'Step 2. Click New folder at the top of the list.'
            },
            {
              text: 'Type a name like <strong>My Slides</strong> and click <span class="ui-chip">Create</span>.',
              spoken: 'Step 3. Type a name like My Slides and click Create.'
            },
            {
              text: 'Now you can drag your slide show right onto that folder to keep it tidy!',
              spoken: 'Step 4. Now you can drag your slide show right onto that folder to keep it tidy!'
            }
          ],
          practice: 'Make a new folder in Google Drive named "My Slides"!',
          quickCheck: {
            question: 'Why do we make a folder in Google Drive?',
            options: ['To keep our slide shows neat and easy to find', 'To delete all our work'],
            correctIndex: 0,
            correctFeedback: 'Right! Folders help keep all your slide shows organized in one place.',
            hintFeedback: 'Think about a real paper folder at school—it keeps your work neat and easy to find!'
          },
          helperTip: 'Dragging files into folders can be tough with a trackpad. Show the right-click -> "Organize" -> "Move" menu as an easy alternative.'
        }
      ]
    },

    {
      id: 'slides-and-words',
      title: 'Slides & Words',
      icon: '✏️',
      color: '#15803D',
      softColor: '#ECFDF5',
      borderColor: '#86EFAC',
      description: 'Type titles, add new slides, and make your words easy to read.',
      lessons: [
        {
          id: 'sw-1',
          title: 'Type Your Title',
          level: 'starter',
          goal: 'Click the big box on Slide 1 and type your slide show title.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'titleBox',
            highlight: 'canvasTitle',
            tag: 'Click & type!',
            ariaLabel: 'Slide 1 canvas highlighting the Click to add title box.'
          },
          visualCaption: 'Click inside the big box that says "Click to add title" and start typing.',
          steps: [
            {
              text: 'Look at the middle of Slide 1.',
              spoken: 'Step 1. Look at the middle of Slide 1.'
            },
            {
              text: 'Click inside the big box that says <span class="ui-chip">Click to add title</span>.',
              spoken: 'Step 2. Click inside the big box that says Click to add title.'
            },
            {
              text: 'You will see a blinking line. Now type your title!',
              spoken: 'Step 3. You will see a blinking line. Now type your title!'
            },
            {
              text: 'Click anywhere outside the box when you are done.',
              spoken: 'Step 4. Click anywhere outside the box when you are done.'
            }
          ],
          practice: 'Click "Click to add title" on your first slide and type a big title!',
          quickCheck: {
            question: 'What do you see inside the box right before you start typing?',
            options: ['A blinking line', 'A green frog'],
            correctIndex: 0,
            correctFeedback: 'Yes! A blinking line means the computer is ready for you to type.',
            hintFeedback: 'When you click a text box, look for the small blinking line!'
          },
          helperTip: 'Remind the student they do not need to press Enter after typing a short title—clicking outside the box finishes typing.'
        },
        {
          id: 'sw-2',
          title: 'Add Your Name',
          level: 'starter',
          goal: 'Type your name in the smaller subtitle box under your title.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'subtitleBox',
            highlight: 'canvasSubtitle',
            tag: 'Type your name!',
            ariaLabel: 'Slide 1 showing title All About Space and the subtitle box below highlighted.'
          },
          visualCaption: 'Click the smaller box under your title and type "By" followed by your name.',
          steps: [
            {
              text: 'Look right under your big title on Slide 1.',
              spoken: 'Step 1. Look right under your big title on Slide 1.'
            },
            {
              text: 'Click the smaller box that says <span class="ui-chip">Click to add subtitle</span>.',
              spoken: 'Step 2. Click the smaller box that says Click to add subtitle.'
            },
            {
              text: 'Type <strong>By</strong> and then your name!',
              spoken: 'Step 3. Type By and then your name!'
            }
          ],
          practice: 'Click the subtitle box under your title and type "By [Your Name]"!',
          quickCheck: {
            question: 'Where does your name usually go on Slide 1?',
            options: ['In the smaller box under the title', 'In the Trash'],
            correctIndex: 0,
            correctFeedback: 'Great! Putting your name in the subtitle box tells everyone who made the show.',
            hintFeedback: 'Look right below the big title—the smaller subtitle box is made for your name!'
          },
          helperTip: 'Have the student practice using the Shift key for the capital letter at the start of their name.'
        },
        {
          id: 'sw-3',
          title: 'Add a New Slide',
          level: 'starter',
          goal: 'Add Slide 2 to your slide show using the plus button.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            highlight: 'newSlideBtn',
            tag: 'Click + for new slide!',
            slideCount: 2,
            ariaLabel: 'Google Slides toolbar highlighting the plus button on the left to add a new slide.'
          },
          visualCaption: 'Click the + button in the top-left toolbar to add a brand-new slide.',
          steps: [
            {
              text: 'Look at the toolbar near the top-left of your screen.',
              spoken: 'Step 1. Look at the toolbar near the top-left of your screen.'
            },
            {
              text: 'Click the <span class="ui-chip">➕</span> (New slide) button.',
              spoken: 'Step 2. Click the plus button for New slide.'
            },
            {
              text: 'Look on the left side! You now have Slide 1 and Slide 2.',
              spoken: 'Step 3. Look on the left side! You now have Slide 1 and Slide 2.'
            }
          ],
          practice: 'Click the + button in Google Slides to add Slide 2, then give Slide 2 a title!',
          quickCheck: {
            question: 'Which button adds a new slide to your show?',
            options: ['The + button', 'The Trash button'],
            correctIndex: 0,
            correctFeedback: 'Awesome! The + button adds a fresh new slide.',
            hintFeedback: 'Look at the top-left toolbar. The + sign adds one more slide!'
          },
          helperTip: 'If the student clicks + twice by accident, show them Slide 2 and Slide 3 on the left rail and let them know we will learn how to undo or delete soon.'
        },
        {
          id: 'sw-4',
          title: 'Pick a Slide Layout',
          level: 'growing',
          goal: 'Choose how boxes are arranged on a slide.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            highlight: 'layoutOption',
            openDropdown: 'layoutPicker',
            tag: 'Pick a layout!',
            slideCount: 2,
            ariaLabel: 'Layout menu open showing Title slide, Title and body, and Blank options.'
          },
          visualCaption: 'Click Layout in the toolbar to pick boxes that fit your words or pictures.',
          steps: [
            {
              text: 'Click the slide you want to change on the left.',
              spoken: 'Step 1. Click the slide you want to change on the left.'
            },
            {
              text: 'Click <span class="ui-chip">Layout</span> on the toolbar.',
              spoken: 'Step 2. Click Layout on the toolbar.'
            },
            {
              text: 'Look at the box pictures. Click <span class="ui-chip">Title and body</span> for words, or <span class="ui-chip">Blank</span> if you only want pictures.',
              spoken: 'Step 3. Look at the box pictures. Click Title and body for words, or Blank if you only want pictures.'
            }
          ],
          practice: 'Click "Layout" on Slide 2 and try two different layouts to see how the boxes change.',
          quickCheck: {
            question: 'Which layout has NO boxes at all, great for just pictures?',
            options: ['Blank', 'Title slide'],
            correctIndex: 0,
            correctFeedback: 'Yes! Blank gives you a clean empty slide for pictures.',
            hintFeedback: 'The word "Blank" means empty with no boxes.'
          },
          helperTip: 'Point out that "Title and two columns" is super helpful when putting words on one side and a picture on the other.'
        },
        {
          id: 'sw-5',
          title: 'Make Words Bigger or Smaller',
          level: 'growing',
          goal: 'Change the size of your words so everyone can read them easily.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'bigWords',
            highlight: 'fontSizeBtn',
            tag: 'Click + or -!',
            ariaLabel: 'Toolbar highlighting the font size minus and plus buttons with text highlighted on the slide.'
          },
          visualCaption: 'First highlight your words, then click + to make them bigger or - to make them smaller.',
          steps: [
            {
              text: 'Drag your mouse across the words you want to change so they turn blue.',
              spoken: 'Step 1. Drag your mouse across the words you want to change so they turn blue.'
            },
            {
              text: 'Look at the number in the toolbar with <span class="ui-chip">- 24 +</span>.',
              spoken: 'Step 2. Look at the number in the toolbar with minus and plus.'
            },
            {
              text: 'Click <span class="ui-chip">+</span> a few times to make the words bigger!',
              spoken: 'Step 3. Click plus a few times to make the words bigger!'
            },
            {
              text: 'Click <span class="ui-chip">-</span> if you want the words smaller.',
              spoken: 'Step 4. Click minus if you want the words smaller.'
            }
          ],
          practice: 'Highlight your title, click the + button next to the font size number, and watch your words grow!',
          quickCheck: {
            question: 'What do you need to do to your words BEFORE clicking + to make them bigger?',
            options: ['Highlight them first', 'Close your eyes'],
            correctIndex: 0,
            correctFeedback: 'Right! Highlighting tells Google Slides which words to change.',
            hintFeedback: 'Remember Step 1: drag over the words to highlight them in blue first!'
          },
          helperTip: 'Tip for easy highlighting: click inside the text box and press Ctrl+A (Windows/Chromebook) or Cmd+A (Mac) to highlight all the words in that box at once!'
        },
        {
          id: 'sw-6',
          title: 'Change Text Color and Bold',
          level: 'growing',
          goal: 'Make important words stand out with Bold and bright colors.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'boldColorWords',
            highlight: 'textColorBtn',
            tag: 'Pick a color!',
            ariaLabel: 'Toolbar highlighting B for Bold and underlined A for Text color.'
          },
          visualCaption: 'Click B to make words thicker, or click the underlined A to pick a text color.',
          steps: [
            {
              text: 'Highlight the words you want to change.',
              spoken: 'Step 1. Highlight the words you want to change.'
            },
            {
              text: 'Click <span class="ui-chip">B</span> on the toolbar to make the words thick and <strong>Bold</strong>.',
              spoken: 'Step 2. Click B on the toolbar to make the words thick and bold.'
            },
            {
              text: 'Click <span class="ui-chip"><u>A</u></span> (Text color) next to it.',
              spoken: 'Step 3. Click the underlined A for Text color next to it.'
            },
            {
              text: 'Click a dark, easy-to-read color like blue, green, or red!',
              spoken: 'Step 4. Click a dark, easy-to-read color like blue, green, or red!'
            }
          ],
          practice: 'Highlight a word on your slide, click B to make it bold, and change its color to blue or red!',
          quickCheck: {
            question: 'Which button makes your words thicker and easier to see?',
            options: ['B (Bold)', 'I (Italic)'],
            correctIndex: 0,
            correctFeedback: 'Great job! B stands for Bold and makes letters nice and thick.',
            hintFeedback: 'Look at the toolbar for the thick letter B!'
          },
          helperTip: 'Encourage high-contrast color choices (dark text on a light background, or light text on a dark background) so the words stay easy to read.'
        },
        {
          id: 'sw-7',
          title: 'Make a Bullet List',
          level: 'pro',
          goal: 'Turn short facts into a neat list with dots in front.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'bulletList',
            highlight: 'bulletBtn',
            tag: 'Bullet list!',
            ariaLabel: 'Slide showing three bulleted facts and the bulleted list button highlighted in the toolbar.'
          },
          visualCaption: 'Click the bulleted list button (dots and lines) to add neat dots to your facts.',
          steps: [
            {
              text: 'Click in a body text box on Slide 2.',
              spoken: 'Step 1. Click in a body text box on Slide 2.'
            },
            {
              text: 'Click the <span class="ui-chip">•≡</span> (Bulleted list) button on the toolbar.',
              spoken: 'Step 2. Click the Bulleted list button with dots and lines on the toolbar.'
            },
            {
              text: 'Type one short fact, then press <kbd class="key-chip">Enter</kbd>.',
              spoken: 'Step 3. Type one short fact, then press Enter.'
            },
            {
              text: 'A new dot pops up! Type one or two more short facts.',
              spoken: 'Step 4. A new dot pops up! Type one or two more short facts.'
            }
          ],
          practice: 'On Slide 2, click the bullet list button and type 3 short facts about your topic!',
          quickCheck: {
            question: 'What happens when you press Enter at the end of a bullet point?',
            options: ['A new dot pops up for the next fact', 'The whole slide disappears'],
            correctIndex: 0,
            correctFeedback: 'Yes! Pressing Enter automatically starts the next bullet dot.',
            hintFeedback: 'In a bullet list, pressing Enter starts the next line with a fresh dot!'
          },
          helperTip: 'If the bullet button is hidden because the browser window is narrow, look for the three dots "⋮ More" button on the right side of the toolbar.'
        }
      ]
    },

    {
      id: 'pictures-and-shapes',
      title: 'Pictures & Shapes',
      icon: '🖼️',
      color: '#6D28D9',
      softColor: '#F5F3FF',
      borderColor: '#C4B5FD',
      description: 'Add photos, move them, resize them cleanly, and draw fun shapes.',
      lessons: [
        {
          id: 'ps-1',
          title: 'Add a Picture From the Web',
          level: 'starter',
          goal: 'Search for a safe picture right inside Google Slides and put it on a slide.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            sidePanel: 'imageSearch',
            highlight: 'webSearchInput',
            tag: 'Type what you want!',
            ariaLabel: 'Google Slides with the Search the web side panel open showing puppy pictures.'
          },
          visualCaption: 'Click the picture icon, pick Search the web, type one word, and click Insert.',
          steps: [
            {
              text: 'Click the <span class="ui-chip">🖼️ Insert image</span> button on the toolbar.',
              spoken: 'Step 1. Click the Insert image picture button on the toolbar.'
            },
            {
              text: 'Click <span class="ui-chip">🔍 Search the web</span>.',
              spoken: 'Step 2. Click Search the web.'
            },
            {
              text: 'In the box on the right, type what you want (like <strong>puppy</strong>) and press <kbd class="key-chip">Enter</kbd>.',
              spoken: 'Step 3. In the box on the right, type what you want, like puppy, and press Enter.'
            },
            {
              text: 'Click a picture you like, then click <span class="ui-chip">Insert</span> at the bottom.',
              spoken: 'Step 4. Click a picture you like, then click Insert at the bottom.'
            }
          ],
          practice: 'Search the web inside Google Slides and add 1 fun picture to Slide 2!',
          quickCheck: {
            question: 'Where do you click after picking a picture from web search?',
            options: ['Insert', 'Trash'],
            correctIndex: 0,
            correctFeedback: 'Awesome! Clicking Insert puts the picture right onto your slide.',
            hintFeedback: 'Look at the bottom of the picture search panel—click the blue Insert button!'
          },
          helperTip: 'Google’s built-in "Search the web" only shows safe, reusable images, so the student doesn’t need to open another tab to download files.'
        },
        {
          id: 'ps-2',
          title: 'Add Your Own Photo',
          level: 'starter',
          goal: 'Put a photo saved on your computer or Chromebook onto a slide.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            openDropdown: 'imageUpload',
            highlight: 'uploadComputer',
            tag: 'Click Upload!',
            ariaLabel: 'Insert image dropdown highlighting Upload from computer.'
          },
          visualCaption: 'Click the picture icon and choose Upload from computer.',
          steps: [
            {
              text: 'Click the <span class="ui-chip">🖼️ Insert image</span> button on the toolbar.',
              spoken: 'Step 1. Click the Insert image button on the toolbar.'
            },
            {
              text: 'Click <span class="ui-chip">💻 Upload from computer</span>.',
              spoken: 'Step 2. Click Upload from computer.'
            },
            {
              text: 'Find your photo in the window that pops up and click it.',
              spoken: 'Step 3. Find your photo in the window that pops up and click it.'
            },
            {
              text: 'Click <span class="ui-chip">Open</span> to place your photo on the slide.',
              spoken: 'Step 4. Click Open to place your photo on the slide.'
            }
          ],
          practice: 'If you have a photo on your device, try uploading it onto a slide!',
          quickCheck: {
            question: 'Which choice lets you pick a photo saved on your computer?',
            options: ['Upload from computer', 'Search the web'],
            correctIndex: 0,
            correctFeedback: 'Yes! Upload from computer opens photos saved on your device.',
            hintFeedback: 'Look for the word "computer" in the list: Upload from computer!'
          },
          helperTip: 'Place 2–3 fun sample photos in the student’s Downloads or Pictures folder ahead of time so they are easy to spot.'
        },
        {
          id: 'ps-3',
          title: 'Move a Picture',
          level: 'starter',
          goal: 'Drag a picture to a new spot on your slide.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'movePicture',
            highlight: 'pictureCenter',
            tag: 'Drag middle!',
            ariaLabel: 'Slide showing a dog picture being dragged from the middle to an empty spot on the right.'
          },
          visualCaption: 'Click the middle of your picture, hold down, and drag it to a new spot.',
          steps: [
            {
              text: 'Put your arrow right in the <strong>middle</strong> of the picture.',
              spoken: 'Step 1. Put your arrow right in the middle of the picture.'
            },
            {
              text: 'Press and hold the mouse button down.',
              spoken: 'Step 2. Press and hold the mouse button down.'
            },
            {
              text: 'Slide the picture to a blank spot on your slide.',
              spoken: 'Step 3. Slide the picture to a blank spot on your slide.'
            },
            {
              text: 'Let go of the button when it is in a good spot!',
              spoken: 'Step 4. Let go of the button when it is in a good spot!'
            }
          ],
          practice: 'Drag your picture to the right side of your slide so it does not cover your words!',
          quickCheck: {
            question: 'Where should you grab a picture to move it?',
            options: ['In the middle of the picture', 'On the tiny corner square'],
            correctIndex: 0,
            correctFeedback: 'Great! Grabbing the middle moves the whole picture without squishing it.',
            hintFeedback: 'Grabbing a corner changes the size. Grab the middle to move the picture!'
          },
          helperTip: 'If dragging is physically tricky, show the student they can click the picture once and tap the Arrow keys (← ↑ → ↓) on the keyboard to nudge it!'
        },
        {
          id: 'ps-4',
          title: 'Make a Picture Bigger or Smaller',
          level: 'growing',
          goal: 'Resize a picture using a corner square so it does not get squished.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'resizeCorner',
            highlight: 'cornerHandle',
            tag: 'Drag a corner!',
            ariaLabel: 'Picture with four blue corner squares, with the top-right corner square highlighted.'
          },
          visualCaption: 'Always drag one of the four CORNER blue squares so your picture stays neat.',
          steps: [
            {
              text: 'Click your picture once so you see blue squares around the edges.',
              spoken: 'Step 1. Click your picture once so you see blue squares around the edges.'
            },
            {
              text: 'Put your arrow on a <strong>corner</strong> blue square.',
              spoken: 'Step 2. Put your arrow on a corner blue square.'
            },
            {
              text: 'Drag <strong>out</strong> to make the picture bigger, or drag <strong>in</strong> to make it smaller.',
              spoken: 'Step 3. Drag out to make the picture bigger, or drag in to make it smaller.'
            },
            {
              text: 'Remember: skip the middle side squares so your picture never looks squished!',
              spoken: 'Step 4. Remember: skip the middle side squares so your picture never looks squished!'
            }
          ],
          practice: 'Click your picture, grab a corner square, and make the picture just the right size.',
          quickCheck: {
            question: 'Which blue square keeps your picture from looking squished?',
            options: ['A corner square', 'A middle side square'],
            correctIndex: 0,
            correctFeedback: 'Yes! Dragging a corner square keeps your picture looking great.',
            hintFeedback: 'Always pick a corner square so your picture keeps its natural shape!'
          },
          helperTip: 'Use a quick rule of thumb: "Corners keep it cute!" If the student accidentally squishes a photo, remind them about the Undo button.'
        },
        {
          id: 'ps-5',
          title: 'Add a Fun Shape',
          level: 'growing',
          goal: 'Draw a circle, star, or arrow on your slide.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            openDropdown: 'shapePicker',
            highlight: 'shapeChoice',
            tag: 'Pick a shape!',
            ariaLabel: 'Toolbar Shape icon menu open showing Star, Circle, and Heart.'
          },
          visualCaption: 'Click the Shape icon (circle + square), pick a shape, then drag across the slide.',
          steps: [
            {
              text: 'Click the <span class="ui-chip">◯ Shape</span> button on the toolbar.',
              spoken: 'Step 1. Click the Shape button on the toolbar.'
            },
            {
              text: 'Point to <span class="ui-chip">Shapes</span> and click a shape you like, like a star or heart.',
              spoken: 'Step 2. Point to Shapes and click a shape you like, like a star or heart.'
            },
            {
              text: 'Click on an empty spot on your slide and drag to draw the shape!',
              spoken: 'Step 3. Click on an empty spot on your slide and drag to draw the shape!'
            }
          ],
          practice: 'Add a star or heart shape to one of your slides!',
          quickCheck: {
            question: 'What do you do on the slide after picking a shape?',
            options: ['Click and drag to draw it', 'Wait ten minutes'],
            correctIndex: 0,
            correctFeedback: 'Nice work! Clicking and dragging draws your shape right onto the slide.',
            hintFeedback: 'After you choose a shape, click on the slide and drag your mouse to draw it!'
          },
          helperTip: 'Tell the student they can also double-click inside any shape and type words right inside it—like a fun badge!'
        },
        {
          id: 'ps-6',
          title: 'Color Your Shape',
          level: 'growing',
          goal: 'Fill your shape with your favorite color using the paint bucket.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'shapeColored',
            highlight: 'fillBtn',
            tag: 'Paint bucket!',
            ariaLabel: 'Toolbar highlighting the Fill color paint bucket next to a purple star badge.'
          },
          visualCaption: 'Click your shape, then click the paint bucket icon to pick a fill color.',
          steps: [
            {
              text: 'Click your shape once so it has blue lines around it.',
              spoken: 'Step 1. Click your shape once so it has blue lines around it.'
            },
            {
              text: 'Click the <span class="ui-chip">🪣 Fill color</span> paint bucket on the toolbar.',
              spoken: 'Step 2. Click the Fill color paint bucket on the toolbar.'
            },
            {
              text: 'Click any bright color circle you like!',
              spoken: 'Step 3. Click any bright color circle you like!'
            }
          ],
          practice: 'Click your star or heart shape and use the paint bucket to color it purple, green, or gold!',
          quickCheck: {
            question: 'Which icon changes the inside color of a shape?',
            options: ['The paint bucket', 'The magnifying glass'],
            correctIndex: 0,
            correctFeedback: 'Spot on! The paint bucket fills your shape with color.',
            hintFeedback: 'Think about painting! Look for the paint bucket icon on the toolbar.'
          },
          helperTip: 'Remind the student to click the shape FIRST; if nothing is selected, the paint bucket icon hides from the toolbar.'
        },
        {
          id: 'ps-7',
          title: 'Add a Text Box Anywhere',
          level: 'pro',
          goal: 'Create a new box for words next to a picture.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'freeTextBox',
            highlight: 'textBoxBtn',
            tag: 'Click [T]!',
            ariaLabel: 'Toolbar highlighting the Text box [T] button with a picture and caption box on the slide.'
          },
          visualCaption: 'Click the [T] button, drag a box on your slide, and type a caption.',
          steps: [
            {
              text: 'Click the <span class="ui-chip">[T] Text box</span> button on the toolbar.',
              spoken: 'Step 1. Click the T Text box button on the toolbar.'
            },
            {
              text: 'Click on your slide next to a picture and drag to draw a box.',
              spoken: 'Step 2. Click on your slide next to a picture and drag to draw a box.'
            },
            {
              text: 'Type a short caption, like <strong>This is my puppy!</strong>',
              spoken: 'Step 3. Type a short caption, like This is my puppy!'
            }
          ],
          practice: 'Use the [T] Text box button to write a short caption next to your picture!',
          quickCheck: {
            question: 'What letter is inside the Text box button?',
            options: ['T', 'Z'],
            correctIndex: 0,
            correctFeedback: 'Yes! T stands for Text box.',
            hintFeedback: 'Look at the toolbar for the box with the letter T inside!'
          },
          helperTip: 'If the student draws a super tiny text box by clicking once, tell them to just start typing—the box automatically grows taller as they type!'
        }
      ]
    },

    {
      id: 'make-it-look-great',
      title: 'Make It Look Great',
      icon: '🎨',
      color: '#C2410C',
      softColor: '#FFF7ED',
      borderColor: '#FDBA74',
      description: 'Use Undo, pick colorful themes, add borders, and organize your slides.',
      lessons: [
        {
          id: 'lg-1',
          title: 'Fix Mistakes With Undo',
          level: 'starter',
          goal: 'Use the Undo arrow to go back one step if something goes wrong.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            highlight: 'undoBtn',
            tag: 'Magic Undo!',
            ariaLabel: 'Toolbar highlighting the curved left-pointing Undo arrow.'
          },
          visualCaption: 'Made a mistake? Click the left-pointing Undo arrow right away!',
          steps: [
            {
              text: 'Do not worry if you delete something or move it by accident!',
              spoken: 'Step 1. Do not worry if you delete something or move it by accident!'
            },
            {
              text: 'Look at the far left of the toolbar for the curved arrow <span class="ui-chip">↩️ Undo</span>.',
              spoken: 'Step 2. Look at the far left of the toolbar for the curved Undo arrow.'
            },
            {
              text: 'Click <span class="ui-chip">↩️ Undo</span> once to bring everything back how it was!',
              spoken: 'Step 3. Click Undo once to bring everything back how it was!'
            }
          ],
          practice: 'Move a picture on purpose, then click the Undo arrow to put it right back!',
          quickCheck: {
            question: 'What does the Undo button do?',
            options: ['Fixes your last mistake and goes back one step', 'Turns off the computer'],
            correctIndex: 0,
            correctFeedback: 'Yes! Undo is like a magic rewind button for mistakes.',
            hintFeedback: 'Undo rewinds your last action so mistakes are super easy to fix!'
          },
          helperTip: 'Practicing Undo on purpose builds huge confidence! Once students know Undo works, they feel much braver trying new buttons.'
        },
        {
          id: 'lg-2',
          title: 'Pick a Pretty Theme',
          level: 'starter',
          goal: 'Give all your slides matching colors and styles in one click.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            sidePanel: 'themes',
            highlight: 'themePick',
            tag: 'Pick a style!',
            canvasBg: '#1E293B',
            canvasTextColor: '#FFFFFF',
            ariaLabel: 'Themes panel open on the right showing Dark Blue, Sunny Yellow, and Forest Green styles.'
          },
          visualCaption: 'Click Theme on the toolbar and click a style card on the right.',
          steps: [
            {
              text: 'Click <span class="ui-chip">Theme</span> on the toolbar.',
              spoken: 'Step 1. Click Theme on the toolbar.'
            },
            {
              text: 'A list of colorful styles opens on the right side.',
              spoken: 'Step 2. A list of colorful styles opens on the right side.'
            },
            {
              text: 'Click different theme cards to try them out until you find your favorite!',
              spoken: 'Step 3. Click different theme cards to try them out until you find your favorite!'
            },
            {
              text: 'Click the <span class="ui-chip">✕</span> on the Themes box when you are happy.',
              spoken: 'Step 4. Click the X on the Themes box when you are happy.'
            }
          ],
          practice: 'Click "Theme" and test 2 or 3 different looks for your slide show!',
          quickCheck: {
            question: 'What does a Theme change?',
            options: ['The colors and style of all your slides at once', 'Your internet password'],
            correctIndex: 0,
            correctFeedback: 'Awesome! A Theme dresses up your whole slide show with one click.',
            hintFeedback: 'Themes give all your slides matching colors and fonts right away!'
          },
          helperTip: 'Encourage the student to pick a clean theme with big, readable letters rather than very busy patterns.'
        },
        {
          id: 'lg-3',
          title: 'Change the Background Color',
          level: 'growing',
          goal: 'Paint one slide with your own favorite background color.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            sidePanel: 'background',
            highlight: 'bgColorPick',
            tag: 'Pick a color!',
            canvasBg: '#DBEAFE',
            ariaLabel: 'Background side panel open with soft blue, yellow, and green color circles highlighted.'
          },
          visualCaption: 'Click Background, click the Color circle, pick a soft color, and click Done.',
          steps: [
            {
              text: 'Click <span class="ui-chip">Background</span> on the toolbar.',
              spoken: 'Step 1. Click Background on the toolbar.'
            },
            {
              text: 'Click the circle next to <span class="ui-chip">Color</span>.',
              spoken: 'Step 2. Click the circle next to Color.'
            },
            {
              text: 'Pick a light, cheerful color like sky blue or soft yellow.',
              spoken: 'Step 3. Pick a light, cheerful color like sky blue or soft yellow.'
            },
            {
              text: 'Click <span class="ui-chip">Done</span>.',
              spoken: 'Step 4. Click Done.'
            }
          ],
          practice: 'Give Slide 2 a light sky-blue or sunny-yellow background color!',
          quickCheck: {
            question: 'Which kind of background color makes black words easiest to read?',
            options: ['A light color like sky blue or soft yellow', 'Pure black'],
            correctIndex: 0,
            correctFeedback: 'Right! Dark words look crisp and clear on a light background.',
            hintFeedback: 'Black words disappear on black! Pick a light color so your words pop.'
          },
          helperTip: 'If the student wants all slides to have that background color, point out the "Add to theme" button right above "Done".'
        },
        {
          id: 'lg-4',
          title: 'Put a Frame Around a Picture',
          level: 'growing',
          goal: 'Add a colorful border around a picture so it looks like a framed photo.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'pictureBorder',
            highlight: 'borderBtn',
            tag: 'Border color!',
            ariaLabel: 'Toolbar highlighting the Border color pencil icon with an orange-framed sunflower picture.'
          },
          visualCaption: 'Click your picture, then click Border color (the pencil) to add a frame.',
          steps: [
            {
              text: 'Click your picture once so you see the blue outline.',
              spoken: 'Step 1. Click your picture once so you see the blue outline.'
            },
            {
              text: 'Click the <span class="ui-chip">✏️ Border color</span> icon on the toolbar and pick a color.',
              spoken: 'Step 2. Click the Border color pencil icon on the toolbar and pick a color.'
            },
            {
              text: 'Click the <span class="ui-chip">≡ Border weight</span> icon right next to it and pick <strong>4 px</strong> or <strong>8 px</strong> so the frame is nice and thick!',
              spoken: 'Step 3. Click Border weight right next to it and pick 4 or 8 px so the frame is nice and thick!'
            }
          ],
          practice: 'Put a thick colorful frame around one of your pictures!',
          quickCheck: {
            question: 'Which button makes your picture frame thicker and easier to see?',
            options: ['Border weight', 'Undo'],
            correctIndex: 0,
            correctFeedback: 'Great! Border weight makes the frame thin or thick.',
            hintFeedback: 'Look right next to Border color for "Border weight" (stacked lines)!'
          },
          helperTip: 'Remind the student to click the picture first, otherwise the border tools will stay hidden.'
        },
        {
          id: 'lg-5',
          title: 'Change the Order of Your Slides',
          level: 'pro',
          goal: 'Move a slide up or down in the list on the left.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            highlight: 'thumb2',
            tag: 'Drag up or down!',
            slideCount: 3,
            ariaLabel: 'Left slide rail highlighting Slide 2 thumbnail.'
          },
          visualCaption: 'On the left side, drag a small slide card up or down to change its place.',
          steps: [
            {
              text: 'Look at the small slide pictures on the left side of your screen.',
              spoken: 'Step 1. Look at the small slide pictures on the left side of your screen.'
            },
            {
              text: 'Click and hold the slide you want to move.',
              spoken: 'Step 2. Click and hold the slide you want to move.'
            },
            {
              text: 'Drag it up or down until you see an orange line where you want it.',
              spoken: 'Step 3. Drag it up or down until you see an orange line where you want it.'
            },
            {
              text: 'Let go! Your slides are now in the new order.',
              spoken: 'Step 4. Let go! Your slides are now in the new order.'
            }
          ],
          practice: 'Try dragging Slide 3 above Slide 2, then drag it back if you liked it at the end.',
          quickCheck: {
            question: 'Where do you drag slide cards to put them in a new order?',
            options: ['In the list on the left side', 'In the Trash'],
            correctIndex: 0,
            correctFeedback: 'Yes! You reorder slides in the small list on the left side.',
            hintFeedback: 'Look at the row of small slide pictures on the left side of Google Slides!'
          },
          helperTip: 'Alternative without dragging: click a slide on the left, then press Ctrl+Up or Ctrl+Down (Cmd+Up / Cmd+Down on Mac) to move it!'
        },
        {
          id: 'lg-6',
          title: 'Delete an Extra Slide',
          level: 'pro',
          goal: 'Remove an empty or extra slide you do not need.',
          visual: {
            type: 'keyboard',
            keys: ['Delete / Backspace'],
            tag: 'Press Delete!',
            resultText: 'Removes the slide you clicked on the left!',
            ariaLabel: 'Keyboard showing the Delete or Backspace key highlighted to remove a selected slide.'
          },
          visualCaption: 'Click the extra slide on the left side, then press Delete or Backspace on your keyboard.',
          steps: [
            {
              text: 'On the left side, click the extra slide you want to remove.',
              spoken: 'Step 1. On the left side, click the extra slide you want to remove.'
            },
            {
              text: 'Make sure it has an orange box around it.',
              spoken: 'Step 2. Make sure it has an orange box around it.'
            },
            {
              text: 'Press the <kbd class="key-chip">Delete</kbd> or <kbd class="key-chip">Backspace</kbd> key on your keyboard.',
              spoken: 'Step 3. Press the Delete or Backspace key on your keyboard.'
            },
            {
              text: 'Deleted the wrong one? Click <span class="ui-chip">↩️ Undo</span> right away!',
              spoken: 'Step 4. Deleted the wrong one? Click Undo right away!'
            }
          ],
          practice: 'Make a blank extra slide with +, then practice deleting it with Delete or Backspace!',
          quickCheck: {
            question: 'What can you click if you delete a slide by accident?',
            options: ['Undo', 'Slideshow'],
            correctIndex: 0,
            correctFeedback: 'Spot on! Undo brings a deleted slide right back.',
            hintFeedback: 'Remember our magic rewind button: Undo!'
          },
          helperTip: 'Make sure the student clicks the slide thumbnail on the left (not inside a text box on the big slide), so Delete removes the slide instead of just a letter.'
        }
      ]
    },

    {
      id: 'cool-extras',
      title: 'Cool Extras',
      icon: '✨',
      color: '#0F766E',
      softColor: '#F0FDFA',
      borderColor: '#5EEAD4',
      description: 'Add gentle slide motion, videos, links, tables, and speaker notes.',
      lessons: [
        {
          id: 'ce-1',
          title: 'Add a Slide Transition',
          level: 'starter',
          goal: 'Make slides fade or slide smoothly from one page to the next.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            sidePanel: 'motion',
            highlight: 'motionPick',
            tag: 'Pick Fade or Slide!',
            ariaLabel: 'Motion panel open on the right with Slide transition dropdown set to Fade.'
          },
          visualCaption: 'Click Transition on the toolbar, pick Fade or Slide from right, and click Play.',
          steps: [
            {
              text: 'Click <span class="ui-chip">Transition</span> on the toolbar.',
              spoken: 'Step 1. Click Transition on the toolbar.'
            },
            {
              text: 'In the Motion box on the right, click <span class="ui-chip">None ▾</span>.',
              spoken: 'Step 2. In the Motion box on the right, click None.'
            },
            {
              text: 'Pick a smooth move like <span class="ui-chip">Fade</span> or <span class="ui-chip">Slide from right</span>.',
              spoken: 'Step 3. Pick a smooth move like Fade or Slide from right.'
            },
            {
              text: 'Click <span class="ui-chip">▶ Play</span> to preview it, or <span class="ui-chip">Apply to all slides</span>!',
              spoken: 'Step 4. Click Play to preview it, or Apply to all slides!'
            }
          ],
          practice: 'Add a "Fade" transition to your slide show and click Play to watch it!',
          quickCheck: {
            question: 'What does a Slide Transition do?',
            options: ['Adds smooth motion between slides', 'Prints your slide show'],
            correctIndex: 0,
            correctFeedback: 'Yes! Transitions make your slides move smoothly from one to the next.',
            hintFeedback: 'Transition means how one slide smoothly changes to the next slide!'
          },
          helperTip: 'Recommend gentle transitions like "Fade" or "Dissolve" instead of "Flip" or "Cube", which can feel dizzying.'
        },
        {
          id: 'ce-2',
          title: 'Make a Picture Pop In',
          level: 'growing',
          goal: 'Make a picture appear when you click during your slide show.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            openDropdown: 'insertAnimation',
            highlight: 'animationMenu',
            tag: 'Click Animation!',
            ariaLabel: 'Insert menu open highlighting Animation.'
          },
          visualCaption: 'Click your picture first, then click Insert → Animation.',
          steps: [
            {
              text: 'Click the picture you want to pop in.',
              spoken: 'Step 1. Click the picture you want to pop in.'
            },
            {
              text: 'At the top menu, click <span class="ui-chip">Insert</span>, then click <span class="ui-chip">✨ Animation</span>.',
              spoken: 'Step 2. At the top menu, click Insert, then click Animation.'
            },
            {
              text: 'Choose <span class="ui-chip">Appear</span> or <span class="ui-chip">Fly in from bottom</span>.',
              spoken: 'Step 3. Choose Appear or Fly in from bottom.'
            },
            {
              text: 'Click <span class="ui-chip">▶ Play</span> on the right to see your picture pop in!',
              spoken: 'Step 4. Click Play on the right to see your picture pop in!'
            }
          ],
          practice: 'Click a picture on Slide 2, open Insert → Animation, and make it Appear!',
          quickCheck: {
            question: 'What should you click BEFORE clicking Insert → Animation?',
            options: ['The picture you want to animate', 'The Share button'],
            correctIndex: 0,
            correctFeedback: 'Right! Clicking the picture first tells Google Slides which picture will pop in.',
            hintFeedback: 'Always click the picture first so Google Slides knows what to animate!'
          },
          helperTip: 'Keep it to 1 animated item per slide so the student doesn’t have to click many times while presenting.'
        },
        {
          id: 'ce-3',
          title: 'Add a YouTube Video',
          level: 'growing',
          goal: 'Put a short, fun video right onto your slide.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            openDropdown: 'insertVideo',
            highlight: 'videoMenu',
            canvas: 'videoEmbed',
            tag: 'Click Video!',
            ariaLabel: 'Insert menu highlighting Video and a YouTube video box on the slide.'
          },
          visualCaption: 'Click Insert → Video, search for a video, click it, and click Insert.',
          steps: [
            {
              text: 'Click <span class="ui-chip">Insert</span> in the top menu.',
              spoken: 'Step 1. Click Insert in the top menu.'
            },
            {
              text: 'Click <span class="ui-chip">▶️ Video</span>.',
              spoken: 'Step 2. Click Video.'
            },
            {
              text: 'Search for a short video (with your helper’s okay), then click the video you want.',
              spoken: 'Step 3. Search for a short video with your helper, then click the video you want.'
            },
            {
              text: 'Click <span class="ui-chip">Insert</span> at the bottom!',
              spoken: 'Step 4. Click Insert at the bottom!'
            }
          ],
          practice: 'Ask your helper to pick a short 30-second animal or nature video with you and add it to a slide!',
          quickCheck: {
            question: 'Which top menu lets you add a video to a slide?',
            options: ['Insert', 'Undo'],
            correctIndex: 0,
            correctFeedback: 'Awesome! Anytime you want to put something new on a slide, look under Insert.',
            hintFeedback: 'Think of the word "put in"—that is the Insert menu!'
          },
          helperTip: 'School accounts sometimes restrict YouTube search. If search is turned off, paste a teacher-approved YouTube URL into the URL tab instead.'
        },
        {
          id: 'ce-4',
          title: 'Add a Website Link',
          level: 'growing',
          goal: 'Turn words on a slide into a clickable blue link.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            canvas: 'linkWord',
            highlight: 'linkBtn',
            tag: 'Click Link!',
            ariaLabel: 'Toolbar highlighting the chain Link icon with underlined blue link words on the slide.'
          },
          visualCaption: 'Highlight your words, click the chain Link icon, paste the web address, and click Apply.',
          steps: [
            {
              text: 'Highlight the words you want people to click.',
              spoken: 'Step 1. Highlight the words you want people to click.'
            },
            {
              text: 'Click the <span class="ui-chip">🔗 Insert link</span> chain icon on the toolbar.',
              spoken: 'Step 2. Click the Insert link chain icon on the toolbar.'
            },
            {
              text: 'Type or paste the website address (like <strong>kids.nationalgeographic.com</strong>).',
              spoken: 'Step 3. Type or paste the website address.'
            },
            {
              text: 'Click <span class="ui-chip">Apply</span>. Your words turn blue and underlined!',
              spoken: 'Step 4. Click Apply. Your words turn blue and underlined!'
            }
          ],
          practice: 'Highlight a word on your slide and link it to a fun kid-friendly website!',
          quickCheck: {
            question: 'What does the Link button look like?',
            options: ['Two chain links 🔗', 'A coffee cup'],
            correctIndex: 0,
            correctFeedback: 'Yes! Two chain links stand for a web link.',
            hintFeedback: 'Look at the toolbar for the little chain link icon!'
          },
          helperTip: 'Help the student copy a clean URL from another tab with Ctrl+C (Cmd+C) and paste it into the link box with Ctrl+V (Cmd+V).'
        },
        {
          id: 'ce-5',
          title: 'Add a Simple Table',
          level: 'pro',
          goal: 'Put matching words into neat boxes using a table.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            openDropdown: 'insertTable',
            highlight: 'tableMenu',
            canvas: 'tableGrid',
            tag: 'Click Table!',
            ariaLabel: 'Insert menu highlighting Table and a neat 2 by 3 table on the slide.'
          },
          visualCaption: 'Click Insert → Table, choose 2 boxes wide and 3 boxes tall, and type in each box.',
          steps: [
            {
              text: 'Click <span class="ui-chip">Insert</span> in the top menu, then point to <span class="ui-chip">▦ Table</span>.',
              spoken: 'Step 1. Click Insert in the top menu, then point to Table.'
            },
            {
              text: 'Move your arrow over the small grid to light up <strong>2 × 3</strong> boxes and click.',
              spoken: 'Step 2. Move your arrow over the small grid to light up 2 by 3 boxes and click.'
            },
            {
              text: 'Click inside each box to type, like <strong>Animal</strong> on the left and <strong>Food</strong> on the right.',
              spoken: 'Step 3. Click inside each box to type, like Animal on the left and Food on the right.'
            }
          ],
          practice: 'Add a small 2×3 table to a slide and type two animals and their favorite foods!',
          quickCheck: {
            question: 'Why is a table helpful on a slide?',
            options: ['It lines up matching facts in neat boxes', 'It plays loud music'],
            correctIndex: 0,
            correctFeedback: 'Great! Tables keep matching lists super neat and easy to read.',
            hintFeedback: 'Look at the Animal and Food table above—it lines up matching words neatly!'
          },
          helperTip: 'Keep tables very small (2 columns, 3 rows) so the boxes stay wide and easy for the student to click inside.'
        },
        {
          id: 'ce-6',
          title: 'Add Speaker Notes',
          level: 'pro',
          goal: 'Write a secret helper note at the bottom to remind yourself what to say.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            highlight: 'speakerNotes',
            notesExample: 'Smile and say hello!',
            tag: 'Type notes here!',
            ariaLabel: 'Bottom of Google Slides highlighting the Click to add speaker notes bar.'
          },
          visualCaption: 'Click the box at the very bottom that says "Click to add speaker notes".',
          steps: [
            {
              text: 'Look at the very bottom of the Google Slides screen.',
              spoken: 'Step 1. Look at the very bottom of the Google Slides screen.'
            },
            {
              text: 'Click inside <span class="ui-chip">📝 Click to add speaker notes</span>.',
              spoken: 'Step 2. Click inside Click to add speaker notes.'
            },
            {
              text: 'Type a short helper note for yourself, like <strong>Smile and say hello!</strong>',
              spoken: 'Step 3. Type a short helper note for yourself, like Smile and say hello!'
            }
          ],
          practice: 'Click the speaker notes bar at the bottom of Slide 1 and write one short sentence to say out loud!',
          quickCheck: {
            question: 'Where do you find Speaker Notes in Google Slides?',
            options: ['At the very bottom of the screen', 'In the top-right Share button'],
            correctIndex: 0,
            correctFeedback: 'You got it! Speaker notes sit right at the bottom under your slide.',
            hintFeedback: 'Look under the big slide at the very bottom of the window!'
          },
          helperTip: 'Speaker notes are great for short verbal cues ("Pause and point to the puppy!") and stay hidden during normal full-screen slideshows unless Presenter View is opened.'
        }
      ]
    },

    {
      id: 'present-and-share',
      title: 'Present & Share',
      icon: '🎬',
      color: '#BE123C',
      softColor: '#FFF1F2',
      borderColor: '#FDA4AF',
      description: 'Play your slide show big on the screen, share it, and save a PDF.',
      lessons: [
        {
          id: 'pr-1',
          title: 'Watch Your Slide Show Full Screen',
          level: 'starter',
          goal: 'Play your finished slide show big across the whole screen.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            highlight: 'slideshowBtn',
            tag: 'Click Slideshow!',
            ariaLabel: 'Top-right of Google Slides highlighting the Slideshow play button.'
          },
          visualCaption: 'Click Slide 1 first, then click the Slideshow button in the top-right corner.',
          steps: [
            {
              text: 'Click <strong>Slide 1</strong> on the left so your show starts at the beginning.',
              spoken: 'Step 1. Click Slide 1 on the left so your show starts at the beginning.'
            },
            {
              text: 'Look in the top-right corner of Google Slides.',
              spoken: 'Step 2. Look in the top-right corner of Google Slides.'
            },
            {
              text: 'Click the <span class="ui-chip">▶ Slideshow</span> button.',
              spoken: 'Step 3. Click the Slideshow button.'
            },
            {
              text: 'Hooray! Your slide now fills the whole screen!',
              spoken: 'Step 4. Hooray! Your slide now fills the whole screen!'
            }
          ],
          practice: 'Click Slide 1, then click "Slideshow" in the top-right corner to see your slides big!',
          quickCheck: {
            question: 'Which slide should you click before starting your Slideshow?',
            options: ['Slide 1', 'The last slide'],
            correctIndex: 0,
            correctFeedback: 'Yes! Starting on Slide 1 plays your whole show from the cover.',
            hintFeedback: 'Start at the very beginning by clicking Slide 1!'
          },
          helperTip: 'Make sure the student clicks the "Slideshow" button itself rather than the tiny arrow next to it.'
        },
        {
          id: 'pr-2',
          title: 'Move to the Next Slide',
          level: 'starter',
          goal: 'Flip from one slide to the next while presenting full screen.',
          visual: {
            type: 'fullscreenView',
            highlight: 'nextControl',
            ariaLabel: 'Full screen slide show highlighting the next arrow controls and arrow key tip.'
          },
          visualCaption: 'Press the Right Arrow key (→), Space bar, or click the screen to go to the next slide.',
          steps: [
            {
              text: 'While watching full screen, press the <kbd class="key-chip">→</kbd> (Right Arrow) key or the <kbd class="key-chip">Space</kbd> bar.',
              spoken: 'Step 1. While watching full screen, press the Right Arrow key or the Space bar.'
            },
            {
              text: 'You can also just click anywhere on the big slide!',
              spoken: 'Step 2. You can also just click anywhere on the big slide!'
            },
            {
              text: 'Need to go back one slide? Press the <kbd class="key-chip">←</kbd> (Left Arrow) key.',
              spoken: 'Step 3. Need to go back one slide? Press the Left Arrow key.'
            }
          ],
          practice: 'Play your slide show and practice flipping forward with the Right Arrow key and back with the Left Arrow key!',
          quickCheck: {
            question: 'Which arrow key moves forward to the NEXT slide?',
            options: ['Right Arrow →', 'Up Arrow ↑'],
            correctIndex: 0,
            correctFeedback: 'Spot on! Right Arrow moves forward, and Left Arrow goes back.',
            hintFeedback: 'Point to the right to go forward: Right Arrow →!'
          },
          helperTip: 'The big Space bar is often the easiest target on the keyboard for moving forward during a presentation.'
        },
        {
          id: 'pr-3',
          title: 'Exit Full Screen',
          level: 'starter',
          goal: 'Leave full-screen mode and return to editing your slides.',
          visual: {
            type: 'keyboard',
            keys: ['Esc'],
            tag: 'Top-left key!',
            resultText: 'Goes back to your slide editor!',
            ariaLabel: 'Keyboard showing the Esc key in the top-left corner highlighted.'
          },
          visualCaption: 'Press the Esc key in the top-left corner of your keyboard to exit full screen.',
          steps: [
            {
              text: 'When your slide show reaches "The End", look at the top-left corner of your keyboard.',
              spoken: 'Step 1. When your slide show reaches The End, look at the top-left corner of your keyboard.'
            },
            {
              text: 'Find the key that says <kbd class="key-chip">Esc</kbd>.',
              spoken: 'Step 2. Find the key that says E-S-C.'
            },
            {
              text: 'Press <kbd class="key-chip">Esc</kbd> once to go right back to your normal Google Slides screen!',
              spoken: 'Step 3. Press E-S-C once to go right back to your normal Google Slides screen!'
            }
          ],
          practice: 'Start your Slideshow, then press the Esc key to come right back!',
          quickCheck: {
            question: 'Which key leaves full-screen mode?',
            options: ['Esc', 'Shift'],
            correctIndex: 0,
            correctFeedback: 'Awesome! Esc stands for Escape and brings you right back.',
            hintFeedback: 'Look in the very top-left corner of the keyboard for the Esc key!'
          },
          helperTip: 'Put a tiny colored sticker on the Esc key if helpful—students love knowing they have an instant "back button"!'
        },
        {
          id: 'pr-4',
          title: 'Share With Your Teacher or Family',
          level: 'growing',
          goal: 'Send your slide show to someone else so they can see your hard work.',
          visual: {
            type: 'shareDialog',
            highlight: 'sendBtn',
            ariaLabel: 'Share popup box showing teacher@school.org typed in and the blue Send button highlighted.'
          },
          visualCaption: 'Click Share in the top-right corner, type an email address, and click Send.',
          steps: [
            {
              text: 'Click the blue <span class="ui-chip">🔒 Share</span> button in the top-right corner.',
              spoken: 'Step 1. Click the blue Share button in the top-right corner.'
            },
            {
              text: 'Click the box that says <strong>Add people</strong>.',
              spoken: 'Step 2. Click the box that says Add people.'
            },
            {
              text: 'Type your teacher’s or family member’s email (ask a helper if you need the spelling).',
              spoken: 'Step 3. Type your teacher or family member email address.'
            },
            {
              text: 'Click <span class="ui-chip">Send</span>!',
              spoken: 'Step 4. Click Send!'
            }
          ],
          practice: 'Click "Share" on your slide show and practice typing a teacher or parent email with your helper.',
          quickCheck: {
            question: 'Where is the blue Share button located?',
            options: ['In the top-right corner', 'At the very bottom'],
            correctIndex: 0,
            correctFeedback: 'Yes! The blue Share button is always in the top-right corner.',
            hintFeedback: 'Look up in the top-right corner next to Slideshow!'
          },
          helperTip: 'Remind the student to check with a parent or teacher before sharing with anyone new, and show the difference between "Viewer" and "Editor".'
        },
        {
          id: 'pr-5',
          title: 'Read a Teacher Comment',
          level: 'growing',
          goal: 'Open the comment box to read kind notes from your teacher or helper.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            sidePanel: 'comments',
            highlight: 'commentBtn',
            tag: 'Click comments!',
            ariaLabel: 'Top-right highlighting the speech bubble Comment button and a yellow note from Ms. Lee saying Great picture!'
          },
          visualCaption: 'Click the speech bubble icon in the top-right to read notes from your teacher.',
          steps: [
            {
              text: 'Look near the top-right corner for the <span class="ui-chip">💬 Open comment history</span> speech bubble.',
              spoken: 'Step 1. Look near the top-right corner for the speech bubble comment icon.'
            },
            {
              text: 'Click the speech bubble.',
              spoken: 'Step 2. Click the speech bubble.'
            },
            {
              text: 'Read any yellow note boxes! You can even click <span class="ui-chip">Reply</span> to say thank you.',
              spoken: 'Step 3. Read any yellow note boxes! You can even click Reply to say thank you.'
            }
          ],
          practice: 'Click the speech bubble icon in Google Slides to see where comments live!',
          quickCheck: {
            question: 'What does the Comment button look like?',
            options: ['A speech bubble 💬', 'A pair of scissors'],
            correctIndex: 0,
            correctFeedback: 'Right! A speech bubble holds notes and messages from your teacher.',
            hintFeedback: 'Think of talking—notes from your teacher live under the speech bubble icon!'
          },
          helperTip: 'Leave a quick encouraging comment ("Awesome title! 🌟") on the student’s slide show from your account so they can practice finding and reading it.'
        },
        {
          id: 'pr-6',
          title: 'Print or Save as a PDF',
          level: 'pro',
          goal: 'Save your slide show as a PDF file you can print or keep forever.',
          visual: {
            type: 'slidesEditor',
            docTitle: 'All About Dogs',
            openDropdown: 'fileDownload',
            highlight: 'downloadPdf',
            tag: 'Download PDF!',
            ariaLabel: 'File menu open highlighting Download and PDF.'
          },
          visualCaption: 'Click File → Download → PDF Document (.pdf) to save a printable copy.',
          steps: [
            {
              text: 'Click <span class="ui-chip">File</span> in the top-left menu.',
              spoken: 'Step 1. Click File in the top-left menu.'
            },
            {
              text: 'Point to <span class="ui-chip">⬇️ Download</span>.',
              spoken: 'Step 2. Point to Download.'
            },
            {
              text: 'Click <span class="ui-chip">PDF Document (.pdf)</span>.',
              spoken: 'Step 3. Click PDF Document.'
            },
            {
              text: 'Your slide show downloads as a neat book you can print or email!',
              spoken: 'Step 4. Your slide show downloads as a neat book you can print or email!'
            }
          ],
          practice: 'Open File → Download → PDF Document (.pdf) to save a copy of your finished slide show!',
          quickCheck: {
            question: 'Which menu holds Download and Print?',
            options: ['File', 'Insert'],
            correctIndex: 0,
            correctFeedback: 'Fantastic! File holds Download and Print—and you finished every lesson!',
            hintFeedback: 'Look at the very first word in the top-left menu: File!'
          },
          helperTip: 'Celebrate! Saving as a PDF and printing out the student’s finished slide show makes a wonderful take-home keepsake for family.'
        }
      ]
    }
  ];
})(window);
