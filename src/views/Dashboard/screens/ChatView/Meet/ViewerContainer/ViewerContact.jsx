import svgPaths from "./imports/svg-64jj3qqo0k.ts";
// import { imgGroup } from "../imports/svg-blj98";
import styles from "./ViewerContact.module.css";


export const imgGroup = "data:image/svg+xml,%3Csvg%20preserveAspectRatio%3D%22none%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20overflow%3D%22visible%22%20style%3D%22display%3A%20block%3B%22%20viewBox%3D%220%200%2015%2015%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cg%20id%3D%22clip0_429_11046%22%3E%0A%3Cpath%20id%3D%22Vector%22%20d%3D%22M14.5455%200H0V14.5455H14.5455V0Z%22%20fill%3D%22var(--fill-0%2C%20black)%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E%0A";


function EditIcon() {
  return (
    <div className={styles.editIcon}>
      <svg
        className={styles.editIconSvg}
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="pencil-svgrepo-com 1">
          <path
            d={svgPaths.p20854400}
            fill="var(--fill-0, #8E8E93)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function MoreIcon() {
  return (
    <div className={styles.moreIcon}>
      <svg
        className={styles.moreIconSvg}
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Frame">
          <path
            d={svgPaths.p173d3600}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
          <path
            d={svgPaths.p3a793800}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
          <path
            d={svgPaths.p37fa4800}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function PlusIcon() {
  return (
    <div className={styles.plusIcon}>
      <svg
        className={styles.plusIconSvg}
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 25 26"
      >
        <g id="secondary button">
          <rect
            fill="var(--fill-0, #10A37F)"
            height="26"
            rx="12.5"
            width="25"
          />
          <path
            d={svgPaths.p3ad7b600}
            fill="var(--fill-0, white)"
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeWidth="0.3"
          />
        </g>
      </svg>
    </div>
  );
}

function ToolbarIcon({ children, isActive = false }) {
  return (
    <div className={`${styles.toolbarIcon} ${!isActive ? styles.toolbarIconInactive : ''}`}>
      {!isActive && (
        <>
          <div className={styles.toolbarIconBg1}>
            <svg
              className={styles.toolbarIconBg1Svg}
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 29 30"
            >
              <path
                d={svgPaths.p39412100}
                fill="var(--fill-0, #EBEBEB)"
                id="Vector"
              />
            </svg>
          </div>
          <div className={styles.toolbarIconBg2}>
            <div className={styles.toolbarIconBg2Inner}>
              <svg
                className={styles.toolbarIconBg2Svg}
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 31 31"
              >
                <path
                  d={svgPaths.p25aab800}
                  id="Vector"
                  stroke="var(--stroke-0, #EBEBEB)"
                />
              </svg>
            </div>
          </div>
        </>
      )}
      {children}
    </div>
  );
}

export default function AythenCard() {
  return (
    <div className={styles.aythenCard}>
      <div className={styles.cardInner}>
        <div className={styles.cardContent}>
          
          {/* Header Section */}
          <div className={styles.headerSection}>
            <div className={styles.headerRow}>
              <div className={styles.headerContent}>
                
                {/* Left Content */}
                <div className={styles.leftContent}>
                  {/* Profile Icon */}
                  <div className={styles.profileIcon} />
                  
                  {/* Profile Info */}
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

                {/* Right Actions */}
                <div className={styles.rightActions}>
                  
                  {/* Action Buttons */}
                  <div className={styles.actionButtons}>
                    <div className={styles.editButton}>
                      <div
                        aria-hidden="true"
                        className={styles.editButtonBorder}
                      />
                      <div className={styles.editButtonInner}>
                        <EditIcon />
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
                      <MoreIcon />
                    </div>
                  </div>

                  {/* Etiqueta Badge */}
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

          {/* Toolbar Section */}
          <div className={styles.toolbarSection}>
            <div
              aria-hidden="true"
              className={styles.toolbarBorder}
            />
            <div className={styles.toolbarInner}>
              <div className={styles.toolbarContent}>
                
                {/* Icon Toolbar */}
                <div className={styles.iconToolbar}>
                  <div className={styles.iconRow}>
                    
                    <PlusIcon />
                    
                    {/* Phone Icon */}
                    <ToolbarIcon>
                      <svg fill="none" preserveAspectRatio="none" viewBox="0 0 30 30" style={{ width: '100%', height: '100%' }}>
                        <g id="Frame">
                          <g clipPath="url(#clip0_1_385)">
                            <rect fill="var(--fill-0, #EBEBEB)" height="30" rx="5" width="30" />
                            <path d={svgPaths.p25e3dc80} fill="var(--fill-0, #EBEBEB)" id="Vector" />
                            <path d={svgPaths.p25e3dc80} id="Vector_2" stroke="var(--stroke-0, #EBEBEB)" />
                            <path d={svgPaths.p2e9d6c00} id="Vector_3" stroke="var(--stroke-0, #0E1318)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </g>
                        </g>
                        <defs>
                          <clipPath id="clip0_1_385">
                            <rect fill="white" height="30" rx="5" width="30" />
                          </clipPath>
                        </defs>
                      </svg>
                    </ToolbarIcon>

                    {/* User Icon */}
                    <ToolbarIcon>
                      <svg fill="none" preserveAspectRatio="none" viewBox="0 0 30 30" style={{ width: '100%', height: '100%' }}>
                        <g id="Frame">
                          <g clipPath="url(#clip0_1_380)">
                            <rect fill="var(--fill-0, #EBEBEB)" height="30" rx="5" width="30" />
                            <path d={svgPaths.p25e3dc80} fill="var(--fill-0, #EBEBEB)" id="Vector" />
                            <path d={svgPaths.p25e3dc80} id="Vector_2" stroke="var(--stroke-0, #EBEBEB)" />
                            <path d={svgPaths.p2e16e480} fill="var(--fill-0, #0E1318)" id="Vector_3" />
                          </g>
                        </g>
                        <defs>
                          <clipPath id="clip0_1_380">
                            <rect fill="white" height="30" rx="5" width="30" />
                          </clipPath>
                        </defs>
                      </svg>
                    </ToolbarIcon>

                    {/* @ Icon */}
                    <ToolbarIcon>
                      <div style={{ position: 'absolute', inset: '23.333%', fontFamily: '"Inter", sans-serif', fontWeight: 400, lineHeight: 0, fontStyle: 'normal', color: '#0d0d0d', fontSize: '13px', textAlign: 'center' }}>
                        <p style={{ display: 'block', lineHeight: '14px' }}>@</p>
                      </div>
                    </ToolbarIcon>

                    {/* Map Icon */}
                    <ToolbarIcon>
                      <div 
                        style={{
                          position: 'absolute',
                          inset: '30.75% 35.8% 31.31% 32.77%',
                          WebkitMaskImage: `url('${imgGroup}')`,
                          maskImage: `url('${imgGroup}')`,
                          WebkitMaskPosition: '-2.559px -1.953px',
                          maskPosition: '-2.559px -1.953px',
                          WebkitMaskSize: '14.545px 14.547px',
                          maskSize: '14.545px 14.547px',
                          WebkitMaskRepeat: 'no-repeat',
                          maskRepeat: 'no-repeat'
                        }}
                      >
                        <div style={{ position: 'absolute', inset: '-6.59% -7.95%' }}>
                          <svg style={{ display: 'block', width: '100%', height: '100%' }} fill="none" preserveAspectRatio="none" viewBox="0 0 12 14">
                            <g id="Group">
                              <path d={svgPaths.p20fc2c80} fill="var(--fill-0, #0D0D0D)" id="Vector" stroke="var(--stroke-0, #0D0D0D)" strokeLinejoin="round" strokeWidth="3" />
                              <path d={svgPaths.p1ab70800} id="Vector_2" stroke="var(--stroke-0, #0D0D0D)" strokeLinejoin="round" strokeWidth="1.5" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </ToolbarIcon>

                    {/* Tt Icon */}
                    <ToolbarIcon>
                      <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', fontFamily: '"Inter", sans-serif', fontWeight: 500, inset: '27.27% 24.24% 24.24% 27.27%', justifyContent: 'center', lineHeight: 0, fontStyle: 'normal', color: '#0d0d0d', fontSize: '12px', textAlign: 'center', letterSpacing: '0.72px' }}>
                        <p style={{ display: 'block', lineHeight: '1.28', letterSpacing: '0.72px' }}>Tt</p>
                      </div>
                    </ToolbarIcon>

                    {/* 123 Icon */}
                    <ToolbarIcon>
                      <div style={{ position: 'absolute', inset: '24.24% 24.24% 27.27% 21.21%' }}>
                        <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', fontFamily: '"Inter", sans-serif', fontWeight: 500, justifyContent: 'center', lineHeight: 0, left: '9.5px', fontStyle: 'normal', color: '#0d0d0d', fontSize: '10px', textAlign: 'center', whiteSpace: 'nowrap', top: '8.5px', letterSpacing: '0.6px', transform: 'translate(-50%, -50%)' }}>
                          <p style={{ display: 'block', lineHeight: '1.28', whiteSpace: 'pre', letterSpacing: '0.6px' }}>123</p>
                        </div>
                      </div>
                    </ToolbarIcon>

                    {/* Money Bill Icon */}
                    <ToolbarIcon>
                      <div style={{ position: 'absolute', inset: '18.75% 6.25% 15.63% 6.25%' }}>
                        <svg style={{ display: 'block', width: '100%', height: '100%' }} fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
                          <g id="Group 2085663734">
                            <path d={svgPaths.p17d38400} fill="var(--fill-0, #0D0D0D)" id="Vector" />
                            <path d={svgPaths.pab0b980} fill="var(--fill-0, #0D0D0D)" id="Vector_2" />
                          </g>
                        </svg>
                      </div>
                    </ToolbarIcon>

                    {/* Settings Icon */}
                    <ToolbarIcon isActive>
                      <svg style={{ display: 'block', width: '100%', height: '100%' }} fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                        <g id="Frame">
                          <g clipPath="url(#clip0_1_326)">
                            <rect fill="var(--fill-0, #EBEBEB)" height="30" rx="5" width="30" />
                            <path d={svgPaths.p6784a00} fill="var(--fill-0, #EBEBEB)" id="Vector" />
                            <path d={svgPaths.p6784a00} id="Vector_2" stroke="var(--stroke-0, #EBEBEB)" />
                            <g id="Group">
                              <path d={svgPaths.p9070100} fill="var(--fill-0, #0D0D0D)" id="Vector_3" />
                              <g id="Group 2085663732">
                                <path d={svgPaths.pa522e00} fill="var(--fill-0, #0D0D0D)" id="Vector_4" />
                                <path d={svgPaths.p35522500} fill="var(--fill-0, #0D0D0D)" id="Vector_5" />
                                <path d={svgPaths.p1ba465f0} fill="var(--fill-0, #0D0D0D)" id="Vector_6" stroke="var(--stroke-0, #F6F6F6)" strokeWidth="0.1" />
                              </g>
                            </g>
                          </g>
                        </g>
                        <defs>
                          <clipPath id="clip0_1_326">
                            <rect fill="white" height="30" rx="5" width="30" />
                          </clipPath>
                        </defs>
                      </svg>
                    </ToolbarIcon>

                    {/* Mic Icon */}
                    <ToolbarIcon>
                      <div style={{ position: 'absolute', inset: '23.333%', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', left: '2px', width: '12px', height: '12px', top: '2px' }}>
                          <div style={{ position: 'absolute', inset: '-1.667%' }}>
                            <svg style={{ display: 'block', width: '100%', height: '100%' }} fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                              <path d={svgPaths.p28fc3570} fill="var(--fill-0, #0D0D0D)" id="Vector" stroke="var(--stroke-0, #0D0D0D)" strokeWidth="0.2" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </ToolbarIcon>

                    {/* Calendar Icons */}
                    <ToolbarIcon isActive>
                      <svg style={{ display: 'block', width: '100%', height: '100%' }} fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                        <g id="Frame">
                          <g clipPath="url(#clip0_1_310)">
                            <rect fill="var(--fill-0, #EBEBEB)" height="30" rx="5" width="30" />
                            <path d={svgPaths.p6784a00} fill="var(--fill-0, #EBEBEB)" id="Vector" />
                            <path d={svgPaths.p6784a00} id="Vector_2" stroke="var(--stroke-0, #EBEBEB)" />
                            <g id="calendar-small-svgrepo-com 1">
                              <path d={svgPaths.p1e13800} fill="var(--fill-0, #0D0D0D)" id="Vector_3" />
                              <path clipRule="evenodd" d={svgPaths.p1ec8e080} fill="var(--fill-0, #0D0D0D)" fillRule="evenodd" id="Vector_4" />
                            </g>
                          </g>
                        </g>
                        <defs>
                          <clipPath id="clip0_1_310">
                            <rect fill="white" height="30" rx="5" width="30" />
                          </clipPath>
                        </defs>
                      </svg>
                    </ToolbarIcon>

                    <ToolbarIcon isActive>
                      <svg style={{ display: 'block', width: '100%', height: '100%' }} fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                        <g id="Frame">
                          <g clipPath="url(#clip0_1_363)">
                            <rect fill="var(--fill-0, #EBEBEB)" height="30" rx="5" width="30" />
                            <path d={svgPaths.p6784a00} fill="var(--fill-0, #EBEBEB)" id="Vector" />
                            <g id="calendar-small-svgrepo-com 1">
                              <path d={svgPaths.p2c88aa80} fill="var(--fill-0, #0D0D0D)" id="Vector_2" />
                              <path d={svgPaths.p3ed8f900} fill="var(--fill-0, #0D0D0D)" id="Vector_3" />
                              <path clipRule="evenodd" d={svgPaths.p1ec8e080} fill="var(--fill-0, #0D0D0D)" fillRule="evenodd" id="Vector_4" />
                            </g>
                            <path d={svgPaths.p6784a00} id="Vector_5" stroke="var(--stroke-0, #EBEBEB)" />
                          </g>
                        </g>
                        <defs>
                          <clipPath id="clip0_1_363">
                            <rect fill="white" height="30" rx="5" width="30" />
                          </clipPath>
                        </defs>
                      </svg>
                    </ToolbarIcon>

                    {/* Cross Icon */}
                    <ToolbarIcon isActive>
                      <svg style={{ display: 'block', width: '100%', height: '100%' }} fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                        <g id="Frame">
                          <g clipPath="url(#clip0_1_336)">
                            <rect fill="var(--fill-0, #EBEBEB)" height="30" rx="5" width="30" />
                            <path d={svgPaths.p6784a00} fill="var(--fill-0, #EBEBEB)" id="Vector" />
                            <g clipPath="url(#clip1_1_336)" id="Frame_2">
                              <path d={svgPaths.pc0ca800} fill="var(--fill-0, #0D0D0D)" id="Vector_2" />
                              <path d={svgPaths.p2733aec0} fill="var(--fill-0, #0D0D0D)" id="Vector_3" />
                            </g>
                            <path d={svgPaths.p6784a00} id="Vector_4" stroke="var(--stroke-0, #EBEBEB)" />
                          </g>
                        </g>
                        <defs>
                          <clipPath id="clip0_1_336">
                            <rect fill="white" height="30" rx="5" width="30" />
                          </clipPath>
                          <clipPath id="clip1_1_336">
                            <rect fill="white" height="16" transform="translate(6.80469 8.08749)" width="16" />
                          </clipPath>
                        </defs>
                      </svg>
                    </ToolbarIcon>

                    {/* Additional toolbar icons can be added here following the same pattern */}
                    
                    <PlusIcon />
                  </div>

                  {/* Footer Info */}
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
          </div>
        </div>
      </div>
    </div>
  );
}