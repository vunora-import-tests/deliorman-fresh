'use client';

import { useTranslations } from 'next-intl';
import AnimateOnScroll from "@components/common/AnimateOnScroll";
import styles from "./TrustIndicators.module.scss";
import { fetchPageClient, useFields, readVunoraVisitorId } from "../../../lib/vunora";
import { useLocale } from "next-intl";

const TrustIndicators = () => {
  const { data: cmsPage } = fetchPageClient("home", { locale: useLocale(), visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const t = useTranslations('components.trustIndicators');

  const indicators = [
    {
      icon: "fas fa-leaf",
      title: (f.trust_indicators_text_1 ?? t('freshProducts')),
      subtitle: (f.trust_indicators_text_2 ?? t('freshProductsDesc')),
    },
    {
      icon: "fas fa-home",
      title: (f.trust_indicators_text_3 ?? t('homeRecipes')),
      subtitle: (f.trust_indicators_text_4 ?? t('homeRecipesDesc')),
    },
    {
      icon: "fas fa-shipping-fast",
      title: (f.trust_indicators_text_5 ?? t('fastDelivery')),
      subtitle: (f.trust_indicators_text_6 ?? t('fastDeliveryDesc')),
    },
    {
      icon: "fas fa-heart",
      title: (f.trust_indicators_text_7 ?? t('familyRestaurant')),
      subtitle: (f.trust_indicators_text_8 ?? t('familyRestaurantDesc')),
    },
  ];

  return (
    <div className={styles.trustIndicators}>
      <div className="container">
        <div className={styles.grid}>
          {indicators.map((item, index) => (
            <AnimateOnScroll key={`trust-${index}`} delay={index * 0.1} initialVisible={true}>
              <div className={styles.item}>
                <div className={styles.icon}>
                  <i className={item.icon}></i>
                </div>
                <div className={styles.text}>
                  <span className={styles.title}>{item.title}</span>
                  <span className={styles.subtitle}>{item.subtitle}</span>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;
