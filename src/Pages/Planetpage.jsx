import React from "react"
import { useParams } from "react-router-dom"
import planets from "../Planets.js"

export default function PlanetPage() {
    const { name } = useParams()
    const planet = planets.find(p => p.name === name)

    return (
        <div className="planet-page">
            <div className="planet-info-container">
                <div className="planet-image">
                    <img src={planet.images.planet} alt={planet.name} />
                </div>

                <div className="planet-details">
                    <h2>{planet.name}</h2>
                    <p>{planet.overview.content}</p>
                    <a href={planet.overview.source} target="_blank" rel="noreferrer">Source: Wikipedia </a>
                </div>
            </div>
            <div className="planet-stats">
                <div className="stat-box">
                    <p>Rotation</p>
                    <p>{planet.rotation}</p>
                </div>
                <div className="stat-box">
                    <p>Revolution</p>
                    <p>{planet.revolution}</p>
                </div>
                <div className="stat-box">
                    <p>Radius</p>
                    <p>{planet.radius}</p>
                </div>
                <div className="stat-box">
                    <p>Temperature</p>
                    <p>{planet.temperature}</p>
                </div>
            </div>
        </div>
    )
}
