"use client";

import { CaretDown, CaretLeft, CaretRight, CaretUp, Moon, SpeakerHigh, SpeakerSlash, Star, Sun, type Icon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { WorldCanvas } from "@/components/mapa/world-canvas";
import { ZonePanel } from "@/components/mapa/zone-panel";
import { getPortfolio, type Locale } from "@/data/portfolio";
import { QUEST_KEYS } from "@/data/privacidad";
import { sounds } from "@/lib/sound";
import { readStored, writeStored } from "@/lib/storage";
import {
  WORLD_LAYOUT,
  keyToDirection,
  movePlayer,
  nearestZone,
  parseWorld,
  type Direction,
  type MapZone,
} from "@/lib/world";

const world = parseWorld(WORLD_LAYOUT);
const STEP_MS = 120;
// Las claves viven en data/privacidad.ts: la política y el botón de borrar usan las mismas.
const [VISITED_KEY, SOUND_KEY, NIGHT_KEY] = QUEST_KEYS;

const cruz: { direction: Direction; Icono: Icon }[] = [
  { direction: "up", Icono: CaretUp },
  { direction: "left", Icono: CaretLeft },
  { direction: "right", Icono: CaretRight },
  { direction: "down", Icono: CaretDown },
];

export function PortfolioWorld({ locale }: { locale: Locale }) {
  const { zones, t } = getPortfolio(locale);
  const zonesBySymbol = new Map(zones.map((zone) => [zone.symbol, zone]));
  const mapZones: MapZone[] = world.tiles
    .filter((tile) => zonesBySymbol.has(tile.symbol))
    .map((tile) => ({ id: zonesBySymbol.get(tile.symbol)!.id, x: tile.x, y: tile.y }));

  const [player, setPlayer] = useState(world.start);
  const [facing, setFacing] = useState<Direction>("down");
  const [step, setStep] = useState(0);
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null);
  const [visited, setVisited] = useState<Set<string>>(() => new Set());
  const [achievement, setAchievement] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [night, setNight] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const lastKeyMoveRef = useRef(0);
  const holdRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Preferences live in the browser only, so restore them after hydration.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setVisited(new Set(readStored<string[]>(VISITED_KEY, [])));
    setSoundOn(readStored(SOUND_KEY, false));
    setNight(readStored(NIGHT_KEY, document.documentElement.getAttribute("data-tema") === "oscuro"));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(
    () => () => {
      if (holdRef.current) clearInterval(holdRef.current);
    },
    [],
  );

  const nearZoneId = nearestZone(player, mapZones);
  const nearZone = zones.find((zone) => zone.id === nearZoneId);
  const activeZone = zones.find((zone) => zone.id === activeZoneId);

  function move(direction: Direction) {
    setFacing(direction);
    const next = movePlayer(player, direction, world.blocked);
    if (next === player) {
      if (soundOn) sounds.bump();
      return;
    }
    if (soundOn) sounds.step();
    setStep((value) => value + 1);
    setPlayer(next);
  }

  // Keep the latest `move` for the hold-to-move timer, which outlives a render.
  const moveRef = useRef(move);
  useEffect(() => {
    moveRef.current = move;
  });

  function openZone(zoneId: string) {
    setActiveZoneId(zoneId);
    if (soundOn) sounds.open();
    if (visited.has(zoneId)) return;
    const next = new Set(visited).add(zoneId);
    setVisited(next);
    writeStored(VISITED_KEY, [...next]);
    if (next.size === zones.length) {
      setAchievement(true);
      if (soundOn) setTimeout(sounds.achievement, 250);
    }
  }

  function interact() {
    if (nearZoneId) openZone(nearZoneId);
  }

  function closeZone(returnFocus = true) {
    setActiveZoneId(null);
    if (returnFocus) mapRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (activeZoneId) return;
    const direction = keyToDirection[event.code];
    if (direction) {
      event.preventDefault();
      // Held keys auto-repeat very fast; keep a steady walking pace.
      if (event.repeat && event.timeStamp - lastKeyMoveRef.current < STEP_MS) return;
      lastKeyMoveRef.current = event.timeStamp;
      move(direction);
    } else if (event.code === "KeyE" || event.key === "Enter") {
      event.preventDefault();
      interact();
    }
  }

  function startHold(direction: Direction) {
    stopHold();
    moveRef.current(direction);
    holdRef.current = setInterval(() => moveRef.current(direction), STEP_MS + 30);
  }

  function stopHold() {
    if (holdRef.current) clearInterval(holdRef.current);
    holdRef.current = null;
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    writeStored(SOUND_KEY, next);
    if (next) sounds.open();
  }

  function toggleNight() {
    setNight(!night);
    writeStored(NIGHT_KEY, !night);
  }

  const status = nearZone ? t.world.near(nearZone.name) : t.world.idle;
  const visitedCount = zones.filter((zone) => visited.has(zone.id)).length;

  return (
    <section id="explore" aria-labelledby="explore-title" className="cm-consola">
      <h2 id="explore-title" className="sr-only">{t.world.title}</h2>
      <div className="cm-consola-arriba">
        <div className="cm-consola-avance">
          <span id="world-progress">{t.world.progress(visitedCount, zones.length)}</span>
          <div role="progressbar" aria-labelledby="world-progress" aria-valuemin={0} aria-valuemax={zones.length} aria-valuenow={visitedCount}>
            {zones.map((zone, i) => <Star key={zone.id} size={22} weight="fill" data-llena={i < visitedCount || undefined} aria-hidden="true" />)}
          </div>
        </div>
        <button type="button" aria-pressed={soundOn} onClick={toggleSound}>
          {soundOn ? <SpeakerHigh size={22} weight="fill" aria-hidden="true" /> : <SpeakerSlash size={22} weight="fill" aria-hidden="true" />}
          {t.world.sound}
        </button>
        <button type="button" aria-pressed={night} onClick={toggleNight}>
          {night ? <Moon size={22} weight="fill" aria-hidden="true" /> : <Sun size={22} weight="fill" aria-hidden="true" />}
          {t.world.night}
        </button>
      </div>

      <div
        ref={mapRef}
        tabIndex={0}
        role="application"
        aria-label={t.world.mapLabel}
        aria-describedby="world-status"
        onKeyDown={handleKeyDown}
        // preventScroll: scrolling here would move the building out from under the pointer before the click lands.
        onPointerDown={() => mapRef.current?.focus({ preventScroll: true })}
        className="cm-consola-pantalla"
      >
        <WorldCanvas
          world={world}
          zonesBySymbol={zonesBySymbol}
          player={player}
          facing={facing}
          step={step}
          nearZoneId={nearZoneId}
          visited={visited}
          night={night}
          signLabel={t.world.sign}
          openLabel={t.world.open}
          onOpenZone={openZone}
        />
      </div>

      <div className="cm-consola-estado" role="status" aria-live="polite">
        <p id="world-status">{status}</p>
        {achievement && (
          <p className="cm-consola-logro">
            <Star size={22} weight="fill" aria-hidden="true" /> {t.world.achievement}
          </p>
        )}
      </div>

      <div className="cm-cruz" aria-label={t.world.touchControls} role="group">
        {cruz.map(({ direction, Icono }) => (
          <button
            key={direction}
            type="button"
            aria-label={t.world[direction]}
            data-hacia={direction}
            onPointerDown={(event) => {
              if (event.button === 0) startHold(direction);
            }}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onPointerCancel={stopHold}
            onContextMenu={(event) => event.preventDefault()}
            // Keyboard activation (Enter/Space) has no pointer events; detail is 0 there.
            onClick={(event) => event.detail === 0 && move(direction)}
          >
            <Icono size={26} weight="fill" aria-hidden="true" />
          </button>
        ))}
      </div>
      <button type="button" className="cm-consola-entrar" onClick={interact} disabled={!nearZoneId}>
        {t.world.enter}
      </button>

      {activeZone && <ZonePanel locale={locale} zone={activeZone} onClose={closeZone} />}
    </section>
  );
}
