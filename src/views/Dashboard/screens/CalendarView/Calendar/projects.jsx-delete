import React, { useState, useEffect } from 'react'

import styles from './projects.module.css'

import { useSelector, useDispatch } from 'react-redux'

import { initial } from './components/initial'

import { createIdeaKanban } from '@src/actions/kanban'

import Season from './Season/index'

const Projects = ({ setIsShowGPT, textKanban }) => {
	const dispatch = useDispatch()

	// const { user } = useSelector((state) => state.iam)
	// const { project } = useSelector((state) => state.project)

	// const [isLoad, setIsLoad] = useState(false)

	const uniqueCategories = [...new Set(initial.map((item) => item.category))]

	const [filteredKanban, setFilteredKanban] = useState([])

	const [showSeason, setShowSeason] = useState(true)


	const handleSelectCategory = (category) => {
		const filteredKanban = initial.filter((item) => item.category === category)
		setFilteredKanban(filteredKanban)
	}

	const handleSelectItem = () => {
		setShowSeason(true)
	}

	useEffect(() => {
		setFilteredKanban(initial)
	}, [])

	

	return (
		<div className={styles.panelGPT}>
			<div className={styles.content}>
				<ul className={styles.left}>
					{uniqueCategories.map((category, index) => (
						<li key={index} onClick={() => handleSelectCategory(category)}>
							{category}
						</li>
					))}
				</ul>
				<div className={styles.right}>
					<div className={styles.search}>
						<div className={styles.input}>
							<svg width='24' height='24' fill='none' viewBox='0 0 24 24'>
								<path
									stroke='currentColor'
									strokeLinecap='round'
									strokeWidth='1'
									d='m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'
								/>
							</svg>
							<input type='search' placeholder='Buscar plantilla..' />
						</div>
						<div className={styles.title}>Buscar plantilla</div>
					</div>
					{!showSeason ? (
						<ul className={styles.container}>
							{filteredKanban.map((item, index) => (
								<li key={index} onClick={() => handleSelectItem(item)}>
									icono
									<b>{item.title}</b>
									<p>{item.description}</p>
									<div className={styles.labels}>
										{item.data.map((label) => (
											<label>{label}</label>
										))}
									</div>
								</li>
							))}
						</ul>
					) : (
						<Season />
					)}
				</div>
			</div>
		</div>
	)
}

export default Projects
