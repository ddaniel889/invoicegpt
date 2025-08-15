import React from 'react'
import { ReactComponent as PdfIcon2 } from "../../../../../assets/pdfIcon2.svg";
import { useSelector } from 'react-redux'

const DocSection = () => {
    const { tables, contactsTable, assetsTable, docsTable, tablesFiltered } =
    useSelector((state) => state.user);

    console.log('docsTable',docsTable)
  return (
    <div>
      {docsTable.map((doc) => (
        <div key={doc.id}>
          <PdfIcon2 />
          <h3>{doc.documentTitle}</h3>
        </div>
      ))}
    </div>
  )
}

export default DocSection