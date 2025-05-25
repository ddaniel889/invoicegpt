import React from 'react'
import styles from './promo.module.css'


const Promo = ({ setShowSeason }) => {

    const handleReturn = () => {

    }

    return (
        <div className={styles.project}>
            <div>
                <div className={styles.header}>
                    <svg  fill="currentColor" viewBox="0 0 24 24">
                        <path d="m13.001 19.927 2.896 1.773c1.52.93 3.405-.442 2.992-2.179l-1.06-4.452 3.468-2.978c1.353-1.162.633-3.382-1.142-3.525L15.603 8.2l-1.754-4.226A1.973 1.973 0 0 0 13 3v16.927ZM10.999 3c-.36.205-.663.53-.848.974L8.397 8.2l-4.552.366c-1.775.143-2.495 2.363-1.142 3.525l3.468 2.978-1.06 4.452c-.413 1.737 1.472 3.11 2.992 2.178l2.896-1.773V3Z" />
                    </svg>
                    <div>
                        <b>
                            Battle Pass
                        </b>
                        <div>
                            <b>
                                Chapter 3
                            </b>
                            <b>
                                Season 4
                            </b>
                        </div>
                    </div>
                </div>
                <p className={styles.text}>
                    As a crear member, you've already unlocked this Season's Battle Pass
                    and other Crew benefits!
                </p>
                <div
                    className={styles.button}
                    onClick={() => setShowSeason('home')}
                >
                    <svg  fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 18V6l8 6-8 6Z" />
                    </svg>
                    <div>
                        <b>
                            Claim (hold)
                        </b>
                        <b>
                            Hold
                        </b>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p className={styles.context}>
                        Not elegible for refund Chapter 3 - Season 4 thorugh December 3,1 Discount
                        bundle per season. Max 100 Level purchases, up to level 200. Unspent Battle.
                        Stars will automatically be exchanged for unclaimet Battle Pass rewards at the end
                        of the season.
                    </p>
                    <button
                        className={styles.buttonExit}
                        onClick={() => setShowSeason('promo')}
                    >
                        0 close
                    </button>
                </div>
            </div>
        </div>
    )
}


export default Promo