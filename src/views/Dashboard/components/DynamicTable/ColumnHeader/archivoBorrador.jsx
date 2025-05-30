            {columns.map(({ label, key }, index) => {
              const sortKey =
                key === "id" || key === "state" ? key : `${path || ""}${key}`;
              // console.log(key);
              return (
                <th  className={ label !== t('articles') &&
                  label !== t('transactions') &&
                  key != undefined &&
                  label == "" ? styles.thWithInitial : label !== t('articles') &&
                  label !== t('transactions') &&
                  key != undefined ?
                 styles.thPointer : styles.thInitial}


                  key={index}
                  onClick={() => {
                    label !== t('articles') &&
                      label !== t('transactions') &&
                      key != undefined &&
                      toggleSortOrder(sortKey);
                  }}
                  // style={{
                  //   cursor:
                  //     label !== t('articles') &&
                  //     label !== t('transactions') &&
                  //     key != undefined &&
                  //     "pointer",
                  //     position:label =='' && 'initial',

                  // }}
                >
                  {label}{" "}
                  {/* Verifica si el label es "articulos" o t('transactions') */}
                  {     label !== t('articles') &&
                    label !== t('transactions') &&
                    key != undefined && sortConfig.key === sortKey && sortConfig.count === 2 ?
                       <FaChevronDown size={12} className={styles.chevronIcon} style={{opacity:0}}/> :
                  label !== t('articles') &&
                    label !== t('transactions') &&
                    key != undefined &&
                    (sortConfig.key === sortKey ? 
                      (
                      sortConfig.isAscending ? (
                        <FaChevronUp size={12} className={styles.chevronIcon} style={{opacity:1}}/>
                      ) : (
                        <FaChevronDown size={12} className={styles.chevronIcon} style={{opacity:1}}/>
                      )
                    ) : (
                      <FaChevronDown size={12} className={styles.chevronIcon} />
                    ))}
                </th>
              );
            })}