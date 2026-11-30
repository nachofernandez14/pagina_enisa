import gsap from 'gsap';

// Timing (seconds) and geometry (SVG viewBox units) for the whole transfer.
const TIMING = {
  trolley: 2.7,
  lower: 1.55,
  hoist: 1.2,
  settle: 0.42,
  settleParts: [0.45, 0.55],
  pause: 0.65,
  swingDecay: 1.3,
  swingSegments: [0.16, 0.25, 0.38, 0.51],
  shipBob: 5.6,
  waves: [7.5, 10, 13],
  shipSettle: [0.16, 0.22, 0.34],
  blink: 0.65,
  smoke: 3.4,
  smokeStagger: 1.12,
  gulls: 8,
  cableGlint: 0.45,
  reflection: 3.8,
  bridgeLights: 1.3,
  twistLockOn: 0.14,
  twistLockOff: 0.14,
  twistLockFlash: 0.12,
  parallaxIn: 0.7,
  parallaxOut: 0.8,
  blinkStagger: 0.16,
  glintStagger: 0.55,
};

const POSITION = {
  trolleyDock: 166,
  trolleyShip: 528,
  trolleyPivotX: 300,
  rigDock: 321,
  rigShip: 224,
  rigHigh: 205,
  cableAnchorY: 181,
  spreaderTopOffset: -5,
  cableBaseEndY: 316,
  settleOffset: 1.5,
  shipSettleRecoil: -1,
  waveShift: [112, 76, 112],
  smokeRise: -68,
  smokeDrift: 14,
  gullDriftX: 18,
  gullDriftY: -5,
  parallaxXRange: 1000,
  parallaxYRange: 700,
};

const DISTANCE = {
  cableLength: POSITION.cableBaseEndY - POSITION.cableAnchorY,
  cableScaleAt(rigY: number) {
    return (rigY + POSITION.spreaderTopOffset - POSITION.cableAnchorY) / this.cableLength;
  },
  swingMax: 2.6,
  emptySwingMax: 0.9,
  swingRebound: [0.46, 0.2],
  brakingSwingFactor: 0.72,
  shadowHighScale: 0.95,
  shadowNearScale: 0.58,
  shadowHighOpacity: 0.18,
  shadowNearOpacity: 0.5,
  shipBobY: -2.5,
  shipBobRotation: 0.4,
  blinkOpacity: 0.12,
  smokeScale: 2.8,
  gullOpacity: 0.18,
  glintOpacity: 0.2,
  reflectionOpacity: 0.06,
  bridgeLightOpacity: 0.72,
  lockClosedScale: 0.65,
};

const PARALLAX = [
  { selector: '#layer-back', factor: 0.004 },
  { selector: '#layer-mid', factor: 0.002 },
  { selector: '#layer-front', factor: -0.003 },
];

const scene = document.querySelector<SVGSVGElement>('#crane-scene');
const hero = scene?.closest('section');

if (scene && hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const master = gsap.timeline({ paused: true, repeat: -1, repeatDelay: TIMING.pause });
  const ambience = gsap.timeline({ paused: true, repeat: -1 });

  // Scene ambience remains lightweight; the cargo actions below live in one
  // named master timeline and are paused together when the hero leaves view.
  ambience
    .to('#water-wave-back', { x: -POSITION.waveShift[0], duration: TIMING.waves[0], ease: 'none', repeat: -1 }, 0)
    .to('#water-wave-mid', { x: -POSITION.waveShift[1], duration: TIMING.waves[1], ease: 'none', repeat: -1 }, 0)
    .to('#water-wave-front', { x: -POSITION.waveShift[2], duration: TIMING.waves[2], ease: 'none', repeat: -1 }, 0)
    .to('#ship-float', {
      y: DISTANCE.shipBobY,
      rotation: DISTANCE.shipBobRotation,
      transformOrigin: '50% 100%',
      duration: TIMING.shipBob / 2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    }, 0)
    .to('.blink, .blink-glow', {
      opacity: DISTANCE.blinkOpacity,
      duration: TIMING.blink,
      ease: 'steps(1)',
      yoyo: true,
      repeat: -1,
      stagger: TIMING.blinkStagger,
    }, 0)
    .to('.puff', {
      y: POSITION.smokeRise,
      x: POSITION.smokeDrift,
      scale: DISTANCE.smokeScale,
      opacity: 0,
      transformOrigin: 'center',
      duration: TIMING.smoke,
      ease: 'power1.out',
      repeat: -1,
      stagger: TIMING.smokeStagger,
    }, 0)
    .to('#gulls', {
      x: POSITION.gullDriftX,
      y: POSITION.gullDriftY,
      opacity: DISTANCE.gullOpacity,
      duration: TIMING.gulls,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    }, 0)
    .to('.cable-glint', {
      opacity: DISTANCE.glintOpacity,
      duration: TIMING.cableGlint,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      stagger: TIMING.glintStagger,
    }, 0)
    .to('#reflection', {
      opacity: DISTANCE.reflectionOpacity,
      duration: TIMING.reflection,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    }, 0)
    .to('#bridge-lights', {
      opacity: DISTANCE.bridgeLightOpacity,
      duration: TIMING.bridgeLights,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    }, 0);

  const cargo = scene.querySelector<SVGGElement>('#cargo');
  const getSlot = (selector: string) => scene.querySelector<SVGGElement>(selector);

  // Keep the cargo's global SVG matrix unchanged while changing its parent:
  // dock slot <-> spreader <-> ship slot.
  const reparentCargo = (slotSelector: string) => {
    const slot = getSlot(slotSelector);
    const globalMatrix = cargo?.getCTM();
    const slotMatrix = slot?.getCTM();
    if (!cargo || !slot || !globalMatrix || !slotMatrix || cargo.parentNode === slot) return;

    const local = slotMatrix.inverse().multiply(globalMatrix);
    slot.appendChild(cargo);
    cargo.setAttribute(
      'transform',
      `matrix(${local.a} ${local.b} ${local.c} ${local.d} ${local.e} ${local.f})`,
    );
  };

  const addDampedSwing = (at: number, direction: number, amplitude: number) => {
    const peak = direction * amplitude;
    master.to('#pendulum', {
      transformOrigin: `${POSITION.trolleyPivotX}px ${POSITION.cableAnchorY}px`,
      keyframes: [
        { rotation: peak, duration: TIMING.swingSegments[0], ease: 'power2.out' },
        { rotation: -peak * DISTANCE.swingRebound[0], duration: TIMING.swingSegments[1], ease: 'power1.out' },
        { rotation: peak * DISTANCE.swingRebound[1], duration: TIMING.swingSegments[2], ease: 'power1.out' },
        { rotation: 0, duration: TIMING.swingSegments[3], ease: 'sine.out' },
      ],
    }, at);
  };

  let trolleyX = POSITION.trolleyDock;
  const travel = (label: string, destination: number, amplitude: number) => {
    const at = master.duration();
    const direction = Math.sign(destination - trolleyX) || 1;
    master.addLabel(label, at);
    master.to('#trolley', {
      x: destination,
      duration: TIMING.trolley,
      ease: 'power2.inOut',
    }, at);
    addDampedSwing(at, -direction, amplitude);
    addDampedSwing(at + TIMING.trolley - TIMING.swingDecay, direction, amplitude * DISTANCE.brakingSwingFactor);
    trolleyX = destination;
  };

  const cableTo = (rigY: number, duration: number, at: string | number = '<') => {
    master.to('#cables', {
      scaleY: DISTANCE.cableScaleAt(rigY),
      transformOrigin: `${POSITION.trolleyPivotX}px ${POSITION.cableAnchorY}px`,
      duration,
      ease: 'power2.inOut',
    }, at);
  };

  const lockOn = () => master
    .to('#lock-green, #lock-green-right', { opacity: 1, scale: 1, duration: TIMING.twistLockOn, ease: 'back.out(3)' })
    .to('#lock-red, #lock-red-right', { opacity: 0, duration: TIMING.twistLockFlash }, '<');

  const lockOff = () => master
    .to('#lock-green, #lock-green-right', { opacity: 0, scale: DISTANCE.lockClosedScale, duration: TIMING.twistLockOff })
    .to('#lock-red, #lock-red-right', { opacity: 1, duration: TIMING.twistLockFlash }, '<');

  master
    .set('#trolley', { x: POSITION.trolleyDock }, 0)
    .set('#rig', { y: POSITION.rigHigh }, 0)
    .set('#pendulum', { rotation: 0, transformOrigin: `${POSITION.trolleyPivotX}px ${POSITION.cableAnchorY}px` }, 0)
    .set('#cables', {
      scaleY: DISTANCE.cableScaleAt(POSITION.rigHigh),
      transformOrigin: `${POSITION.trolleyPivotX}px ${POSITION.cableAnchorY}px`,
    }, 0)
    .set('#cargo-shadow', { opacity: DISTANCE.shadowNearOpacity, scale: DISTANCE.shadowNearScale, transformOrigin: 'center' }, 0)
    .addLabel('A_pickup_lower')
    .to('#rig', { y: POSITION.rigDock, duration: TIMING.lower, ease: 'power2.inOut' })
    .call(() => reparentCargo('#sway'))
    .to('#rig', { y: POSITION.rigDock + POSITION.settleOffset, duration: TIMING.settle * TIMING.settleParts[0], ease: 'power1.in' })
    .to('#rig', { y: POSITION.rigDock, duration: TIMING.settle * TIMING.settleParts[1], ease: 'sine.out' })
    .to('#cargo-shadow', { opacity: DISTANCE.shadowNearOpacity, scale: DISTANCE.shadowNearScale, duration: TIMING.settle }, '<');

  cableTo(POSITION.rigDock, TIMING.lower, 'A_pickup_lower');
  lockOn();

  master
    .addLabel('A_pickup_hoist')
    .to('#rig', { y: POSITION.rigHigh, duration: TIMING.hoist, ease: 'power2.out' })
    .to('#cargo-shadow', { opacity: DISTANCE.shadowHighOpacity, scale: DISTANCE.shadowHighScale, duration: TIMING.hoist }, '<');
  cableTo(POSITION.rigHigh, TIMING.hoist);

  travel('A_loaded_to_ship', POSITION.trolleyShip, DISTANCE.swingMax);

  master
    .addLabel('A_ship_lower')
    .to('#rig', { y: POSITION.rigShip, duration: TIMING.lower, ease: 'power2.inOut' })
    .to('#cargo-shadow', { opacity: DISTANCE.shadowNearOpacity, scale: DISTANCE.shadowNearScale, duration: TIMING.lower }, '<');
  cableTo(POSITION.rigShip, TIMING.lower);

  master
    .to('#rig', { y: POSITION.rigShip + POSITION.settleOffset, duration: TIMING.settle * TIMING.settleParts[0], ease: 'power1.in' })
    .to('#rig', { y: POSITION.rigShip, duration: TIMING.settle * TIMING.settleParts[1], ease: 'sine.out' })
    .to('#ship', { y: POSITION.settleOffset, duration: TIMING.shipSettle[0], ease: 'power1.in' }, '<')
    .to('#ship', { y: POSITION.shipSettleRecoil, duration: TIMING.shipSettle[1], ease: 'sine.out' })
    .to('#ship', { y: 0, duration: TIMING.shipSettle[2], ease: 'sine.inOut' });
  lockOff();
  master.call(() => reparentCargo('#ship-cargo-slot'));

  master
    .addLabel('A_empty_return')
    .to('#rig', { y: POSITION.rigHigh, duration: TIMING.hoist, ease: 'power2.out' });
  cableTo(POSITION.rigHigh, TIMING.hoist);
  travel('A_empty_to_dock', POSITION.trolleyDock, DISTANCE.emptySwingMax);

  travel('B_empty_to_ship', POSITION.trolleyShip, DISTANCE.emptySwingMax);

  master
    .addLabel('B_ship_lower')
    .to('#rig', { y: POSITION.rigShip, duration: TIMING.lower, ease: 'power2.inOut' });
  cableTo(POSITION.rigShip, TIMING.lower);
  lockOn();
  master.call(() => reparentCargo('#sway'));

  master
    .addLabel('B_loaded_hoist')
    .to('#rig', { y: POSITION.rigHigh, duration: TIMING.hoist, ease: 'power2.out' })
    .to('#cargo-shadow', { opacity: DISTANCE.shadowHighOpacity, scale: DISTANCE.shadowHighScale, duration: TIMING.hoist }, '<');
  cableTo(POSITION.rigHigh, TIMING.hoist);
  travel('B_loaded_to_dock', POSITION.trolleyDock, DISTANCE.swingMax);

  master
    .addLabel('B_dock_lower')
    .to('#rig', { y: POSITION.rigDock, duration: TIMING.lower, ease: 'power2.inOut' })
    .to('#cargo-shadow', { opacity: DISTANCE.shadowNearOpacity, scale: DISTANCE.shadowNearScale, duration: TIMING.lower }, '<');
  cableTo(POSITION.rigDock, TIMING.lower);
  master
    .to('#rig', { y: POSITION.rigDock + POSITION.settleOffset, duration: TIMING.settle * TIMING.settleParts[0], ease: 'power1.in' })
    .to('#rig', { y: POSITION.rigDock, duration: TIMING.settle * TIMING.settleParts[1], ease: 'sine.out' });
  lockOff();
  master.call(() => reparentCargo('#dock-cargo-slot'));

  master
    .addLabel('B_empty_hoist')
    .to('#rig', { y: POSITION.rigHigh, duration: TIMING.hoist, ease: 'power2.out' });
  cableTo(POSITION.rigHigh, TIMING.hoist);

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      master.play();
      ambience.play();
    } else {
      master.pause();
      ambience.pause();
    }
  }, { threshold: 0.12 });
  observer.observe(hero);

  // Small 3-layer parallax; all movement is transform-only.
  const parallax = PARALLAX.map(({ selector }) => scene.querySelector<SVGGElement>(selector));
  hero.addEventListener('pointermove', (event: PointerEvent) => {
    const bounds = hero.getBoundingClientRect();
    const dx = (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
    const dy = (event.clientY - bounds.top - bounds.height / 2) / bounds.height;
    PARALLAX.forEach(({ factor }, index) => {
      const target = parallax[index];
      if (target) gsap.to(target, {
        x: dx * factor * POSITION.parallaxXRange,
        y: dy * factor * POSITION.parallaxYRange,
        duration: TIMING.parallaxIn,
        overwrite: 'auto',
      });
    });
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    parallax.forEach((target) => {
      if (target) gsap.to(target, { x: 0, y: 0, duration: TIMING.parallaxOut, overwrite: 'auto' });
    });
  }, { passive: true });
}
