import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import BrokenByDesign from '../ui/broken-by-design';
import { NARROW, cardSlot } from '../ui/hero-carousel';
import './overture.css';

const B = import.meta.env.BASE_URL;
const ASSETS = `${B}hero-glass`.replace(/\/$/, '');
/* Every frame is a keyframe so a seek can land anywhere, which makes the file
   heavy — 4.6MB. A phone on cellular gets the 900px cut at 1.2MB instead. */
const WINK = `${B}work/r4/wink-scrub.mp4`;
const WINK_SMALL = `${B}work/r4/wink-scrub-sm.mp4`;
const WINK_POSTER = `${B}work/r4/wink-first.jpg`;

/** How far past the frame edge a shard travels before it is gone. */
const THROW = 1.15;
/** Share of the scene spent breaking the glass. */
const BREAK = 0.3;
/** Where the playhead finishes — the wink. */
const PLAYED = 0.62;
/** Where the held frame starts folding away. */
const MORPH = 0.72;

/**
 * Hero and cut, as one pinned scene.
 *
 * The clip is already there, behind the pane, pushing slowly in — so the glass
 * coming apart *reveals* it rather than handing over to it. There is no seam
 * between the two and no blank frame in between: by the time the last shard
 * clears, the camera is already inside the shot. The rest of the scroll is the
 * playhead, and it runs out exactly on the wink.
 *
 * The shards are driven through CSS custom properties, never `transform` — the
 * vendor component owns `transform` on those nodes for its hover spring, and
 * `translate`/`rotate` compose on top instead of fighting it.
 */
export function Overture() {
  const rootRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video || reducedMotion) return undefined;

    let shardsReady = false;
    let metaReady = false;
    let observer: MutationObserver | null = null;
    let ctx: gsap.Context | null = null;

    const build = (): void => {
      // both halves of the scene must be measurable before it can be timed
      if (!shardsReady || !metaReady || ctx) return;

      ctx = gsap.context(() => {
        const stage = root.querySelector<HTMLElement>('.scene-stage');
        if (!stage) return;

        const shards = gsap.utils.toArray<HTMLElement>('.bbd2-shard', root);
        const box = stage.getBoundingClientRect();
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height / 2;
        const duration = video.duration;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            /* A phone gets a much shorter run. 430% is four and a bit screens
               of pinned scrolling, which reads as generous on a desktop and as
               being stuck on a handset. */
            end: box.width < NARROW ? '+=230%' : '+=430%',
            pin: '.scene-stage',
            scrub: 0.6,
          },
          defaults: { ease: 'none' },
        });

        /* Positions below read as fractions of the scroll, which only holds if
           the timeline is exactly 1 long — otherwise the last tween sets the
           duration and everything bunches into the tail. */
        tl.to({}, { duration: 1 }, 0);

        // 1 — the pane comes apart, each piece leaving along its own radius
        shards.forEach((el) => {
          const b = el.getBoundingClientRect();
          const dx = b.left + b.width / 2 - cx;
          const dy = b.top + b.height / 2 - cy;
          const len = Math.hypot(dx, dy) || 1;
          const lead = BREAK * 0.35 * (1 - len / (box.width / 2 + box.height / 2));

          tl.to(
            el,
            {
              '--fx': `${(dx / len) * box.width * THROW}px`,
              '--fy': `${(dy / len) * box.height * THROW}px`,
              '--fr': `${(dx > 0 ? 1 : -1) * gsap.utils.random(18, 44, 1)}deg`,
              duration: BREAK * 0.8,
              ease: 'power2.in',
            },
            Math.max(0, lead),
          );
          /* No opacity fade on the way out. THROW carries every shard past the
             frame edge on its own, and the extra tween was what left them all
             written to opacity 0 on load — a pinned timeline gets rendered at
             progress 1 while it measures, and a tween scrubbed back to before
             its start does not restore what it never recorded. */
        });

        /* The cracks and the under-word are held open by a forwards CSS
           animation, which outranks inline style — so fade them on `filter`,
           which that animation never touches. */
        tl.fromTo(
          ['.bbd2-cracks', '.bbd2-title--under'],
          { filter: 'opacity(1)' },
          { filter: 'opacity(0)', duration: BREAK * 0.45, ease: 'power2.in' },
          BREAK * 0.25,
        );

        // the vendor's own chrome goes with it
        tl.to(['.bbd2-credit', '.bbd2-sound'], { opacity: 0, duration: BREAK * 0.3 }, BREAK * 0.3);

        /* 2 — the push-in spans the whole scene, so it is already moving while
           the glass is whole and simply keeps going once it is not. That
           continuity is what removes the seam. */
        tl.fromTo('.scene-clip', { scale: 1.34 }, { scale: 1, duration: PLAYED }, 0);

        /* The vendor's black gradient is the curtain: it lifts over the same
           window the shards leave through, and the clip comes up behind it.
           Cross-fading here rather than making the glass transparent keeps the
           hero itself untouched at rest. */
        tl.fromTo(
          '.bbd2-bg',
          { opacity: 1 },
          { opacity: 0, duration: BREAK * 0.6, ease: 'power2.inOut', immediateRender: false },
          BREAK * 0.3,
        )
          .fromTo(
            '.scene-clip',
            { opacity: 0 },
            { opacity: 1, duration: BREAK * 0.6, ease: 'power2.inOut' },
            BREAK * 0.3,
          );

        /* 3 — the playhead. Seeking is written from a proxy once per frame:
           tweening currentTime directly queues seeks the decoder never shows. */
        const head = { t: 0 };
        tl.to(
          head,
          {
            t: duration,
            duration: PLAYED - BREAK * 0.6,
            onUpdate: () => {
              video.currentTime = head.t;
            },
          },
          BREAK * 0.6,
        );

        /* 4 — nothing at all between PLAYED and MORPH. The push-in has landed,
           the clip is on its last frame and the frame simply holds, so the stop
           reads as a stop rather than as buffering. */

        /* 5 — the morph. The held frame closes onto the exact rect the strip
           below will put its focused card in, computed from that component's
           own exported ratios so the two cannot drift apart. The strip is
           pulled up beneath this stage, so when the frame fades on the last
           beat the card is already sitting in the space it vacates: one shape
           continuing, rather than a section change. */
        const slot = cardSlot(box.width, box.height);

        /* The box shrinks — it is not clipped. Clipping showed a small crop of a
           full-frame image while the card shows a 3:4 `cover` crop of the same
           picture: two different scales ghosting through each other. Shrinking
           the element instead lets `object-fit` re-frame as it goes, so the last
           frame of the morph is pixel-identical to the card it becomes and the
           swap has nothing to give away. */
        const fold = { v: 0 };
        const lerp = (from: number, to: number, v: number): number => from + (to - from) * v;
        const applyFold = (): void => {
          const v = fold.v;
          video.style.top = `${lerp(0, slot.top, v)}px`;
          video.style.left = `${lerp(0, slot.left, v)}px`;
          video.style.width = `${lerp(box.width, slot.width, v)}px`;
          video.style.height = `${lerp(box.height, slot.height, v)}px`;
        };
        applyFold();

        tl.to(
          fold,
          { v: 1, duration: (1 - MORPH) * 0.5, ease: 'power3.inOut', onUpdate: applyFold },
          MORPH,
        );

        /* 6 — the section below is *brought in* by this timeline rather than
           scrolled to. Its headline and its other cards arrive while the frame
           is still folding, so the two read as one move: the film becomes a
           card and the gallery assembles around it. Driving it from here rather
           than from its own entry trigger is the whole point — two independent
           animations would land at two different moments and the join would
           show. Elements are looked up outside the context scope on purpose;
           they live in a sibling section. */
        const headline = document.querySelector<HTMLElement>('.strip [data-carousel="head"]');
        const wings = gsap.utils.toArray<HTMLElement>(
          '.strip button[aria-current="false"]',
        );

        if (headline) {
          tl.fromTo(
            headline,
            { autoAlpha: 0, y: 34 },
            {
              autoAlpha: 1,
              y: 0,
              duration: (1 - MORPH) * 0.55,
              ease: 'power2.out',
              immediateRender: false,
            },
            MORPH + (1 - MORPH) * 0.35,
          );
        }

        if (wings.length > 0) {
          tl.fromTo(
            wings,
            { autoAlpha: 0, yPercent: 52 },
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: (1 - MORPH) * 0.6,
              ease: 'expo.out',
              stagger: { each: (1 - MORPH) * 0.05, from: 'center' },
              immediateRender: false,
            },
            MORPH + (1 - MORPH) * 0.4,
          );
        }

        // and the handover: the frame gives out exactly where the card takes over
        tl.fromTo(
          '.scene-stage',
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            duration: (1 - MORPH) * 0.5,
            ease: 'power2.in',
            immediateRender: false,
          },
          MORPH + (1 - MORPH) * 0.5,
        );

        /* This scene is built late — only once the glass atlas has decoded — so
           inserting its pin spacer changes the document after every other
           trigger has already measured. Without a refresh the pin sits at a
           stale offset and the whole stage renders inset. */
        ScrollTrigger.refresh();
      }, root);
    };

    const onMeta = (): void => {
      metaReady = true;
      build();
    };

    if (video.readyState >= 1) onMeta();
    else video.addEventListener('loadedmetadata', onMeta, { once: true });

    if (root.querySelector('.bbd2-shard')) {
      shardsReady = true;
      build();
    } else {
      observer = new MutationObserver(() => {
        if (!root.querySelector('.bbd2-shard')) return;
        observer?.disconnect();
        observer = null;
        shardsReady = true;
        build();
      });
      observer.observe(root, { childList: true, subtree: true });
    }

    return () => {
      observer?.disconnect();
      video.removeEventListener('loadedmetadata', onMeta);
      ctx?.revert();
    };
  }, [reducedMotion]);

  return (
    <section ref={rootRef} id="overture" className="scene">
      <div className="scene-stage">
        {/* the clip sits under the pane from the first frame */}
        <video
          ref={videoRef}
          className="scene-clip"
          src={
            typeof window !== 'undefined' && window.innerWidth < NARROW ? WINK_SMALL : WINK
          }
          poster={WINK_POSTER}
          muted
          playsInline
          preload="auto"
          aria-label="A boy on the blocks between adult sprinters, winking"
        />

        <div className="scene-glass">
          <BrokenByDesign assetsBase={ASSETS} title="Jiranan Oh" sound={false} />
        </div>
      </div>
    </section>
  );
}
