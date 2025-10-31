import React from 'react'
import { Link } from "react-router-dom"
import planets from "../Planets.js"

export default function Header() {
    return (
        <header className="header">
            <h1>The PLANETS</h1>
            <nav>
                {planets.map((planet) => (
                    <Link key={planet.name} to={`/planet/${planet.name}`}>
                        {planet.name}
                    </Link>
                ))}
            </nav>
        </header>
    )
}
