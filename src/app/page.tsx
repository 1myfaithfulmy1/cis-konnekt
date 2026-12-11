"use client";

import { useMemo, useState } from "react";
import { Music, MapPinned, Banknote } from "lucide-react";
import { GENRE_OPTIONS } from "@/data/genres";
import { ru } from "@/content/ru";
import { brand } from "@/config/brand";
import { ClientOnly } from "@/components/ClientOnly";
import { FeedSkeleton } from "@/components/FeedSkeleton";
import { EventCard } from "@/components/EventCard";
import { LockedEventCard } from "@/components/LockedEventCard";
import { EmptyState } from "@/components/EmptyState";
import { SelectField } from "@/components/SelectField";
import { DistrictMapPicker } from "@/components/DistrictMapPicker";
import { DEFAULT_FILTERS, filterEvents, type DateTab, type PriceFilter } from "@/lib/filterEvents";
import { useRemoteData } from "@/hooks/useRemoteData";
import { useSession } from "@/hooks/useSession";
import { usePersonalData } from "@/hooks/usePersonalData";
import type { Genre } from "@/types";

const TABS: { value: DateTab; label: string }[] = [
  { value: "today", label: ru.feed.tabs.today },
  { value: "tomorrow", label: ru.feed.tabs.tomorrow },
  { value: "weekend", label: ru.feed.tabs.weekend },
  { value: "all", label: ru.feed.tabs.all },
];

export default function FeedPage() {
  return (
    <ClientOnly fallback={<FeedSkeleton />}>
      <FeedContent />
    </ClientOnly>
  );
}

function FeedContent() {
  const { events, friends, loading, error } = useRemoteData();
  const { user, loading: sessionLoading } = useSession();
  const { openedEventIds, loading: personalLoading } = usePersonalData(
    sessionLoading ? undefined : (user?.id ?? null)
  );
  const [tab, setTab] = useState<DateTab>(DEFAULT_FILTERS.tab);
  const [genre, setGenre] = useState<Genre | "all">(DEFAULT_FILTERS.genre);
  const [district, setDistrict] = useState<string>(DEFAULT_FILTERS.district);
  const [price, setPrice] = useState<PriceFilter>(DEFAULT_FILTERS.price);
  const [districtMapOpen, setDistrictMapOpen] = useState(false);

  const visibleEvents = useMemo(
    () => filterEvents(events, { tab, genre, district, price }),
    [events, tab, genre, district, price]
  );

  if (loading || sessionLoading || personalLoading) return <FeedSkeleton />;
  if (error) {
    return (
      <div className="px-4 pt-6 md:mx-auto md:max-w-7xl md:px-6">
        <EmptyState title="Не удалось загрузить ленту" hint="Проверь соединение и обнови страницу" />
      </div>
    );
  }

  const genreOptions = [{ value: "all", label: ru.feed.filters.genreAll }, ...GENRE_OPTIONS];
  const priceOptions = [
    { value: "all", label: ru.feed.filters.priceAll },
    { value: "free", label: ru.feed.filters.priceFree },
    { value: "under500", label: ru.feed.filters.priceUnder500 },
    { value: "under1000", label: ru.feed.filters.priceUnder1000 },
  ];

  return (
    <div className="px-4 pb-4 pt-4 md:mx-auto md:max-w-7xl md:px-6 md:py-6">
      <p className="mb-3 font-display text-sm text-muted md:hidden">{brand.name}</p>

      <div className="md:max-w-xl">
        <div className="flex gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={`min-h-[44px] flex-1 rounded-xl text-[11px] font-semibold uppercase tracking-wide transition-[background-color,box-shadow] duration-200 ${
                tab === t.value ? "glow-accent bg-accent text-accent-ink" : "bg-surface text-muted"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-2 flex gap-2">
          <SelectField
            ariaLabel={ru.feed.filters.genreAll}
            value={genre}
            onChange={(v) => setGenre(v as Genre | "all")}
            options={genreOptions}
            icon={Music}
          />
          <button
            type="button"
            onClick={() => setDistrictMapOpen(true)}
            className="flex min-h-[40px] flex-1 items-center gap-1.5 truncate rounded-xl border border-border bg-surface-2 px-3 text-xs text-foreground transition-colors duration-150 hover:border-accent/60"
          >
            <MapPinned size={14} className="shrink-0 text-muted" />
            <span className="truncate">{district === "all" ? ru.feed.filters.districtAll : district}</span>
          </button>
          <SelectField
            ariaLabel={ru.feed.filters.priceAll}
            value={price}
            onChange={(v) => setPrice(v as PriceFilter)}
            options={priceOptions}
            icon={Banknote}
          />
        </div>
      </div>

      {visibleEvents.length === 0 ? (
        <div className="mt-4">
          <EmptyState title={ru.feed.empty.title} hint={ru.feed.empty.hint} />
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {visibleEvents.map((event) =>
            event.isPrivate && !openedEventIds.includes(event.id) ? (
              <LockedEventCard key={event.id} genre={event.genre} />
            ) : (
              <EventCard key={event.id} event={event} friends={friends} />
            )
          )}
        </div>
      )}

      {districtMapOpen ? (
        <DistrictMapPicker
          value={district}
          onSelect={(d) => {
            setDistrict(d);
            setDistrictMapOpen(false);
          }}
          onClose={() => setDistrictMapOpen(false)}
        />
      ) : null}
    </div>
  );
}
