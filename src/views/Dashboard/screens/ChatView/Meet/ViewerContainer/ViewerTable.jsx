import React from 'react';
import styles from './ViewerTable.module.css';
import svgPaths from './imports/svg-b25ppmn2rg.ts';

// Componente para el icono de base de datos principal
const DatabaseIcon = () => (
  <div className={styles.databaseIcon}>
    <svg
      className={styles.databaseIconSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 65 63"
    >
      <path
        d={svgPaths.p17abdd00}
        fill="var(--fill-0, black)"
      />
    </svg>
  </div>
);

// Componente para las líneas de base de datos
const DatabaseLines = () => (
  <>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 27 15"
    >
      <path
        d={svgPaths.p4cf5b00}
        stroke="var(--stroke-0, white)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
        strokeWidth="3"
      />
    </svg>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 27 19"
    >
      <path
        d={svgPaths.p3150c2e0}
        stroke="var(--stroke-0, white)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
        strokeWidth="3"
      />
    </svg>
  </>
);

// Componente para el icono verificado
const VerifiedIcon = () => (
  <div className={styles.verifiedIcon}>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 12 12"
    >
      <g>
        <path
          d={svgPaths.p1e083840}
          fill="var(--fill-0, #10A37F)"
          stroke="var(--stroke-0, #10A37F)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  </div>
);

// Componente para el icono de editar
const EditIcon = () => (
  <div className={styles.editIcon}>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 13 13"
    >
      <g>
        <path
          d={svgPaths.p20854400}
          fill="var(--fill-0, #8E8E93)"
        />
      </g>
    </svg>
  </div>
);

// Componente para el icono de más opciones
const MoreIcon = () => (
  <div className={styles.moreIcon}>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 14 14"
    >
      <g>
        <path
          d={svgPaths.p173d3600}
          stroke="var(--stroke-0, black)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
        <path
          d={svgPaths.p3a793800}
          stroke="var(--stroke-0, black)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
        <path
          d={svgPaths.p37fa4800}
          stroke="var(--stroke-0, black)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
      </g>
    </svg>
  </div>
);

// Componente para el icono de candado
const LockIcon = () => (
  <div className={styles.lockIcon}>
    <svg
      className={styles.lockSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 7 9"
    >
      <path
        d={svgPaths.p2ad89200}
        fill="var(--fill-0, #71717A)"
      />
    </svg>
  </div>
);

// Componente para el icono de añadir relación
const AddRelationIcon = () => (
  <div className={styles.addRelationIcon}>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 14 14"
    >
      <g>
        <path
          d={svgPaths.p315d7480}
          stroke="var(--stroke-0, black)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
        <path
          d={svgPaths.p1316c100}
          stroke="var(--stroke-0, black)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
        <path
          d="M4.66667 7H9.33333"
          stroke="var(--stroke-0, black)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
      </g>
    </svg>
  </div>
);

// Componente para el icono de nuevo activo
const NewAssetIcon = () => (
  <div className={styles.newAssetIcon}>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 14 14"
    >
      <g>
        <path
          d="M2.91667 7H11.0833"
          stroke="var(--stroke-0, white)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
        <path
          d="M7 2.91667V11.0833"
          stroke="var(--stroke-0, white)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.16667"
        />
      </g>
    </svg>
  </div>
);

// Componente para iconos de expansión
const ExpandIcon = () => (
  <div className={styles.expandIcon}>
    <svg
      className={styles.expandIconSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 9 16"
    >
      <path
        clipRule="evenodd"
        d={svgPaths.p9569d00}
        fill="var(--fill-0, #979797)"
        fillRule="evenodd"
      />
    </svg>
  </div>
);

// Componentes para iconos de tipo de columna
const NameColumnIcon = () => (
  <div className={styles.columnTypeIcon}>
    <svg
      className={styles.columnTypeIconSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 20 20"
    >
      <g>
        <rect fill="var(--fill-0, #666666)" height="20" rx="5" width="20" />
        <path
          d={svgPaths.p266cbb00}
          fill="var(--fill-0, #666666)"
        />
        <path
          d={svgPaths.p1811b4d0}
          stroke="var(--stroke-0, #666666)"
        />
        <svg
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 8 9"
        >
          <path
            clipRule="evenodd"
            d={svgPaths.p2dbd4500}
            fill="var(--fill-0, white)"
            fillRule="evenodd"
          />
        </svg>
      </g>
    </svg>
  </div>
);

const CategoryColumnIcon = () => (
  <div className={styles.columnTypeIcon}>
    <svg
      className={styles.columnTypeIconSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 20 20"
    >
      <g clipPath="url(#clip0_1_669)">
        <rect fill="var(--fill-0, #666666)" height="20" rx="5" width="20" />
        <path
          d={svgPaths.p1c40ca00}
          fill="var(--fill-0, #666666)"
        />
        <path
          d={svgPaths.p107c3a00}
          stroke="var(--stroke-0, white)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
      <defs>
        <clipPath id="clip0_1_669">
          <rect fill="white" height="20" rx="5" width="20" />
        </clipPath>
      </defs>
    </svg>
  </div>
);

const DescriptionColumnIcon = () => (
  <div className={styles.columnTypeIcon}>
    <svg
      className={styles.columnTypeIconSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 20 20"
    >
      <g>
        <rect fill="var(--fill-0, #666666)" height="20" rx="5" width="20" />
        <path
          d={svgPaths.p292673f0}
          fill="var(--fill-0, #666666)"
        />
        <div className="absolute flex flex-col font-['Inter'] font-medium inset-[26.67%_26.67%_23.33%_26.67%] justify-center leading-[0] not-italic text-[#ffffff] text-[8px] text-center tracking-[0.48px]">
          <p className="adjustLetterSpacing block leading-[1.28]">Tt</p>
        </div>
        <path
          d={svgPaths.p2fa87940}
          stroke="var(--stroke-0, #666666)"
        />
      </g>
    </svg>
  </div>
);

// Componente para el icono de opciones verticales
const OptionsVerticalIcon = () => (
  <div className={styles.optionsIcon}>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 20 20"
    >
      <g clipPath="url(#clip0_1_715)">
        <path
          d={svgPaths.p35dcff80}
          fill="var(--fill-0, #767575)"
          stroke="var(--stroke-0, white)"
        />
      </g>
      <defs>
        <clipPath id="clip0_1_715">
          <rect fill="white" height="20" width="20" />
        </clipPath>
      </defs>
    </svg>
  </div>
);

// Componente para el icono de flecha hacia abajo
const DownIcon = () => (
  <div className={styles.downIcon}>
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 20 20"
    >
      <g>
        <path
          d={svgPaths.p1e6fa500}
          fill="var(--fill-0, #10A37F)"
        />
      </g>
    </svg>
  </div>
);

// Componente para checkbox
const CheckBox = () => (
  <div className={styles.checkboxContainer}>
    <div className={styles.checkboxWrapper}>
      <div className={styles.checkbox}>
        <div className={styles.checkboxBorder}>
          <div className={styles.checkboxInnerBorder} />
        </div>
      </div>
    </div>
  </div>
);

// Componente principal
const DataTable = () => {
  const tableColumns = [
    { name: 'Nombre', icon: <NameColumnIcon /> },
    { name: 'Categoría', icon: <CategoryColumnIcon /> },
    { name: 'Descripción', icon: <DescriptionColumnIcon /> },
    { name: 'Código de referéncia', icon: <CategoryColumnIcon /> },
    { name: 'URL de referéncia', icon: <CategoryColumnIcon /> },
    { name: 'Proveedor', icon: <DescriptionColumnIcon /> },
    { name: 'Parámetro', icon: <CategoryColumnIcon /> },
    { name: 'Tabla', icon: <NameColumnIcon /> },
    { name: 'Tipo de activo', icon: <CategoryColumnIcon /> },
    { name: 'Importe', icon: <NameColumnIcon /> },
    { name: 'Porcentaje', icon: <CategoryColumnIcon /> },
    { name: 'Activos', icon: <NameColumnIcon /> }
  ];

  const tableRows = Array.from({ length: 3 }, (_, i) => ({
    id: i,
    data: ['param', 'value', 'text', 'code', 'url', 'provider', 'param', 'table', 'type', 'amount', 'percent', 'assets']
  }));

  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <div className={styles.mainContent}>
          {/* Sección del header */}
          <div className={styles.headerSection}>
            <div className={styles.headerInner}>
              <div className={styles.headerContent}>
                <div className={styles.mainInfo}>
                  <div className={styles.avatarContainer}>
                    <DatabaseIcon />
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
                        <LockIcon />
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
                        <VerifiedIcon />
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
                        <EditIcon />
                        <div className={styles.editText}>
                          <p className={styles.publicText}>Editar</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.moreButton}>
                      <div className={styles.editButtonBorder} />
                      <MoreIcon />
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

          {/* Sección de datos */}
          <div className={styles.dataSection}>
            <div className={styles.dataSectionInner}>
              <div className={styles.dataSectionBorder} />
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
                    <AddRelationIcon />
                    <div className={styles.addRelationText}>
                      <p className={styles.publicText}>Añadir Relación</p>
                    </div>
                  </div>
                  <div className={styles.newAssetButton}>
                    <NewAssetIcon />
                    <div className={styles.newAssetText}>
                      <p className={styles.publicText}>Nuevo Activo</p>
                    </div>
                  </div>
                  <div className={styles.moreButton}>
                    <div className={styles.editButtonBorder} />
                    <MoreIcon />
                  </div>
                </div>
                <div className={styles.tableSection}>
                  <div className={styles.tableContainer}>
                    <div className={styles.tableWrapper}>
                      <div className={styles.tableWrapperBorder} />
                      <div className={styles.tableInner}>
                        {/* Header de la tabla */}
                        <div className={styles.tableHeader}>
                          <div className={styles.tableHeaderBorder} />
                          {tableColumns.map((column, index) => (
                            <div key={index} className={styles.headerColumn}>
                              <div className={styles.headerColumnContent}>
                                <ExpandIcon />
                                {column.icon}
                                <div className={styles.columnText}>
                                  <p className={styles.columnTextSpan}>{column.name}</p>
                                </div>
                              </div>
                              <div className={styles.headerColumnBorder} />
                            </div>
                          ))}
                          <div className={styles.headerColumn} style={{ width: '84px' }} />
                        </div>

                        {/* Filas de datos */}
                        <div className={styles.tableRows}>
                          {tableRows.map((row) => (
                            <div key={row.id} className={styles.tableRow}>
                              <div className={styles.tableRowBorder} />
                              <div className={styles.rowControls}>
                                <div className="flex h-[20px] items-center justify-center relative shrink-0 w-[20px]">
                                  <OptionsVerticalIcon />
                                </div>
                                <CheckBox />
                              </div>
                              <div className={styles.rowData}>
                                <div className={styles.rowDataContent}>
                                  {row.data.map((cellData, cellIndex) => (
                                    <div key={cellIndex} className={styles.dataCell}>
                                      <div className={styles.dataCellContent}>
                                        <div className={styles.dataCellText}>
                                          <p className={styles.dataCellTextSpan}>{cellData}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.showMoreSection}>
                    <div className={styles.divider}>
                      <div className={styles.dividerLine}>
                        <svg
                          className={styles.dividerSvg}
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 266 1"
                        >
                          <line
                            stroke="var(--stroke-0, #DEDEDF)"
                            x2="266"
                            y1="0.5"
                            y2="0.5"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className={styles.showMoreButton}>
                      <div className={styles.showMoreText}>
                        <p className={styles.showMoreTextSpan}>Show more</p>
                      </div>
                      <DownIcon />
                    </div>
                    <div className={styles.divider}>
                      <div className={styles.dividerLine}>
                        <svg
                          className={styles.dividerSvg}
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 266 1"
                        >
                          <line
                            stroke="var(--stroke-0, #DEDEDF)"
                            x2="266"
                            y1="0.5"
                            y2="0.5"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;