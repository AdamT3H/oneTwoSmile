"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import styles from "./AllServices.module.css";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { Service, Category } from "../../types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import EasyWeekIntegration from "@/components/EasyWeekIntegration";

function BeforeAfterGallery({
  photos
}: {
  photos: string[];
}) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = photos.length;

  useEffect(() => {
    if (total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % total);
    }, 10000);

    return () => clearTimeout(timer);
  }, [index, total, 10000]);

  if (total === 0) return null;

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) go(diff < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  return (
    <div className={styles.gallery}>
      <div
        className={styles.stage}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {photos.map((src, i) => (
          <div
            key={src + i}
            className={`${styles.slide} ${i === index ? styles.slideActive : ""}`}
            aria-hidden={i !== index}
          >
            <Image
              src={src}
              alt={`Фото до та після процедури ${i + 1}`}
              fill
              sizes="(max-width: 480px) 90vw, 380px"
              className={styles.slideImg}
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <div className={styles.dots}>
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`${i + 1} / ${total}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function AllServices({
  services,
  categories,
}: {
  services: Service[];
  categories: Category[];
}) {
  const [expandedServices, setExpandedServices] = useState<Record<number, boolean>>({});
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [highlightedService, setHighlightedService] = useState<number | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categoryParam = searchParams.get("category");
  const parsed = categoryParam ? Number(categoryParam) : null;
  const selected = parsed !== null && !Number.isNaN(parsed) ? parsed : null;

  const { t, i18n } = useTranslation("service");
  const lang = i18n.language;

  const updateArrows = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  const scrollList = (dir: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const selectCategory = (id: number | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id === null) params.delete("category");
    else params.set("category", String(id));

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const getTranslatedText = (ua: string, eng: string, pl: string): string => {
    if (lang === "en") return eng;
    if (lang === "pl") return pl;
    return ua;
  };

  const formatNumber = (value: number | string): string => {
    const num = Number(value);
    if (Number.isNaN(num)) return String(value);

    return new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 2 })
      .format(num)
      .replace(/\u00A0/g, " ");
  };

  const getFormattedPrice = (service: Service): string => {
    if (service.price_from) {
      return t("priceFrom", { from: formatNumber(service.price_from) });
    }
    if (service.price) return t("priceUah", { price: formatNumber(service.price) });
    if (service.price_euro) return t("priceEuro", { price: formatNumber(service.price_euro) });
    if (service.price_usdt) return t("priceUsdt", { price: formatNumber(service.price_usdt) });
    return t("priceNotAvailable");
  };

  useEffect(() => {
    const highlightFromHash = () => {
      const id = window.location.hash.replace("#service-", "");
      const serviceId = Number(id);
  
      if (!serviceId || !services.some((service) => service.id === serviceId)) {
        return;
      }
  
      setHighlightedService(serviceId);
  
      setTimeout(() => {
        document.getElementById(`service-${serviceId}`)?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
  
      setTimeout(() => {
        setHighlightedService(null);
      }, 3000);
    };
  
    highlightFromHash();
  
    window.addEventListener("hashchange", highlightFromHash);
  
    return () => {
      window.removeEventListener("hashchange", highlightFromHash);
    };
  }, [services]);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, categories]);

  const toggleExpand = (id: number) => {
    setExpandedServices((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCategory: Category | undefined = categories.find(category => category.id === selected);

  return (
    <div className={styles.container}>
      <EasyWeekIntegration services={services} />

      <div className={styles.optionsWrapper}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => scrollList(-1)}
          disabled={!canLeft}
          aria-label="Прокрутити вліво"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className={styles.options} ref={listRef}>
          <div
            className={`${styles.option} ${selected === null ? styles.active : ""}`}
            onClick={() => selectCategory(null)}
          >
            {t("all")}
          </div>
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`${styles.option} ${selected === cat.id ? styles.active : ""}`}
              onClick={() => selectCategory(cat.id)}
            >
              {getTranslatedText(cat.name, cat.name_ENG, cat.name_PL)}
            </div>
          ))}
        </div>

        <button
          type="button"
          className={styles.arrow}
          onClick={() => scrollList(1)}
          disabled={!canRight}
          aria-label="Прокрутити вправо"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className={styles.servicesList}>
        {services.length > 0 ? (
          services.map((service) => (
            <div
              key={service.id}
              className={`${styles.serviceCard} ${
                highlightedService === service.id ? styles.highlighted : ""
              }`}
              id={`service-${service.id}`}
            >
              <div className={styles.detailsWrapper}>
                <div className={styles.details}>
                  <h3 className={styles.serviceName}>
                    {getTranslatedText(
                      service.title,
                      service.title_ENG,
                      service.title_PL
                    )}
                  </h3>

                  <span className={styles.price}>
                    {getFormattedPrice(service)}
                  </span>
                </div>
                <button className={`${styles.bookButton} service-book-${service.id}`}>
                  {t("book")}
                </button>
              </div>
              <p
                dangerouslySetInnerHTML={{
                  __html: expandedServices[service.id]
                    ? getTranslatedText(
                        service.description,
                        service.description_ENG,
                        service.description_PL
                      )
                    : `${getTranslatedText(
                        service.description,
                        service.description_ENG,
                        service.description_PL
                      ).slice(0, 150)}...`,
                }}
              ></p>
              {expandedServices[service.id] && (
                <BeforeAfterGallery
                  photos={
                    service.photos?.length
                      ? service.photos
                      : []
                  }
                />
              )}
              <button
                className={styles.toggleButton}
                onClick={() => toggleExpand(service.id)}
              >
                {expandedServices[service.id] ? t("collapse") : t("readMore")}
              </button>
            </div>
          ))
        ) : (
          <p>{t("noServicesInCategory")}</p>
        )}
        {selectedCategory && (
          <section className={styles.seoBlock}>
            <h2 className={styles.seoTitle}>
              {getTranslatedText(
                selectedCategory.name,
                selectedCategory.name_ENG,
                selectedCategory.name_PL
              )}
            </h2>

            <div
              className={styles.seoContent}
              dangerouslySetInnerHTML={{
                __html:
                  getTranslatedText(
                    selectedCategory.description,
                    selectedCategory.description_ENG,
                    selectedCategory.description_PL
                  ) || selectedCategory.description,
              }}
            />
          </section>
        )}
      </div>
    </div>
  );
}