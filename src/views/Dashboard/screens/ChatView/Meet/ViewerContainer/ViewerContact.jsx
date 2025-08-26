import styles from "./ViewerContact.module.css";
import ToolbarSection from "./components/ToolbarSection";


import { ReactComponent as IconPdf } from "./assets/icon-pdf.svg";
import { ReactComponent as IconLock } from "./assets/icon-lock.svg";
import { ReactComponent as IconEdit } from "./assets/icon-edit.svg";
import { ReactComponent as IconCog } from "./assets/icon-cog.svg";
import { ReactComponent as IconMagic } from "./assets/icon-magic.svg";
import { ReactComponent as IconChernDown } from "./assets/icon-chern-down.svg";
import { ReactComponent as IconClose } from "./assets/icon-close.svg";
import { ReactComponent as IconStripe } from "./assets/icon-stripe.svg";



export default function AythenCard() {
  return (
    <div className={styles.aythenCard}>
      <div className={styles.cardInner}>
        <div className={styles.cardContent}>

          <div className={styles.headerSection}>
            <div className={styles.headerRow}>
              <div className={styles.headerContent}>

                <div className={styles.leftContent}>
                  <div className={styles.profileIcon} />

                  <div className={styles.profileInfo}>
                    <div className={styles.profileTitleRow}>
                      <div className={styles.profileTitle}>
                        <p className={styles.profileTitleP}>Aythen</p>
                      </div>
                    </div>
                    <div className={styles.profileDescription}>
                      <p className={styles.profileDescriptionP}>
                        Email address, Phone number, Zip code / Postcode, Country of residence
                      </p>
                    </div>
                    <div className={styles.profileType}>
                      <p className={styles.profileTypeP}>
                        Tipo de contacto - Número Fiscal
                      </p>
                    </div>
                  </div>
                </div>

                <div className={styles.rightActions}>

                  <div className={styles.actionButtons}>
                    <div className={styles.editButton}>
                      <div
                        aria-hidden="true"
                        className={styles.editButtonBorder}
                      />
                      <div className={styles.editButtonInner}>
                        <IconEdit />
                        <div className={styles.editText}>
                          <p className={styles.editTextP}>Editar</p>
                        </div>
                      </div>
                    </div>

                    <div className={styles.moreButton}>
                      <div
                        aria-hidden="true"
                        className={styles.moreButtonBorder}
                      />
                        <IconCog />
                    </div>
                  </div>

                  <div className={styles.etiquetaBadge}>
                    <div className={styles.etiquetaText}>
                      <p className={styles.etiquetaTextP}>Etiqueta 1</p>
                    </div>
                    <div className={styles.etiquetaClose}>
                      <div className={styles.etiquetaCloseText}>
                        <p className={styles.etiquetaCloseTextP}>×</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ToolbarSection />
          <div className={styles.footerInfo}>
            <div className={styles.footerText}>
              <div className={styles.footerTransactions}>
                <p className={styles.footerTransactionsP}>
                  Transacciones: 0
                </p>
              </div>
              <div className={styles.footerBalance}>
                <p className={styles.footerBalanceP}>
                  Balance total: (0,00) - 0,00 EUR
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}