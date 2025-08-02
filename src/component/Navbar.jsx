import photo from'../assets/Globe.svg'
function Navbar() {
    return (
        <>
            <header>
                <nav>
                    <img className="img1" src={photo} alt />
                    <p className="p1">my travel journal.</p>
                </nav>
            </header>
        </>
    )
}

export default Navbar;
