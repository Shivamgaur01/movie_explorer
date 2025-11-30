import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

const Navbar = () => {
    return (
        <>
            <nav className={styles.navbar}>
                <Link className={styles.navicon} to='/home'>
                    <h2>🎬Movie Explorer</h2>
                </Link>
                <Link className={styles.navlink} to='/home'>
                    Home
                </Link>
            </nav>
        </>
    )
}

export default Navbar
