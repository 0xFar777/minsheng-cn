import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { site } from "@/content/site/company";

const pinLng = site.geo.longitude;
const pinLat = site.geo.latitude;
const defaultZoom = 18;
const rasterMinZoom = 14;
const rasterMaxZoom = 19;
const pinWidth = 26;
const pinHeight = 36;
const pinRatio = 0.36;
const bubbleRatio = 0.4;
const loadTimeoutMs = 12_000;
const styleUrl = "https://tiles.openfreemap.org/styles/liberty";
const workerHref = "/maplibre-gl-worker.mjs";
const svgNs = "http://www.w3.org/2000/svg";
const pinPathD =
  "M13 0C6.4 0 1 5.2 1 11.6 1 20.2 13 36 13 36s12-15.8 12-24.4C25 5.2 19.6 0 13 0z";

type SiteMapProps = {
  name: string;
  address: string;
  onUnavailable: () => void;
};

type MapMode = "vector" | "raster";

function supportsWebGL2() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      depth: true,
      stencil: true,
    });
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function project(
  lng: number,
  lat: number,
  zoom: number,
  tileSize: number,
): [number, number] {
  const world = tileSize * 2 ** zoom;
  const x = ((lng + 180) / 360) * world;
  const rad = (lat * Math.PI) / 180;
  const y =
    (0.5 -
      Math.log((1 + Math.sin(rad)) / (1 - Math.sin(rad))) / (4 * Math.PI)) *
    world;
  return [x, y];
}

function unproject(
  x: number,
  y: number,
  zoom: number,
  tileSize: number,
): [number, number] {
  const world = tileSize * 2 ** zoom;
  const lng = (x / world) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * y) / world;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return [
    Math.max(-180, Math.min(180, lng)),
    Math.max(-85.05112878, Math.min(85.05112878, lat)),
  ];
}

function centerForPin(
  frameHeight: number,
  zoom: number,
  tileSize: number,
): [number, number] {
  if (frameHeight < 40) return [pinLng, pinLat];
  const [pinX, pinY] = project(pinLng, pinLat, zoom, tileSize);
  const [, centerLat] = unproject(
    pinX,
    pinY + (0.5 - pinRatio) * frameHeight,
    zoom,
    tileSize,
  );
  return Number.isFinite(centerLat) ? [pinLng, centerLat] : [pinLng, pinLat];
}

function bubbleStyle(frameWidth: number, frameHeight: number): CSSProperties {
  const width = Math.max(180, Math.min(240, Math.floor(frameWidth - 40)));
  const gap = Math.max(8, Math.round(frameHeight * (bubbleRatio - pinRatio)));
  return {
    position: "absolute",
    left: `${pinWidth / 2}px`,
    top: `${pinHeight + gap}px`,
    boxSizing: "border-box",
    width: `${width}px`,
    padding: "8px 12px",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 6px 18px rgba(15,23,42,.16)",
    color: "#1f2937",
    fontSize: "13px",
    lineHeight: "1.45",
    whiteSpace: "normal",
    overflowWrap: "break-word",
    transform: "translateX(-50%)",
  };
}

function createPinSvg() {
  const svg = document.createElementNS(svgNs, "svg");
  svg.setAttribute("width", String(pinWidth));
  svg.setAttribute("height", String(pinHeight));
  svg.setAttribute("viewBox", `0 0 ${pinWidth} ${pinHeight}`);
  svg.setAttribute("aria-hidden", "true");
  svg.style.display = "block";

  const path = document.createElementNS(svgNs, "path");
  path.setAttribute("fill", "#3b6cff");
  path.setAttribute("d", pinPathD);

  const circle = document.createElementNS(svgNs, "circle");
  circle.setAttribute("cx", "13");
  circle.setAttribute("cy", "11.5");
  circle.setAttribute("r", "4.5");
  circle.setAttribute("fill", "#fff");

  svg.append(path, circle);
  return svg;
}

function markerNode(
  name: string,
  address: string,
  frameWidth: number,
  frameHeight: number,
) {
  const root = document.createElement("div");
  Object.assign(root.style, {
    position: "relative",
    width: `${pinWidth}px`,
    height: `${pinHeight}px`,
    overflow: "visible",
    pointerEvents: "none",
  });

  const bubble = document.createElement("div");
  Object.assign(bubble.style, bubbleStyle(frameWidth, frameHeight));

  const title = document.createElement("strong");
  Object.assign(title.style, {
    display: "block",
    marginBottom: "2px",
    fontWeight: "600",
  });
  title.textContent = name;

  bubble.append(title, document.createTextNode(address));
  root.append(createPinSvg(), bubble);
  return root;
}

function VectorMap({
  name,
  address,
  onFallback,
}: {
  name: string;
  address: string;
  onFallback: () => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef({ name, address });
  const markerRef = useRef<Marker | null>(null);
  const fallbackRef = useRef(onFallback);
  labelRef.current = { name, address };
  fallbackRef.current = onFallback;

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let cancelled = false;
    let removed = false;
    let styleLoaded = false;
    let userMoved = false;
    let map: MapLibreMap | null = null;
    let observer: ResizeObserver | null = null;
    let timeoutId: number | null = null;

    const clearTimer = () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
        timeoutId = null;
      }
    };

    const cleanup = () => {
      if (removed) return;
      removed = true;
      clearTimer();
      observer?.disconnect();
      markerRef.current = null;
      map?.remove();
      map = null;
    };

    const fail = () => {
      if (cancelled || removed) return;
      cleanup();
      fallbackRef.current();
    };

    const vectorCenter = () =>
      centerForPin(frame.clientHeight, defaultZoom, 512);

    const paint = () => {
      const element = markerRef.current?.getElement();
      if (!element) return;
      const label = labelRef.current;
      element.replaceChildren(
        markerNode(
          label.name,
          label.address,
          frame.clientWidth,
          frame.clientHeight,
        ),
      );
    };

    if (!supportsWebGL2()) {
      fail();
      return;
    }

    import("maplibre-gl")
      .then((maplibre) => {
        if (cancelled || removed) return;
        maplibre.setWorkerUrl(workerHref);
        try {
          map = new maplibre.Map({
            container: frame,
            style: styleUrl,
            center: vectorCenter(),
            zoom: defaultZoom,
            attributionControl: { compact: false },
          });
        } catch {
          fail();
          return;
        }
        timeoutId = window.setTimeout(() => {
          if (!styleLoaded) fail();
        }, loadTimeoutMs);
        map.on("dragstart", (event) => {
          if (event.originalEvent) userMoved = true;
        });
        map.on("zoomstart", (event) => {
          if (event.originalEvent) userMoved = true;
        });
        map.on("style.load", () => {
          if (cancelled || removed || !map || markerRef.current) return;
          styleLoaded = true;
          clearTimer();
          const label = labelRef.current;
          const element = document.createElement("div");
          element.append(
            markerNode(
              label.name,
              label.address,
              frame.clientWidth,
              frame.clientHeight,
            ),
          );
          const marker = new maplibre.Marker({ element, anchor: "bottom" })
            .setLngLat([pinLng, pinLat])
            .addTo(map);
          markerRef.current = marker;
          if (!userMoved) {
            map.jumpTo({ center: vectorCenter(), zoom: defaultZoom });
          }
        });
        map.on("error", () => {
          if (cancelled || removed || styleLoaded) return;
          fail();
        });
        observer = new ResizeObserver(() => {
          if (!map || removed) return;
          map.resize();
          if (!userMoved) {
            map.jumpTo({ center: vectorCenter(), zoom: defaultZoom });
          }
          paint();
        });
        observer.observe(frame);
      })
      .catch(() => {
        fail();
      });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const element = markerRef.current?.getElement();
    if (!frame || !element) return;
    element.replaceChildren(
      markerNode(name, address, frame.clientWidth, frame.clientHeight),
    );
  }, [address, name]);

  return <div ref={frameRef} className="absolute inset-0 h-full w-full" />;
}

function RasterMap({ name, address, onUnavailable }: SiteMapProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const unavailableRef = useRef(onUnavailable);
  unavailableRef.current = onUnavailable;

  const [size, setSize] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState(defaultZoom);
  const [center, setCenter] = useState<[number, number]>([pinLng, pinLat]);
  const [dragging, setDragging] = useState(false);

  const userMovedRef = useRef(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    zoom: number;
  } | null>(null);
  const wheelStampRef = useRef(0);
  const loadedTilesRef = useRef(0);
  const failedKeysRef = useRef(new Set<string>());
  const failedOutRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const triggerUnavailable = useCallback(() => {
    if (failedOutRef.current) return;
    failedOutRef.current = true;
    clearTimer();
    unavailableRef.current();
  }, [clearTimer]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const syncSize = () => {
      const width = frame.clientWidth;
      const height = frame.clientHeight;
      if (width <= 0 || height <= 0) return;
      setSize((prev) =>
        prev.width === width && prev.height === height
          ? prev
          : { width, height },
      );
      if (!userMovedRef.current) {
        setCenter(centerForPin(height, defaultZoom, 256));
      }
    };

    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (size.width <= 0 || size.height <= 0 || loadedTilesRef.current > 0)
      return;
    timeoutRef.current = window.setTimeout(() => {
      if (loadedTilesRef.current === 0) triggerUnavailable();
    }, loadTimeoutMs);
    return clearTimer;
  }, [clearTimer, size.height, size.width, triggerUnavailable]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY === 0) return;
      event.preventDefault();
      const now = Date.now();
      if (now - wheelStampRef.current < 160) return;
      wheelStampRef.current = now;
      userMovedRef.current = true;
      setZoom((current) =>
        Math.max(
          rasterMinZoom,
          Math.min(rasterMaxZoom, current + (event.deltaY < 0 ? 1 : -1)),
        ),
      );
    };
    frame.addEventListener("wheel", onWheel, { passive: false });
    return () => frame.removeEventListener("wheel", onWheel);
  }, []);

  const tiles: Array<{ key: string; url: string; left: number; top: number }> =
    [];
  let pinLeft = 0;
  let pinTop = 0;

  if (size.width > 0 && size.height > 0) {
    const [cx, cy] = project(center[0], center[1], zoom, 256);
    const viewLeft = cx - size.width / 2;
    const viewTop = cy - size.height / 2;
    const [px, py] = project(pinLng, pinLat, zoom, 256);
    pinLeft = px - viewLeft;
    pinTop = py - viewTop;

    const tileCount = 2 ** zoom;
    const minX = Math.floor(viewLeft / 256);
    const maxX = Math.floor((viewLeft + size.width) / 256);
    const minY = Math.max(0, Math.floor(viewTop / 256));
    const maxY = Math.min(
      tileCount - 1,
      Math.floor((viewTop + size.height) / 256),
    );

    for (let tx = minX; tx <= maxX; tx += 1) {
      const wrappedX = ((tx % tileCount) + tileCount) % tileCount;
      for (let ty = minY; ty <= maxY; ty += 1) {
        tiles.push({
          key: `${zoom}-${tx}-${ty}`,
          url: `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${ty}.png`,
          left: tx * 256 - viewLeft,
          top: ty * 256 - viewTop,
        });
      }
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const [originX, originY] = project(center[0], center[1], zoom, 256);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX,
      originY,
      zoom,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) userMovedRef.current = true;
    setCenter(unproject(drag.originX - dx, drag.originY - dy, drag.zoom, 256));
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const stepZoom = (delta: number) => {
    userMovedRef.current = true;
    setZoom((current) =>
      Math.max(rasterMinZoom, Math.min(rasterMaxZoom, current + delta)),
    );
  };

  return (
    <div
      ref={frameRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`absolute inset-0 h-full w-full select-none overflow-hidden bg-[#f2efe9] touch-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {tiles.map((tile) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={tile.key}
          src={tile.url}
          alt=""
          width={256}
          height={256}
          draggable={false}
          decoding="async"
          onLoad={() => {
            loadedTilesRef.current += 1;
            clearTimer();
          }}
          onError={() => {
            failedKeysRef.current.add(tile.key);
            if (
              loadedTilesRef.current === 0 &&
              tiles.length > 0 &&
              failedKeysRef.current.size >= tiles.length
            ) {
              triggerUnavailable();
            }
          }}
          style={{
            position: "absolute",
            left: `${tile.left}px`,
            top: `${tile.top}px`,
            width: "256px",
            height: "256px",
            maxWidth: "none",
            pointerEvents: "none",
          }}
        />
      ))}

      {size.width > 0 && size.height > 0 ? (
        <div
          style={{
            position: "absolute",
            left: `${pinLeft}px`,
            top: `${pinTop}px`,
            width: `${pinWidth}px`,
            height: `${pinHeight}px`,
            transform: "translate(-50%, -100%)",
            overflow: "visible",
            pointerEvents: "none",
          }}
        >
          <svg
            width={pinWidth}
            height={pinHeight}
            viewBox={`0 0 ${pinWidth} ${pinHeight}`}
            aria-hidden="true"
            style={{ display: "block" }}
          >
            <path fill="#3b6cff" d={pinPathD} />
            <circle cx="13" cy="11.5" r="4.5" fill="#fff" />
          </svg>
          <div style={bubbleStyle(size.width, size.height)}>
            <strong
              style={{ display: "block", marginBottom: "2px", fontWeight: 600 }}
            >
              {name}
            </strong>
            {address}
          </div>
        </div>
      ) : null}

      <div
        onPointerDown={(event) => event.stopPropagation()}
        className="absolute right-3 top-3 z-10 flex flex-col overflow-hidden rounded-sm border border-border bg-bg/95 shadow-card"
      >
        <button
          type="button"
          aria-label="Zoom in"
          disabled={zoom >= rasterMaxZoom}
          onClick={() => stepZoom(1)}
          className="flex h-8 w-8 items-center justify-center border-b border-border text-base font-medium text-ink hover:bg-muted disabled:opacity-40"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          disabled={zoom <= rasterMinZoom}
          onClick={() => stepZoom(-1)}
          className="flex h-8 w-8 items-center justify-center text-base font-medium text-ink hover:bg-muted disabled:opacity-40"
        >
          −
        </button>
      </div>

      <div
        onPointerDown={(event) => event.stopPropagation()}
        className="absolute bottom-0 right-0 z-10 bg-white/75 px-2 py-0.5 text-[11px] leading-4 text-[#333]"
      >
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="underline-offset-2 hover:underline"
        >
          © OpenStreetMap
        </a>
      </div>
    </div>
  );
}

export function SiteMap({ name, address, onUnavailable }: SiteMapProps) {
  const [mode, setMode] = useState<MapMode>("vector");

  if (mode === "raster") {
    return (
      <RasterMap name={name} address={address} onUnavailable={onUnavailable} />
    );
  }

  return (
    <VectorMap
      name={name}
      address={address}
      onFallback={() => setMode("raster")}
    />
  );
}
