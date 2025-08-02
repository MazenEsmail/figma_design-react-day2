function Item({ sum, id: iddd, img, title, country, googleMapsLink, dates, text }) {

    return (
        <>
            {country && (
                <ul>
                    <div className="imgs">
                        <li>
                            <img src={img.src} alt={img.alt} />
                        </li>
                    </div>
                    <div className="info">
                        <a className="Country" href={googleMapsLink}><i className="fa-solid fa-location-dot" style={{ color: '#F55A5A' }}>
                        </i>
                            {country}
                            <span>View on Google Maps</span>
                        </a>
                        <li className="title">{title}</li>
                        <li className="dates">{dates}</li>
                        <li className="text">{text}</li>
                    </div>
                </ul>
            )}
            <hr />
        </>
    )
}

export default Item;
