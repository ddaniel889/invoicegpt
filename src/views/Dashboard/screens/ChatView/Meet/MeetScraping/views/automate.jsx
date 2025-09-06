import styles from './index.module.css'
import { ReactComponent as IconSearch } from './assets/icon-search.svg'
import { useSelector } from 'react-redux';
import CardAutomate from '../../../../../components/Automate/Components/CardAutomate/CardAutomate';
import React, { useState } from 'react';
import AutomateDataComponent from '../../../../../components/Automate/utils/automatesJson';
import { ReactComponent as ContactIconColor } from "../../../../../assets/contactIconColor.svg";
import { ReactComponent as AssetIconColor } from "../../../../../assets/assetIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../../../assets/docIconColor.svg";
import { ReactComponent as TableIconColor } from "../../../../../assets/tableIconColor.svg";
import { ReactComponent as TableIconDefault } from "../../../../../assets/tableIconDefault.svg";
import { ReactComponent as TableIconAdd } from "../../../../../assets/tableIconAddDefault.svg";


const AutomateView = () => {
  const { userAutomations } = useSelector((state) => state.automate);
  const [searchTerm, setSearchTerm] = useState('');
  const [showBreadcrumbs, setShowBreadcrumbs] = useState(false);
  const [selectedAutomation, setSelectedAutomation] = useState(null);
  console.log('userAutomations', userAutomations)
  const data = AutomateDataComponent();
  const filteredData = React.useMemo(() => {
    if (!userAutomations || userAutomations.length === 0) {
      return [];
    }

    let result = [...userAutomations];

 


    return result;
  }, [userAutomations]);

  const typeIcons = {
    contacts: <ContactIconColor />,
    docs: <DocIconColor />,
    assets: <AssetIconColor />,
    blank: <TableIconColor />,
  };

  const handleAutomationClick = (id) => {
    // Buscar la automatización por ID
    const automation = userAutomations.find(automation => automation.id === id);
    console.log('automation', automation)
    setSelectedAutomation(automation);
    setShowBreadcrumbs(true);
  };
    return (

        <div>
            <div className={styles.search}>
                <div>
                    <IconSearch />
                </div>
                <input type="text" placeholder="Buscar..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                <div>/</div>
            </div>
            {showBreadcrumbs && selectedAutomation && (
                <div className={styles.breadcrumbs}>
                    <div onClick={() => setShowBreadcrumbs(false)} className={styles.breadcrumbsItem}>
                        <div className={styles.icon}>
                            <TableIconColor />
                        </div>
                        <b>
                            {selectedAutomation.inputValue || 'Automatización'}
                        </b>
                        <div className={styles.arrow}>
                            &gt;
                        </div>
                    </div>
                    <div className={styles.icon}>
                        <TableIconColor />
                    </div>
                    <b>
                        Tabla
                    </b>
                    <div className={styles.arrow}>
                        &gt;
                    </div>
                    <div className={styles.icon}>
                        <TableIconColor />
                    </div>
                    <b>
                        Variable
                    </b>
                </div>
            )}

            <div className={styles.list}>
            {userAutomations?.length > 0 &&
                  filteredData
                    ?.sort((a, b) => {
                    
                      return 0;
                    })
                 
                    .map((card, i) => {
                        const filteredAutomation = data.find(
                          (automation) => automation?.type === card?.type
                        );
                      return (
                        <div 
                          key={card.id}
                          className={styles.item}
                          onClick={() => handleAutomationClick(card.id)}
                          style={{ cursor: 'pointer' }}
                        >
                          <div className={styles.icon}>
                            <img
                              src={filteredAutomation?.image}
                              alt="automation icon"
                              style={{ 
                                width: "34px", 
                                height: "34px", 
                                borderRadius: "100%",
                                border: "1px solid var(--f0-border)"
                              }}
                            />
                          </div>
                          <div className={styles.info}>
                            <b>
                              {card.inputValue || filteredAutomation?.automateName || 'Sin nombre'}
                            </b>
                            <p>
                              {filteredAutomation?.automateName || card.description || 'Sin descripción'}
                            </p>
                          </div>
                        </div>
                      );
                    })}
            </div>
           
        </div>
    )
}

export default AutomateView