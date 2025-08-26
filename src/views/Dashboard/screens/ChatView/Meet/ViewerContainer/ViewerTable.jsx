import React from 'react';
import styles from './ViewerTable.module.css';

import TableSkeleton from "../../../../components/TablesComponents/TypedTable/TableSkeleton2";

import { ReactComponent as IconPdf } from "./assets/icon-pdf.svg";
import { ReactComponent as IconLock } from "./assets/icon-lock.svg";
import { ReactComponent as IconEdit } from "./assets/icon-edit.svg";
import { ReactComponent as IconCog } from "./assets/icon-cog.svg";
import { ReactComponent as IconMagic } from "./assets/icon-magic.svg";
import { ReactComponent as IconChernDown } from "./assets/icon-chern-down.svg";
import { ReactComponent as IconClose } from "./assets/icon-close.svg";
import { ReactComponent as IconStripe } from "./assets/icon-stripe.svg";
import { ReactComponent as IconTables } from "./assets/icon-tables.svg";
import { ReactComponent as IconPlus } from "./assets/icon-plus.svg";
import { ReactComponent as IconAddRelation } from "./assets/icon-add-relation.svg";
import { ReactComponent as IconSave } from "./assets/icon-save.svg";
import { ReactComponent as IconPlusStar } from "./assets/icon-plus-star.svg";


const DataTable = () => {
 

  const tableRows = Array.from({ length: 3 }, (_, i) => ({
    id: i,
    data: ['param', 'value', 'text', 'code', 'url', 'provider', 'param', 'table', 'type', 'amount', 'percent', 'assets']
  }));

  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <div className={styles.mainContent}>
          <div className={styles.headerSection}>
            <div className={styles.headerInner}>
              <div className={styles.headerContent}>
                <div className={styles.mainInfo}>
                  <div className={styles.avatarContainer}>
                    <IconTables />
                  </div>
                  <div className={styles.tableInfo}>
                    <div className={styles.tableNameContainer}>
                      <div className={styles.tableName}>
                        <p className={styles.tableNameText}>
                          Nombre de la Tabla
                        </p>
                      </div>
                    </div>
                    <div className={styles.metaInfo}>
                      <div className={styles.publicLabel}>
                        <p className={styles.publicText}>Público</p>
                      </div>
                      <div className={styles.privateContainer}>
                       
                        <IconLock />
                        <div className={styles.publicLabel}>
                          <p className={styles.publicText}>Privado</p>
                        </div>
                      </div>
                      <div className={styles.categoryLabel}>
                        <p className={styles.tableNameText}>
                          Categoría
                        </p>
                      </div>
                    </div>
                    <div className={styles.sizeInfo}>
                      <div className={styles.sizeText}>
                        <p className={styles.sizeSpan}>1 GB</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.actionsSection}>
                  <div className={styles.actionButtons}>
                    <div className={styles.authorContainer}>
                      <div className={styles.authorInfo}>
                        <div className={styles.authorName}>
                          <p className={styles.publicText}>Aythen</p>
                        </div>
                        <IconPlusStar />
                      </div>
                      <div className={styles.timeLabel}>
                        <p className={styles.tableNameText}>
                          Hace un año
                        </p>
                      </div>
                    </div>
                    <div className={styles.editButton}>
                      <div className={styles.editButtonBorder} />
                      <div className={styles.editButtonContent}>
                        <IconEdit />
                        <div className={styles.editText}>
                          <p className={styles.publicText}>Editar</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.moreButton}>
                      <div className={styles.editButtonBorder} />
                      <IconCog />
                    </div>
                  </div>
                  <div className={styles.tagsContainer}>
                    <div className={styles.tagContainer}>
                      <div className={styles.tagText}>
                        <p className={styles.publicText}>Etiqueta 1</p>
                      </div>
                      <div className={styles.closeButton}>
                        <div className={styles.closeText}>
                          <p className={styles.publicText}>×</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.tagContainer}>
                      <div className={styles.tagText}>
                        <p className={styles.publicText}>Etiqueta 2</p>
                      </div>
                      <div className={styles.closeButton}>
                        <div className={styles.closeText}>
                          <p className={styles.publicText}>×</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.dataSection}>
            <div className={styles.dataSectionInner}>
              <div className={styles.dataContent}>
                <div className={styles.statsContainer}>
                  <div className={styles.statsRow}>
                    <div className={styles.statItem}>
                      <div className={styles.statLabel}>
                        <p className={styles.publicText}>Filas </p>
                      </div>
                      <div className={styles.statBadge}>
                        <div className={styles.statValue}>
                          <p className={styles.tableNameText}>9.999</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.statItem}>
                      <div className={styles.statLabel}>
                        <p className={styles.publicText}>Columnas</p>
                      </div>
                      <div className={styles.statBadge}>
                        <div className={styles.statValue}>
                          <p className={styles.tableNameText}>9.999</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.statItem}>
                      <div className={styles.statLabel}>
                        <p className={styles.publicText}>Relaciones</p>
                      </div>
                      <div className={styles.statBadge}>
                        <div className={styles.statValue}>
                          <p className={styles.tableNameText}>99</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.buttonSection}>
                  <div className={styles.addRelationButton}>
                    <div className={styles.addRelationButtonBorder} />
                    <IconAddRelation />
                    <div className={styles.addRelationText}>
                      <p className={styles.publicText}>Añadir Relación</p>
                    </div>
                  </div>
                  <div className={styles.newAssetButton}>
                    <IconSave />
                    <div className={styles.newAssetText}>
                      <p className={styles.publicText}>Guardar</p>
                    </div>
                  </div>
                  <div className={styles.moreButton}>
                    <div className={styles.editButtonBorder} />
                    <IconPlus />
                  </div>
                </div>
                <TableSkeleton />

               
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;