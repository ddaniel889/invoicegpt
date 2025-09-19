import { useState, useMemo, useRef, useEffect } from 'react'
import styles from './index.module.css'
import { ReactComponent as IconSearch } from './assets/icon-search.svg'

const LogicalView = ({ onComparasionSelect, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  });

  const logicalOperators = [{
    icon: '🔗',
    name: 'and',
    description: 'Logical AND operation',
    symbol: '&&'
  }, {
    icon: '🔀',
    name: 'or', 
    description: 'Logical OR operation',
    symbol: '||'
  }, {
    icon: '❌',
    name: 'not',
    description: 'Logical NOT operation',
    symbol: '!'
  }]

  const filteredOperators = useMemo(() => {
    if (!searchTerm.trim()) {
      return logicalOperators
    }

    const searchLower = searchTerm.toLowerCase()
    
    return logicalOperators.filter(operator => 
      operator.name.toLowerCase().includes(searchLower) ||
      operator.description.toLowerCase().includes(searchLower)
    )
  }, [searchTerm, logicalOperators])

  const handleLogicalSelect = (operator) => {
    if (onComparasionSelect) {
      onComparasionSelect('logical', operator);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <div className={styles.container}>
      <div className={styles.search}>
        <div className={styles.icon}>
          <IconSearch />
        </div>
        <input 
          ref={inputRef}
          type="text" 
          placeholder="Search logical operators..." 
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <div className={styles.button}>
          /
        </div>
      </div>
      <ul className={styles.operators}>
        {filteredOperators.length > 0 ? (
          filteredOperators.map((operator) => (
            <li 
              key={operator.name}
              onClick={() => handleLogicalSelect(operator)}
              style={{ cursor: 'pointer' }}
              title="Click to select this logical operator"
            >
              <div className={styles.item}>
                <div className={styles.icon}>
                  {operator.icon}
                </div>
                <div className={styles.info}>
                  <b>
                    {operator.name.toUpperCase()}
                  </b>
                  <p>
                    {operator.description}
                  </p>
                  <div className={styles.symbol}>
                    Symbol: {operator.symbol}
                  </div>
                </div>
              </div>
            </li>
          ))
        ) : (
          <div className={styles.noResults}>
            <p>No se encontraron operadores lógicos que coincidan con la búsqueda</p>
          </div>
        )}
      </ul>
    </div>
  )
}

export default LogicalView