import { mountRiversideStory } from './riverside-story.js?v=2';
import { mountFeedingStory } from './feeding-story.js?v=2';
import { mountNavonaStory } from './navona-story.js';
import { mountMountainStory } from './mountain-story.js';
import { mountTatamiStory } from './tatami-story.js?v=2';
import { mountVeniceStory } from './venice-story.js';
import { mountFlowerStory } from './flower-story.js';
import { brushDuringWalk, drawWindowScene, duration as windowDuration } from './scene.js?v=5';
import { drawTreeScene, duration as treeDuration, waveDuration } from './tree.js?v=5';

const windowPhoto = '1977-2';
const treePhoto = '1978-1f94890846b8-1';

function mount(link, isTree) {
  const figure = document.createElement('figure');
  figure.className = 'rest-scene';
  const art = document.createElement('div');
  art.className = 'rest-scene-art';
  const control = document.createElement('button');
  control.type = 'button';
  control.textContent = isTree ? '暫停搖晃' : '播放動畫';
  const hint = document.createElement('span');
  hint.className = 'rest-scene-hint';
  hint.textContent = isTree ? '點一下嬰兒，他會揮手。' : '媽媽走路時，點她一下，她會撥頭髮。';
  figure.append(art, control, hint);
  link.after(figure);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canObserve = 'IntersectionObserver' in window;
  let inView = !canObserve;
  let frame = null;
  let played = false;
  let started = null;
  let brush;
  let waveStarted = null;
  let paused = motion.matches;
  let sway = 0;
  let lastSwayFrame = null;

  function requestFrame() {
    if (frame === null && !document.hidden) frame = requestAnimationFrame(step);
  }

  function react() {
    if (isTree) {
      waveStarted = performance.now();
      requestFrame();
    } else if (started !== null && !brush) {
      brush = brushDuringWalk((performance.now() - started) / 1000);
    }
  }
  const render = (isTree ? drawTreeScene : drawWindowScene)(art, react);

  function step(now) {
    frame = null;
    if (isTree) {
      const swaying = inView && !paused;
      if (swaying && lastSwayFrame !== null) {
        sway = (sway + Math.max(0, now - lastSwayFrame) / 1000) % treeDuration;
      }
      lastSwayFrame = swaying ? now : null;
      const wave = waveStarted === null ? undefined : Math.max(0, now - waveStarted) / 1000;
      if (wave >= waveDuration) waveStarted = null;
      render(sway, wave);
      if (swaying || waveStarted !== null) requestFrame();
      return;
    }
    if (started === null) return;
    const end = windowDuration + (brush?.delay ?? 0);
    const elapsed = Math.max(0, (now - started) / 1000);
    const playing = elapsed < end;
    render(Math.min(elapsed, end), brush, playing);
    if (playing) requestFrame();
    else started = null;
  }

  function playWindow() {
    played = true;
    started = performance.now();
    brush = undefined;
    control.textContent = '重播動畫';
    render(0, undefined, true);
    requestFrame();
  }

  function syncPlayback() {
    if (isTree) {
      lastSwayFrame = null;
      if (inView && !paused) requestFrame();
    } else if (inView && !played && !motion.matches && !document.hidden) {
      playWindow();
    } else if (started !== null) {
      requestFrame();
    }
  }

  control.addEventListener('click', () => {
    if (!isTree) {
      playWindow();
      return;
    }
    paused = !paused;
    control.textContent = paused ? '播放搖晃' : '暫停搖晃';
    syncPlayback();
  });
  function onMotionChange() {
    if (isTree) {
      paused = motion.matches;
      control.textContent = paused ? '播放搖晃' : '暫停搖晃';
    } else if (motion.matches) {
      started = null;
      render(windowDuration);
    }
    syncPlayback();
  }
  const observer = canObserve ? new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }) : null;
  render(isTree ? 0 : windowDuration);
  if (isTree && paused) control.textContent = '播放搖晃';
  observer?.observe(figure);
  motion.addEventListener('change', onMotionChange);
  document.addEventListener('visibilitychange', syncPlayback);
  syncPlayback();

  return () => {
    observer?.disconnect();
    cancelAnimationFrame(frame);
    motion.removeEventListener('change', onMotionChange);
    document.removeEventListener('visibilitychange', syncPlayback);
    figure.remove();
  };
}

function syncBookPairedState(book) {
  if (!book) return;
  if (book.querySelector(':scope > .chapter[data-story-layout="paired"]')) {
    book.dataset.hasPaired = '1';
  } else {
    delete book.dataset.hasPaired;
  }
}

function mountFramedStory(link, { className, title, src, pairedRatio }) {
  const frame = document.createElement('iframe');
  const theme = document.documentElement;
  const chapter = pairedRatio ? link.closest('.chapter') : null;
  const book = chapter?.closest('.story-book') ?? null;
  frame.className = pairedRatio ? `${className} chapter-animation` : className;
  frame.title = title;
  frame.loading = 'lazy';
  frame.src = new URL(src, import.meta.url);
  let sizeObserver;
  function syncTheme() {
    const art = frame.contentDocument?.documentElement;
    if (art) art.dataset.theme = theme.dataset.theme;
  }
  const themeObserver = new MutationObserver(syncTheme);
  frame.addEventListener('load', () => {
    const art = frame.contentDocument?.querySelector('main');
    if (!art) return;
    syncTheme();
    sizeObserver?.disconnect();
    sizeObserver = new ResizeObserver(() => {
      frame.style.height = Math.ceil(art.getBoundingClientRect().height) + 2 + 'px';
    });
    sizeObserver.observe(art);
  });
  themeObserver.observe(theme, { attributes: true, attributeFilter: ['data-theme'] });
  if (chapter) {
    chapter.dataset.storyLayout = 'paired';
    chapter.style.setProperty('--paired-media-ratio', String(pairedRatio));
    chapter.append(frame);
    syncBookPairedState(book);
  } else {
    link.after(frame);
  }
  return () => {
    themeObserver.disconnect();
    sizeObserver?.disconnect();
    frame.remove();
    if (chapter) {
      delete chapter.dataset.storyLayout;
      chapter.style.removeProperty('--paired-media-ratio');
      syncBookPairedState(book);
    }
  };
}

export function bindStoryAnimation(link) {
  let currentId;
  let unmount;
  function sync() {
    const photoId = link.dataset.slide;
    if (photoId === currentId) return;
    unmount?.();
    currentId = photoId;
    if (photoId === '1993-87562d34659e-3') {
      unmount = mountFramedStory(link, { className: 'florence-story', title: '媽媽在佛羅倫斯｜互動線稿動畫', src: './florence.html?v=3' });
      return;
    }
    if (photoId === '1993-87562d34659e-8') {
      unmount = mountFramedStory(link, { className: 'paris-story', title: '媽媽在巴黎｜互動線稿動畫', src: './paris.html?v=2' });
      return;
    }
    if (photoId === '1992-40a5ad9dcbdb-1') {
      unmount = mountFramedStory(link, {
        className: 'taroko-story',
        title: '媽媽在太魯閣｜峽谷裡的彩虹',
        src: './taroko.html',
      });
      return;
    }
    if (photoId === '1979-cd6383a315c2-1') {
      unmount = mountFramedStory(link, {
        className: 'storybook-story',
        title: '媽媽與哥哥｜繪本時間',
        src: './storybook.html',
      });
      return;
    }
    if (photoId === '1993-87562d34659e-6') {
      unmount = mountFramedStory(link, {
        className: 'tower-bridge-story',
        title: '橋塔前的紅衣｜倫敦塔橋互動線稿',
        src: './tower-bridge.html',
      });
      return;
    }
    if (photoId === '1981-e1e45c6ca0ee-3') {
      unmount = mountFramedStory(link, {
        className: 'porch-family-story',
        title: '門廊下的一家人｜互動線稿',
        src: './porch-family.html',
      });
      return;
    }
    if (photoId === '1982-1') {
      unmount = mountFramedStory(link, {
        className: 'alishan-story',
        title: '神木下的合影｜互動線稿',
        src: './alishan.html',
      });
      return;
    }
    if (photoId === '1976-8') {
      unmount = mountFramedStory(link, {
        className: 'sisters-story',
        title: '九重葛下的姐妹｜互動線稿',
        src: './sisters.html',
      });
      return;
    }
    if (photoId === '1984-1') {
      unmount = mountFramedStory(link, {
        className: 'caterpillar-tree-story',
        title: '樹下的親子照｜互動線稿',
        src: './caterpillar-tree.html',
      });
      return;
    }
    if (photoId === '1982-5') {
      unmount = mountFramedStory(link, {
        className: 'boat-nap-story',
        title: '把孩子抱近一點｜互動線稿',
        src: './boat-nap.html',
      });
      return;
    }
    if (photoId === '1977-1') {
      unmount = mountFramedStory(link, {
        className: 'courtyard-story',
        title: '庭院裡坐一會兒｜互動線稿',
        src: './courtyard.html',
      });
      return;
    }
    if (photoId === 'grad-2') {
      unmount = mountFramedStory(link, {
        className: 'grad-bouquet-story',
        title: '花束的顏色｜互動線稿',
        src: './grad-bouquet.html?v=2',
        pairedRatio: 772 / 1177,
      });
      return;
    }
    if (photoId === '1977-47993fd58e71-1') {
      unmount = mountFramedStory(link, {
        className: 'rocking-chair-story',
        title: '窗邊的親子時光｜互動線稿',
        src: './rocking-chair.html?v=2',
        pairedRatio: 851 / 1176,
      });
      return;
    }
    if (photoId === '1977-47993fd58e71-3') {
      unmount = mountFramedStory(link, {
        className: 'villa-path-story',
        title: '關子嶺別墅前的合照｜互動線稿',
        src: './villa-path.html',
        pairedRatio: 858 / 1178,
      });
      return;
    }
    if (photoId === '1986-f7e82cd819a3-2') {
      unmount = mountFramedStory(link, {
        className: 'totem-house-story',
        title: '石板屋前的淺藍洋裝｜互動線稿',
        src: './totem-house.html',
        pairedRatio: 1168 / 820,
      });
      return;
    }
    if (photoId === '1977-47993fd58e71-4') {
      unmount = mountFramedStory(link, {
        className: 'eaves-blessing-story',
        title: '屋簷下歇一會兒｜互動線稿',
        src: './eaves-blessing.html',
        pairedRatio: 850 / 1181,
      });
      return;
    }
    if (photoId === '1993-87562d34659e-7') {
      unmount = mountFramedStory(link, {
        className: 'london-couple-story',
        title: '倫敦橋上的兩人｜互動線稿',
        src: './london-couple.html',
        pairedRatio: 1172 / 794,
      });
      return;
    }
    if (photoId === '1984-444ad54aadac-1') {
      unmount = mountFramedStory(link, {
        className: 'birthday-cake-story',
        title: '靠近一點拍張照｜互動線稿',
        src: './birthday-cake.html',
        pairedRatio: 1179 / 795,
      });
      return;
    }
    if (photoId === '1982-cc90dfb344c2-4') {
      unmount = mountFramedStory(link, {
        className: 'lake-carp-story',
        title: '棚下看水｜互動線稿',
        src: './lake-carp.html',
        pairedRatio: 830 / 1179,
      });
      return;
    }
    if (photoId === '1979-1') {
      unmount = mountFramedStory(link, {
        className: 'room-dresses-story',
        title: '房間的一角｜互動線稿',
        src: './room-dresses.html',
        pairedRatio: 1176 / 837,
      });
      return;
    }
    if (photoId === '1987-1c7bb0c9470c-3') {
      unmount = mountFramedStory(link, {
        className: 'coast-dragon-story',
        title: '同一片海岸｜互動線稿',
        src: './coast-dragon.html',
        pairedRatio: 1180 / 824,
      });
      return;
    }
    if (photoId === '1982-3') {
      unmount = mountFramedStory(link, {
        className: 'alishan-spirits-story',
        title: '大樹旁的合影｜互動線稿',
        src: './alishan-spirits.html',
        pairedRatio: 1180 / 829,
      });
      return;
    }
    if (photoId === '1981-e1e45c6ca0ee-1') {
      unmount = mountFramedStory(link, {
        className: 'family-mecha-story',
        title: '在家抱著孩子｜互動線稿',
        src: './family-mecha.html',
        pairedRatio: 832 / 1177,
      });
      return;
    }
    if (photoId === '1984-3') {
      unmount = mountFramedStory(link, {
        className: 'coastal-rocks-story',
        title: '岩石邊的三個人｜互動線稿',
        src: './coastal-rocks.html',
        pairedRatio: 1176 / 848,
      });
      return;
    }
    if (photoId === '1981-e1e45c6ca0ee-2') {
      unmount = mountFramedStory(link, {
        className: 'banyan-sunlight-story',
        title: '陽光下的一家人｜互動線稿',
        src: './banyan-sunlight.html',
        pairedRatio: 1172 / 836,
      });
      return;
    }
    if (photoId === '1985-4') {
      unmount = mountFramedStory(link, {
        className: 'mountain-swing-story',
        title: '山景裡的合照｜互動線稿',
        src: './mountain-swing.html',
        pairedRatio: 775 / 1175,
      });
      return;
    }
    if (photoId === '1982-cc90dfb344c2-5') {
      unmount = mountFramedStory(link, {
        className: 'pillar-sparrow-story',
        title: '門柱旁的一家人｜互動線稿',
        src: './pillar-sparrow.html',
        pairedRatio: 851 / 1177,
      });
      return;
    }
    if (photoId === '1982-4') {
      unmount = mountFramedStory(link, { className: 'doorstep-story', title: '門口的家人｜互動線稿動畫', src: './doorstep.html' });
      return;
    }
    if (photoId === '1976-4') {
      unmount = mountRiversideStory(link);
      return;
    }
    if (photoId === '1977-47993fd58e71-2') {
      unmount = mountFeedingStory(link);
      return;
    }
    if (photoId === '1993-87562d34659e-2') {
      unmount = mountNavonaStory(link);
      return;
    }
    if (photoId === '1985-3') {
      unmount = mountMountainStory(link);
      return;
    }
    if (photoId === '1981-e1e45c6ca0ee-4') {
      unmount = mountTatamiStory(link);
      return;
    }
    if (photoId === '1993-87562d34659e-1') {
      unmount = mountVeniceStory(link);
      return;
    }
    if (photoId === '1994-68cbecbe39ef-1') {
      unmount = mountFlowerStory(link);
      return;
    }
    unmount = photoId === windowPhoto || photoId === treePhoto
      ? mount(link, photoId === treePhoto) : undefined;
  }
  new MutationObserver(sync).observe(link, { attributes: true, attributeFilter: ['data-slide'] });
  sync();
}

for (const link of document.querySelectorAll('#story-chapters .chapter-link')) {
  bindStoryAnimation(link);
}
