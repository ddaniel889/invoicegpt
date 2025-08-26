import svgPaths from "./imports/svg-7pib7k087v.ts";
import styles from "./ViewerAsset.module.css";
import ToolbarSection from "./components/ToolbarSection";


import { ReactComponent as IconPdf } from "./assets/icon-pdf.svg";
import { ReactComponent as IconLock } from "./assets/icon-lock.svg";
import { ReactComponent as IconEdit } from "./assets/icon-edit.svg";
import { ReactComponent as IconCog } from "./assets/icon-cog.svg";
import { ReactComponent as IconMagic } from "./assets/icon-magic.svg";
import { ReactComponent as IconChernDown } from "./assets/icon-chern-down.svg";
import { ReactComponent as IconClose } from "./assets/icon-close.svg";
import { ReactComponent as IconStripe } from "./assets/icon-stripe.svg";



export default function ContactCard() {
  return (
    <div className={styles.cardContent}>

      <div className={styles.headerSection}>
        <div className={styles.headerRow}>
          <div className={styles.headerContent}>
            <div className={styles.leftContent}>
              <div className={styles.assetIcon} />
              <div className={styles.assetInfo}>
                <div className={styles.assetTitleRow}>
                  <div className={styles.assetTitle}>
                    <p className={styles.assetTitleP}>Asset_name</p>
                  </div>
                </div>
                <div className={styles.assetDescription}>
                  <p className={styles.assetDescriptionP}>Descripción</p>
                </div>
                <div className={styles.assetType}>
                  <p className={styles.assetTypeP}>
                    Tipo de activo - Tipo de Categoría - Código
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.rightActions}>

              <div className={styles.priceSection}>
                <div className={styles.pvpLabel}>
                  <div className={styles.pvpText}>
                    <p className={styles.pvpTextP}>PVP</p>
                  </div>
                  <div className={styles.priceValue}>
                    <div className={styles.priceAmount}>
                      <p className={styles.priceAmountP}>0,00</p>
                    </div>
                    <div className={styles.priceCurrency}>
                      <p className={styles.priceCurrencyP}>EUR</p>
                    </div>
                  </div>
                </div>
              </div>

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
          <div className={styles.footerItem}>
            <p className={styles.footerItemP}>Proveedor: Tú</p>
          </div>
          <div className={styles.footerItem}>
            <p className={styles.footerItemP}>Transacciones: 0</p>
          </div>
          <div className={styles.footerItem}>
            <p className={styles.footerItemP}>Balance total: (0,00) - 0,00 EUR</p>
          </div>
        </div>
      </div>
    </div>
  );
}