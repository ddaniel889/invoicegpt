import React from 'react';
import styles from './MessageTable.module.css';
import { useRef } from 'react';

import DynamicTable from '../../../../components/DynamicTable/DynamicTable';

import TableSkeleton from '../../../../components/TablesComponents/TypedTable/TableSkeleton2';

const MessageTable = ({ message }) => {

    const dynamicTableRef = useRef(null);

    return (
        <div className={styles.isTable}>
            <p>
                {message.text.text}
            </p>
            {true ? (
                <TableSkeleton />
            ) : (
            <DynamicTable
                columns={[
                    {
                        label: "Nombre",
                        key: "name",
                    },
                    {
                        label: "Email",
                        key: "email",
                    },
                    {
                        label: "Phone",
                        key: "phone",
                    },
                ]}
                ref={dynamicTableRef}
                data={[
                    {
                        name: "FacturaGPT",
                        email: "FacturaGPT@example.com",
                        phone: "123-123-123",
                    },
                    {
                        name: "John Doe",
                        email: "john.doe@example.com",
                        phone: "123-456-7890",
                    },
                    {
                        name: "facturagpt",
                        email: "facturagpt@example.com",
                        phone: "666-666-666",
                    },

                ]}
                renderRow={(item) => {
                    return (
                        <tr>
                            <td style={{ position: "static", }} >
                                <div className={styles.inputWrapperHover} >
                                    <input
                                        type="checkbox"
                                        name="accountSelected"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                        }}
                                    />
                                    <div className={styles.inputContainer} ></div>
                                </div>
                            </td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.phone}</td>
                        </tr>
                    );
                }}
                selectedIds={[]}
                onSelectAll={() => { }}
                onSelect={() => { }}
                typeTable={'contacts'}
                saveTable={true}
            />
            )}
        </div>
    )
}

export default MessageTable;