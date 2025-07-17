import React, { useState } from 'react'

import styles from './item.module.css'


const Pages = () => {
	const [wallepapers, setWallepapers] = useState([])

	useEffect(() => {
		const fetchItem = async () => {
			const resp = await dispatch(fetchsWallepaperAddon({}))
			if (resp.payload) {
				if (resp.payload.wallepapers) {
					setWallepapers(resp.payload.wallepapers)
				}
			}
		}

		fetchItem()
	}, [])

	const handleGenerateImage = async () => {
		const value = wallepaper
		const resp = await dispatch(createWallepaper(value))
		if (resp.error) {
			return false
		}

		if (resp.payload) {
			setWallepapers([...wallepapers, resp.payload.data])
			setSrcWallepaper(resp.payload.url)
			localStorage.setItem('desktop-background-ay', resp.payload.url)
		}
	}

	const handleDeleteWallepaper = async (e, id) => {
		e.stopPropagation()
		e.preventDefault()

		const resp = await dispatch(deleteWallepaper(id))

		if (resp.payload) {
			let updated = [...wallepapers]
			let index = updated.findIndex((x) => x._id == id)
			if (index > -1) {
				delete updated[index]
				updated = updated.filter(Boolean)
				setWallepapers(updated)
			}
		}
	}

	return (
		<div className={styles.project}>
			Pase de batalla
			<div>
				<div>
					<label>Épico</label>
					<b>TRAJE</b>
				</div>
				<b>Cerebro</b>
				<p>Tiene el triple de malas pulgas que un perro normal.</p>
				<p>Juegos compatibles:</p>
				<div>
					<span>Battle royale</span>
					<span>Fornte Festival</span>
					<span>Rocket Racing</span>
				</div>
				<div>
					<div></div>
					<div>
						<b>Incluye</b>
						<b>Estilo de Lego: Cerebro</b>
					</div>
				</div>
			</div>
			<ul>
				<li>Escenografias podrán ser generadas con la AI jjajaj</li>
			</ul>
			<div>
				icon arrow
				<span>Página 1/14</span>
				icon arrow
			</div>
			<div>
				Las compras del pase de batalla no pueden devolverse a través de la
				opción Cancelar compra de Fornite ni mediante cupones de devolución. No
				todos los cométicos pueden utilizarse en todas las experiencias.
				Capitulo 5 - Temporada 2 hasta el 24 de mayo a las 08:00 CEST.
				<button>
					Esc
					<b>Cerrrar</b>
				</button>
			</div>
			<div>
				<button onClick={() => handleGenerateImage()}>
					Generar representación fanatica
				</button>
			</div>
			Boxes y mucho más
		</div>
	)
}

export default Pages
