import React from 'react'
import ModalBlackBgTemplate from '../../../components/ModalBlackBgTemplate/ModalBlackBgTemplate'
import HeaderCard from '../../../components/HeaderCard/HeaderCard'
import Button from '../../../components/Button/Button'
import styles from './DeleteTableRow.module.css'
const DeleteTableRow = ({setShowDeleteTableRow,type= "Contactos"}) => {
  return (
    <div>
        <ModalBlackBgTemplate close={() => setShowDeleteTableRow(false)} customStyle={{ width: "fit-content",minHeight:"20vh" }}>
        <HeaderCard
          title={`¿Seguro que quieres eliminar los ${type}?`}
          setState={setShowDeleteTableRow}
        >
          <Button type="white" action={() => setShowDeleteTableRow(false)}>Cancelar</Button>
          <Button type="discard" action={() => setShowDeleteTableRow(false)}>Confirmar</Button>
        </HeaderCard>
        <div className={styles.DeleteTableRowContainer}>
            <p>¿Estás seguro de que deseas eliminar estos contactos? Esta acción no se puede deshacer.</p>
        </div>
        </ModalBlackBgTemplate>
    </div>
  )
}

export default DeleteTableRow