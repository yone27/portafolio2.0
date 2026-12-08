import React, { useEffect, useRef, useState } from 'react'
import './Card.css';

function Card({ img, url, title, summary, tech, classCustom }) {
    const imgRef = useRef(null)
    const [loaded, setLoaded] = useState(false)

    // Si la imagen ya estaba en caché, onLoad puede dispararse antes de montar.
    useEffect(() => {
        if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
            setLoaded(true)
        }
    }, [])

    return (
        <article className={`card ${tech[0]} ${classCustom}`} >
            <aside className="card__aside">
                <a href={url} target="_blank" rel="noopener noreferrer">
                    <figure
                        className={loaded ? 'card__figure' : 'card__figure card__figure--loading'}
                        aria-busy={!loaded}
                    >
                        <img
                            ref={imgRef}
                            src={img}
                            onLoad={() => setLoaded(true)}
                            onError={() => setLoaded(true)}
                            className={loaded ? 'card__img' : 'card__img card__img--loading'}
                            alt={`Captura del proyecto ${title}`}
                            loading="lazy"
                            decoding="async"
                            width="720"
                            height="1200"
                        />
                    </figure>
                </a>
            </aside>
            <header className="card__header">
                <h3 className="card__title">
                    <a href={url} target="_blank" rel="noopener noreferrer">
                        {title}
                    </a>
                </h3>
                <p>
                    {summary}
                    {
                        tech.map((value,index) => (
                            <span key={index} className="tag">
                                {value}
                            </span>
                        ))
                    }
                </p>
            </header>
        </article>
    )
}

export default Card
