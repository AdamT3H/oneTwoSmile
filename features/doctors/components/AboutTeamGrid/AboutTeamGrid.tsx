"use client";

import styles from "./AboutTeamGrid.module.css";
import { useTranslation } from "react-i18next";
import { TeamMember } from "../../types";
import Link from "next/link";
import Image from "next/image";
import EasyWeekIntegration from "@/components/EasyWeekIntegration";
import { useEffect, useState } from "react";

export default function AboutTeamGrid({
  team,
  locale,
}: {
  team: TeamMember[];
  locale: string;
}) {
  const { t } = useTranslation();
  const [highlightedDoctor, setHighlightedDoctor] = useState<number | null>(null);

  useEffect(() => {
    const highlightFromHash = () => {
      const id = window.location.hash.replace("#doctor-", "");
      const doctorId = Number(id);
  
      if (!doctorId || !team.some((doctor) => doctor.id === doctorId)) {
        return;
      }
  
      setHighlightedDoctor(doctorId);
  
      setTimeout(() => {
        document.getElementById(`doctor-${doctorId}`)?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
  
      setTimeout(() => {
        setHighlightedDoctor(null);
      }, 3000);
    };
  
    highlightFromHash();
  
    window.addEventListener("hashchange", highlightFromHash);
  
    return () => {
      window.removeEventListener("hashchange", highlightFromHash);
    };
  }, [team]);

  return (
    <div className={styles.container}>
      <EasyWeekIntegration employees={team} />
      {team.length > 0 ? (
        <div className={styles.grid}>
          {team.map((member) => (
            <div key={member.id} id={`doctor-${member.id}`} className={`${styles.cardWrapper} ${
                highlightedDoctor === member.id ? styles.highlighted : ""
              }`}>
              <div className={styles.photoWrapper}>
                <Image
                  src={member.image_url}
                  alt={`${member.translation.name} — лікар клініки One Two Smile`}
                  fill
                  className={styles.photo}
                />
              </div>

              <div className={styles.content}>
                <div className={styles.header}>
                  <div>
                    <h3 className={styles.name}>{member.translation.name}</h3>
                    {member.translation.specialty && (
                      <p className={styles.specialty}>{member.translation.specialty}</p>
                    )}
                  </div>

                  {member.experience_years !== null && (
                    <span className={styles.experience}>
                      {t("experience")} {member.experience_years} {t("years")}
                    </span>
                  )}
                </div>

                {member.translation.education && (
                  <div>
                    <p className={styles.label}>{t("education")}</p>
                    <p className={styles.value}>{member.translation.education}</p>
                  </div>
                )}

                {member.treatmentDirections.length > 0 && (
                  <div>
                    <p className={styles.label}>{t("treatmentDirections")}</p>
                    <ul className={styles.directionsList}>
                      {member.treatmentDirections.map((dir) => (
                        <li key={dir.id}>
                          <Link href={`${locale}/service?category=${dir.categoryId}`} className={styles.directionTag}>
                            {dir.categoryName}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.footer}>
                  <button
                    type="button"
                    className={`${styles.bookButton} doctor-book-${member.id}`}
                  >
                    {t("bookAppointment")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>Команду не знайдено.</p>
      )}
    </div>
  );
}
