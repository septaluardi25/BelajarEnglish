import { useEffect, useMemo, useState } from 'react';
import type { VerbEntry, VerbPattern } from '../../shared/schemas.js';
import { AudioButton } from '../components/common/AudioButton.js';
import { ErrorState } from '../components/common/ErrorState.js';
import { Icon } from '../components/common/Icon.js';
import { LoadingState } from '../components/common/LoadingState.js';
import { useVerbs } from '../hooks/useVerbs.js';

type TypeFilter = 'all' | 'irregular' | 'regular';
type PatternFilter = 'all' | Exclude<VerbPattern, 'REGULAR'>;

const PATTERN_LABELS: Record<VerbPattern, string> = {
  AAA: 'AAA · Tetap',
  ABB: 'ABB · V2=V3',
  ABC: 'ABC · Beda',
  ABA: 'ABA · V1=V3',
  REGULAR: 'Regular · -ed',
};

function getTrioAudioText(verb: VerbEntry): string {
  const v1Text = verb.v1AudioText ?? verb.v1;
  const v2Text = verb.v2AudioText ?? verb.v2;
  const v3Text = verb.v3AudioText ?? verb.v3;
  return `${v1Text}, ${v2Text}, ${v3Text}`;
}

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return isDesktop;
}

const PAGE_SIZE = 20;

export function VerbDictionaryPage() {
  const isDesktop = useIsDesktop();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [patternFilter, setPatternFilter] = useState<PatternFilter>('all');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const { data: verbs, isLoading, isError, error, refetch } = useVerbs();

  const counts = useMemo(() => {
    const list = verbs ?? [];
    const irregular = list.filter((v) => v.type === 'irregular').length;
    const regular = list.filter((v) => v.type === 'regular').length;
    return { total: list.length, irregular, regular };
  }, [verbs]);

  const filteredVerbs = useMemo(() => {
    const list = verbs ?? [];
    const query = search.trim().toLowerCase();

    return list.filter((verb) => {
      if (typeFilter !== 'all' && verb.type !== typeFilter) {
        return false;
      }
      if (
        typeFilter === 'irregular' &&
        patternFilter !== 'all' &&
        verb.pattern !== patternFilter
      ) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        verb.v1.toLowerCase().includes(query) ||
        verb.v2.toLowerCase().includes(query) ||
        verb.v3.toLowerCase().includes(query) ||
        verb.meaningId.toLowerCase().includes(query) ||
        verb.exampleEn.toLowerCase().includes(query)
      );
    });
  }, [verbs, search, typeFilter, patternFilter]);

  const isSearching = search.trim().length > 0;
  const visibleVerbs = useMemo(
    () => (isSearching ? filteredVerbs : filteredVerbs.slice(0, visibleLimit)),
    [filteredVerbs, isSearching, visibleLimit]
  );
  const remainingCount = filteredVerbs.length - visibleVerbs.length;

  if (isLoading) {
    return <LoadingState message="Memuat kamus kata kerja..." cards={6} />;
  }

  if (isError || !verbs) {
    return (
      <ErrorState
        message={error instanceof Error ? error.message : undefined}
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  const handleTypeChange = (nextType: TypeFilter) => {
    setTypeFilter(nextType);
    setVisibleLimit(PAGE_SIZE);
    if (nextType !== 'irregular') {
      setPatternFilter('all');
    }
  };

  const handlePatternChange = (nextPattern: PatternFilter) => {
    setPatternFilter(nextPattern);
    setVisibleLimit(PAGE_SIZE);
  };

  const resetFilters = () => {
    setSearch('');
    setTypeFilter('all');
    setPatternFilter('all');
    setVisibleLimit(PAGE_SIZE);
  };

  return (
    <div className="overflow-x-clip">
      {/* Pastel Pink Header */}
      <section className="bg-gradient-to-b from-pink-200 via-pink-100/70 to-canvas py-8 lg:py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-pink-400/50 bg-surface/90 px-3.5 py-1 text-xs font-semibold text-pink-700">
              <Icon name="translate" className="text-[15px] text-pink-600" />
              Referensi Cepat Kata Kerja
            </span>
            <h1 className="text-[26px] leading-tight font-extrabold text-ink-900 text-balance lg:text-[34px]">
              Kamus Kata Kerja (Verb 1, 2, 3)
            </h1>
            <p className="max-w-prose text-base leading-relaxed text-ink-600 text-pretty">
              Cari dan dengarkan pelafalan {counts.total} kata kerja dasar
              bahasa Inggris lengkap dengan bentuk dasar (V1), lampau (V2), dan
              past participle (V3).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_2px_6px_rgba(219,39,119,0.05)]">
              <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
                Verb 1 (Base)
              </p>
              <p className="mt-1 text-sm text-ink-600">
                Bentuk dasar untuk Simple Present &amp; setelah{' '}
                <strong className="font-semibold text-ink-900">
                  do/does/did/will
                </strong>
                .
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_2px_6px_rgba(219,39,119,0.05)]">
              <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
                Verb 2 (Simple Past)
              </p>
              <p className="mt-1 text-sm text-ink-600">
                Bentuk lampau untuk kalimat positif{' '}
                <strong className="font-semibold text-ink-900">
                  Simple Past Tense
                </strong>
                .
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_2px_6px_rgba(219,39,119,0.05)]">
              <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
                Verb 3 (Past Participle)
              </p>
              <p className="mt-1 text-sm text-ink-600">
                Dipakai bersama{' '}
                <strong className="font-semibold text-ink-900">
                  have/has/had
                </strong>{' '}
                dan kalimat pasif.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search, Filters & Verb List */}
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Search Input & Main Type Filters */}
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 shadow-[0_2px_6px_rgba(219,39,119,0.05)] sm:p-5">
          <div className="relative">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[20px] text-ink-500"
            />
            <input
              type="search"
              maxLength={100}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari verb (mis. go, went, makan, belajar)..."
              aria-label="Cari kata kerja bahasa Inggris atau arti bahasa Indonesia"
              className="h-12 w-full rounded-xl border border-border bg-canvas/50 pr-11 pl-11 text-base text-ink-900 placeholder:text-ink-500/70 transition-colors focus:border-pink-600 focus:bg-surface focus:ring-2 focus:ring-pink-200 focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-pink-50 hover:text-ink-900"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter jenis kata kerja"
            >
              {(
                [
                  { id: 'all', label: `Semua (${counts.total})` },
                  {
                    id: 'irregular',
                    label: `Irregular (${counts.irregular})`,
                  },
                  { id: 'regular', label: `Regular (${counts.regular})` },
                ] as const
              ).map((option) => {
                const active = typeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTypeChange(option.id)}
                    className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                      active
                        ? 'border border-pink-600 bg-pink-600 text-white'
                        : 'border border-border bg-surface text-ink-600 hover:border-pink-400 hover:bg-pink-50 hover:text-ink-900'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-semibold text-ink-500 tabular-nums">
              Menampilkan {visibleVerbs.length} dari {filteredVerbs.length}{' '}
              kata kerja
            </p>
          </div>

          {typeFilter === 'irregular' ? (
            <div
              className="flex flex-wrap items-center gap-2 border-t border-border pt-3"
              role="group"
              aria-label="Filter pola irregular verbs"
            >
              <span className="text-xs font-semibold text-ink-500">Pola:</span>
              {(
                [
                  { id: 'all', label: 'Semua Pola' },
                  { id: 'AAA', label: 'AAA (Tetap)' },
                  { id: 'ABB', label: 'ABB (V2 = V3)' },
                  { id: 'ABC', label: 'ABC (Semua Beda)' },
                  { id: 'ABA', label: 'ABA (V1 = V3)' },
                ] as const
              ).map((pat) => {
                const active = patternFilter === pat.id;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handlePatternChange(pat.id)}
                    className={`inline-flex min-h-[36px] items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                      active
                        ? 'border border-pink-600 bg-pink-100 text-pink-800'
                        : 'border border-border bg-canvas text-ink-600 hover:border-pink-400 hover:bg-pink-50'
                    }`}
                  >
                    {pat.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Empty State */}
        {filteredVerbs.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-xs sm:p-12">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-200 bg-pink-50 text-pink-600">
              <Icon name="search_off" className="text-[28px]" />
            </div>
            <h2 className="mb-2 text-lg font-bold text-ink-900">
              Kata Kerja Tidak Ditemukan
            </h2>
            <p className="mx-auto mb-6 max-w-md text-sm text-ink-600">
              Coba kata kunci lain (misalnya &quot;go&quot;, &quot;eat&quot;,
              atau &quot;makan&quot;) atau reset filter yang aktif.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
            >
              Reset Pencarian
            </button>
          </div>
        ) : !isDesktop ? (
          /* Mobile Card Layout (< 768px) — Mounts only on mobile */
          <div className="flex flex-col gap-3">
            {visibleVerbs.map((verb) => (
              <article
                key={verb.id}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-[0_2px_6px_rgba(219,39,119,0.05)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        verb.type === 'irregular'
                          ? 'border border-pink-200 bg-pink-50 text-pink-700'
                          : 'border border-success-border bg-success-soft text-success'
                      }`}
                    >
                      {PATTERN_LABELS[verb.pattern]}
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-ink-900">
                      {verb.meaningId}
                    </p>
                  </div>
                  <AudioButton
                    text={getTrioAudioText(verb)}
                    label={`Putar V1 V2 V3 ${verb.v1}`}
                    speechId={`verb-trio-${verb.id}`}
                    size="compact"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-start gap-1.5 rounded-xl border border-pink-100 bg-canvas p-2.5">
                    <span className="text-[11px] font-bold text-pink-600">
                      V1
                    </span>
                    <span className="break-words text-sm font-bold text-ink-900">
                      {verb.v1}
                    </span>
                    <AudioButton
                      text={verb.v1AudioText ?? verb.v1}
                      label={verb.v1}
                      speechId={`verb-m-v1-${verb.id}`}
                      size="compact"
                    />
                  </div>
                  <div className="flex flex-col items-start gap-1.5 rounded-xl border border-pink-100 bg-canvas p-2.5">
                    <span className="text-[11px] font-bold text-pink-600">
                      V2
                    </span>
                    <span className="break-words text-sm font-bold text-ink-900">
                      {verb.v2}
                    </span>
                    <AudioButton
                      text={verb.v2AudioText ?? verb.v2}
                      label={verb.v2}
                      speechId={`verb-m-v2-${verb.id}`}
                      size="compact"
                    />
                  </div>
                  <div className="flex flex-col items-start gap-1.5 rounded-xl border border-pink-100 bg-canvas p-2.5">
                    <span className="text-[11px] font-bold text-pink-600">
                      V3
                    </span>
                    <span className="break-words text-sm font-bold text-ink-900">
                      {verb.v3}
                    </span>
                    <AudioButton
                      text={verb.v3AudioText ?? verb.v3}
                      label={verb.v3}
                      speechId={`verb-m-v3-${verb.id}`}
                      size="compact"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-border pt-3">
                  <AudioButton
                    text={verb.exampleAudioText ?? verb.exampleEn}
                    label={verb.exampleEn}
                    speechId={`verb-m-ex-${verb.id}`}
                    size="compact"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink-900">
                      {verb.exampleEn}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-600">
                      {verb.exampleId}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Desktop & Tablet Table Layout (>= 768px) — Mounts only on desktop */
          <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-[0_2px_6px_rgba(219,39,119,0.05)]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-pink-100 text-pink-800">
                  <th
                    scope="col"
                    className="px-4 py-3 text-sm font-semibold whitespace-nowrap"
                  >
                    Verb 1 (Base)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-sm font-semibold whitespace-nowrap"
                  >
                    Verb 2 (Past)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-sm font-semibold whitespace-nowrap"
                  >
                    Verb 3 (Participle)
                  </th>
                  <th scope="col" className="px-4 py-3 text-sm font-semibold">
                    Arti &amp; Contoh Kalimat
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-sm font-semibold whitespace-nowrap"
                  >
                    Pola
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visibleVerbs.map((verb) => (
                  <tr
                    key={verb.id}
                    className="transition-colors duration-150 hover:bg-canvas"
                  >
                    <td className="px-4 py-3 align-middle whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <AudioButton
                          text={verb.v1AudioText ?? verb.v1}
                          label={verb.v1}
                          speechId={`verb-d-v1-${verb.id}`}
                          size="compact"
                        />
                        <span className="font-semibold text-ink-900">
                          {verb.v1}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <AudioButton
                          text={verb.v2AudioText ?? verb.v2}
                          label={verb.v2}
                          speechId={`verb-d-v2-${verb.id}`}
                          size="compact"
                        />
                        <span className="font-semibold text-ink-900">
                          {verb.v2}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <AudioButton
                          text={verb.v3AudioText ?? verb.v3}
                          label={verb.v3}
                          speechId={`verb-d-v3-${verb.id}`}
                          size="compact"
                        />
                        <span className="font-semibold text-ink-900">
                          {verb.v3}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <p className="text-sm font-semibold text-ink-900">
                        {verb.meaningId}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <AudioButton
                          text={verb.exampleAudioText ?? verb.exampleEn}
                          label={verb.exampleEn}
                          speechId={`verb-d-ex-${verb.id}`}
                          size="compact"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-ink-900">
                            {verb.exampleEn}
                          </p>
                          <p className="text-xs text-ink-500">
                            {verb.exampleId}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                          verb.type === 'irregular'
                            ? 'border border-pink-200 bg-pink-50 text-pink-700'
                            : 'border border-success-border bg-success-soft text-success'
                        }`}
                      >
                        {PATTERN_LABELS[verb.pattern]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {remainingCount > 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(219,39,119,0.2)] transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 sm:w-auto"
            >
              <Icon name="expand_more" className="text-[18px]" />
              <span>
                Tampilkan {Math.min(PAGE_SIZE, remainingCount)} Berikutnya
                (tersisa {remainingCount})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setVisibleLimit(filteredVerbs.length)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-pink-400 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 sm:w-auto"
            >
              <span>Tampilkan Semua ({filteredVerbs.length})</span>
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
