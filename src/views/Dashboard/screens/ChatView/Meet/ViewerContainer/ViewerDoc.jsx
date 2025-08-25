import svgPaths from "./imports/svg-u18o0p3h7e.ts";
import styles from "./ViewerDoc.module.css";

import ToolbarSection from "./components/ToolbarSection";

import { ReactComponent as IconPdf } from "./assets/icon-pdf.svg";
import { ReactComponent as IconLock } from "./assets/icon-lock.svg";
import { ReactComponent as IconEdit } from "./assets/icon-edit.svg";
import { ReactComponent as IconCog } from "./assets/icon-cog.svg";
import { ReactComponent as IconMagic } from "./assets/icon-magic.svg";
import { ReactComponent as IconChernDown } from "./assets/icon-chern-down.svg";
import { ReactComponent as IconClose } from "./assets/icon-close.svg";
import { ReactComponent as IconStripe } from "./assets/icon-stripe.svg";

export default function App() {

  return (
    <div className={styles.cardContent}>

      <div className={styles.headerSection}>
        <div className={styles.headerRow}>
          <div className={styles.headerContent}>
            <div className={styles.headerInner}>

              <div className={styles.leftContent}>
                <div className={styles.leftInner}>

                  <div className={styles.titleRow}>
                    <IconPdf />
                    <div className={styles.titleText}>
                      <p className={styles.titleTextP}>
                        Título del Documento
                      </p>
                    </div>
                  </div>

                  <div className={styles.createdInfo}>
                    <div className={styles.createdText}>
                      <p className={styles.createdTextP}>
                        Creado el [date] a las [time] por [UserName]
                      </p>
                    </div>
                  </div>

                  <div className={styles.categoriesRow}>

                    <div className={styles.categoryDropdown}>
                      <div className={styles.categoryText}>
                        <p className={styles.categoryTextP}>Seleccionar Categoría</p>
                      </div>
                      <IconMagic />
                    </div>

                    <div className={styles.conceptDropdown}>
                      <div className={styles.categoryText}>
                        <p className={styles.categoryTextP}>Concepto</p>
                      </div>
                      <IconChernDown />
                    </div>

                    <div className={styles.pagadoBadge}>
                      <div className={styles.pagadoInner}>
                        <div className={styles.statusIcon}></div>
                        <div className={styles.pagadoText}>
                          <p className={styles.pagadoTextP}>Pagado</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.actionButtons}>

                <div className={styles.buttonRow}>
                  <div className={styles.buttonRowInner}>

                    <div className={styles.approveButton}>
                      <IconLock />
                      <div className={styles.approveText}>
                        <p className={styles.approveTextP}>
                          Aprobar documento
                        </p>
                      </div>
                    </div>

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
      </div>

      <ToolbarSection />


      <div className={styles.footerInfo}>
        <div className={styles.footerRow}>
          <div className={styles.footerItem}>
            <p className={styles.footerItemP}>
              <span>Método de Pago: </span>
              <span className={styles.footerItemLight}>
                Mastercard ****5678
              </span>
            </p>
          </div>
          <div className={styles.footerItem}>
            <p className={styles.footerItemP}>
              <span>Contactos: </span>
              <span className={styles.footerItemLight}>
                0
              </span>
            </p>
          </div>
          <div className={styles.footerItem}>
            <p className={styles.footerItemP}>
              <span>Activos: </span>
              <span className={styles.footerItemLight}>
                0
              </span>
            </p>
          </div>
          <div className={styles.footerItem}>
            <p className={styles.footerItemP}>
              Balance total:
              <span className={styles.footerItemLight}> (0,00) - 0,00 EUR</span>
            </p>
          </div>
        </div>

        <div className={styles.footerBottomRow}>
          <div className={styles.stripeBadge}>
            <div className={styles.stripeIconContainer}>
              <IconStripe />
            </div>
          </div>
          <div className={styles.refundText}>
            <p className={styles.refundTextP}>
              Refund full price
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}