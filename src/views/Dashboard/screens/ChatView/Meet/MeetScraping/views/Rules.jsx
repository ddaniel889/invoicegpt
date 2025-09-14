import React, { useState, useRef, useEffect } from "react";
import { ReactComponent as IconSearch } from "./assets/icon-search.svg";
import styles from "./index.module.css";

const Rules = ({ onOperatorSelect, onClose, rules }) => {
  const [labels, setLabels] = useState(rules?.[0].conditions);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredLabels, setFilteredLabels] = useState(rules?.[0].conditions || []);
  const inputRef = useRef(null);
  console.log("labels", labels);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Efecto para filtrar las reglas cuando cambie el término de búsqueda
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredLabels(labels || []);
    } else {
      const filtered = (labels || []).filter(label => 
        label.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        label.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredLabels(filtered);
    }
  }, [searchTerm, labels]);

  const handleRuleClick = (rule) => {
    const ruleData = {
      type: 'rules',
      name: rule.title,
      displayName: rule.title,
      title: rule.title,
      description: rule.description || `Regla: ${rule.title}`,
      ruleId: rule.id,
      rule: rule
    };

    if (onOperatorSelect) {
      onOperatorSelect('rules', ruleData);
    }

    if (onClose) {
      onClose();
    }
  };
  return (
    <div>
      <div className={styles.search}>
        <div>
          <IconSearch />
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Buscar..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div>/</div>
      </div>
      <div className={styles.list}>
        {filteredLabels && filteredLabels.length > 0 ? (
          filteredLabels.map((label) => (
            <div 
              key={label.id} 
              className={styles.item}
              onClick={() => handleRuleClick(label)}
              style={{ cursor: 'pointer' }}
            >
              <div>{label.title}</div>
            </div>
          ))
        ) : (
          <div className={styles.noResults}>
            <p>
              {searchTerm.trim() 
                ? `No se encontraron reglas que coincidan con "${searchTerm}"` 
                : 'No hay reglas disponibles'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rules;
