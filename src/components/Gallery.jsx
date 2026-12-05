import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Camera, Film } from "lucide-react";
import { services } from "../data/services";
import SmartImage from "./SmartImage";
import Reveal from "./Reveal";

function normalizeMedia(item) {
  if (Array.isArray(item.media) && item.media.length > 0) return item.media;
  if (item.src) return [{ type: item.type || "image", src: item.src, alt: item.title }];
  return [];
}

function getCategories(item) {
  if (Array.isArray(item.categories) && item.categories.length > 0) return item.categories;
  return item.category ? [item.category] : [];
}

function summarizeMedia(media) {
  const images = media.filter((m) => m.type !== "video").length;
  const videos = media.filter((m) => m.type === "video").length;
  const parts = [];
  if (images) parts.push(`${images} ${images === 1 ? "photo" : "photos"}`);
  if (videos) parts.push(`${videos} ${videos === 1 ? "video" : "videos"}`);
  return parts.join(" · ");
}

function SmartVideo({ src, className = "", autoPlay = false }) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-navy-900 p-4 text-center text-white/70 ${className}`}>
        <Film size={40} />
        <span className="text-xs font-medium">Video coming soon</span>
      </div>
    );
  }
  return (
    <video
      src={src}
      controls
      autoPlay={autoPlay}
      playsInline
      preload="metadata"
      onError={() => setErr(true)}
      className={`bg-black object-contain ${className}`}
    />
  );
}

function GalleryCard({ item, onOpen }) {
  const media = normalizeMedia(item);
  const cats = getCategories(item);
  const matchedServices = cats.map((id) => services.find((s) => s.id === id)).filter(Boolean);
  const scrollerRef = useRef(null);
  const [slide, setSlide] = useState(0);

  const goTo = (index) => {
    const el = scrollerRef.current;
    if (!el || media.length === 0) return;
    const target = (index + media.length) % media.length;
    el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
    setSlide(target);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== slide && idx >= 0 && idx < media.length) {
      setSlide(idx);
    }
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="group relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
          aria-label={`${item.title} media gallery`}
        >
          {media.map((m, idx) => (
            <div key={m.src + idx} className="relative h-full w-full shrink-0 snap-center">
              {m.type === "video" ? (
                <SmartVideo src={m.src} className="h-full w-full" />
              ) : (
                <button
                  type="button"
                  onClick={() => onOpen(item, idx)}
                  className="block h-full w-full cursor-zoom-in text-left"
                  aria-label={`Enlarge ${item.title} (${idx + 1} of ${media.length})`}
                >
                  <SmartImage
                    src={m.src}
                    alt={m.alt || item.title}
                    Icon={Camera}
                    fit={m.fit}
                    className="h-full w-full transition duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              )}
            </div>
          ))}
        </div>

        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(slide - 1);
              }}
              aria-label="Previous media"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-navy-900/75 p-1.5 text-white backdrop-blur transition hover:bg-navy-900"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(slide + 1);
              }}
              aria-label="Next media"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-navy-900/75 p-1.5 text-white backdrop-blur transition hover:bg-navy-900"
            >
              <ChevronRight size={18} />
            </button>

            <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5">
              {media.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goTo(idx);
                  }}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`pointer-events-auto h-2 rounded-full transition-all ${
                    idx === slide ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <div className="pointer-events-none absolute right-2.5 top-2.5 flex items-center gap-1.5">
          {media.length > 1 && (
            <span className="rounded-full bg-navy-900/75 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur">
              {slide + 1} / {media.length}
            </span>
          )}
          <button
            type="button"
            onClick={() => onOpen(item, slide)}
            aria-label={`View ${item.title} fullscreen`}
            className="pointer-events-auto rounded-full bg-navy-900/75 p-1.5 text-white backdrop-blur transition hover:bg-brand"
          >
            {media[slide]?.type === "video" ? <Film size={15} /> : <ZoomIn size={15} />}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {matchedServices.length > 0 ? (
              matchedServices.map((s) => (
                <span key={s.id} className="rounded bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
                  {s.waName}
                </span>
              ))
            ) : (
              <span className="rounded bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
                {item.category}
              </span>
            )}
          </div>
          {media.length > 0 && (
            <span className="text-xs font-medium text-slate-400">
              {summarizeMedia(media)}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900">{item.title}</h3>
        {item.description && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
        )}
      </div>
    </article>
  );
}

export default function Gallery({ items }) {
  const [cat, setCat] = useState("all");
  const [lightbox, setLightbox] = useState(null); // { item, index }
  const list = cat === "all" ? items : items.filter((i) => getCategories(i).includes(cat));
  const tabs = [{ id: "all", waName: "All" }, ...services];
  const counts = items.reduce((acc, item) => {
    for (const c of getCategories(item)) {
      acc[c] = (acc[c] || 0) + 1;
    }
    return acc;
  }, {});

  const groupedSections = [];
  const sectionMap = new Map();
  for (const item of list) {
    const key = item.section || "Completed Work";
    if (!sectionMap.has(key)) {
      const group = { name: key, items: [] };
      sectionMap.set(key, group);
      groupedSections.push(group);
    }
    sectionMap.get(key).items.push(item);
  }

  const activeMedia = lightbox ? normalizeMedia(lightbox.item) : [];
  const currentMedia = lightbox ? activeMedia[lightbox.index] : null;

  useEffect(() => {
    if (!lightbox) return;
    const total = normalizeMedia(lightbox.item).length;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight" && total > 1) {
        setLightbox((prev) => (prev ? { ...prev, index: (prev.index + 1) % total } : null));
      }
      if (e.key === "ArrowLeft" && total > 1) {
        setLightbox((prev) => (prev ? { ...prev, index: (prev.index - 1 + total) % total } : null));
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const count = t.id === "all" ? items.length : (counts[t.id] || 0);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setCat(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                cat === t.id
                  ? "border-brand bg-brand text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-brand"
              }`}
            >
              <span>{t.waName}</span>
              {count > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs font-semibold leading-none ${
                    cat === t.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {groupedSections.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          More project photos and videos for this category will be added soon.
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {groupedSections.map((group) => (
            <div key={group.name}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1 rounded-full bg-brand" aria-hidden="true" />
                  <h2 className="text-2xl font-bold text-navy-900">{group.name}</h2>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {group.items.length} {group.items.length === 1 ? "project" : "projects"}
                </span>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, i) =>
                  cat === "all" ? (
                    <Reveal key={item.id || item.title + i} delay={(i % 3) * 80} className="h-full">
                      <GalleryCard
                        item={item}
                        onOpen={(selectedItem, idx) => setLightbox({ item: selectedItem, index: idx })}
                      />
                    </Reveal>
                  ) : (
                    <div key={item.id || item.title + i} className="h-full">
                      <GalleryCard
                        item={item}
                        onOpen={(selectedItem, idx) => setLightbox({ item: selectedItem, index: idx })}
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {lightbox && currentMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.item.title}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Close"
            onClick={() => setLightbox(null)}
          >
            <X size={24} />
          </button>

          {activeMedia.length > 1 && (
            <button
              type="button"
              className="absolute left-3 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) => ({
                  ...prev,
                  index: (prev.index - 1 + activeMedia.length) % activeMedia.length,
                }));
              }}
            >
              <ChevronLeft size={30} />
            </button>
          )}

          <figure className="max-w-4xl text-center" onClick={(e) => e.stopPropagation()}>
            {currentMedia.type === "video" ? (
              <SmartVideo
                src={currentMedia.src}
                autoPlay
                className="mx-auto max-h-[75vh] max-w-full rounded-lg"
              />
            ) : (
              <img
                src={currentMedia.src}
                alt={currentMedia.alt || lightbox.item.title}
                className="mx-auto max-h-[75vh] max-w-full rounded-lg object-contain"
              />
            )}
            <figcaption className="mt-4">
              <div className="text-base font-semibold text-white">
                {lightbox.item.title}
                {activeMedia.length > 1 && (
                  <span className="ml-2 text-xs font-normal text-slate-400">
                    ({lightbox.index + 1} / {activeMedia.length})
                  </span>
                )}
              </div>
              {lightbox.item.description && (
                <p className="mx-auto mt-1 max-w-2xl text-sm text-slate-300">
                  {lightbox.item.description}
                </p>
              )}
            </figcaption>
          </figure>

          {activeMedia.length > 1 && (
            <button
              type="button"
              className="absolute right-3 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) => ({
                  ...prev,
                  index: (prev.index + 1) % activeMedia.length,
                }));
              }}
            >
              <ChevronRight size={30} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
