function Hero({search, setSearch}){
    return(
        <section className="hero">
            <h1>Every deal. One destination.</h1>
            <p>Discover amazing offers from your favourite brands.</p>
            <div className="search-box">
                <input type="text" 
                placeholder="Search your favourite brands..." 
                value={search}
                onChange={(event)=> setSearch(event.target.value)}
                />
                
            </div >
            <div className="search-result">
                <p>You are searching for: {search}</p>
            </div>

        </section>
    );
}

export default Hero;
