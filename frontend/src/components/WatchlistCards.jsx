function WatchlistCards() {

  return (

    <div className="cards-grid">

      <div className="card blue">

        <h4>Total Watchlist</h4>

        <h2>10</h2>

        <p>Stocks</p>

      </div>

      <div className="card green">

        <h4>Total Gain</h4>

        <h2>₹6,230.45</h2>

        <p>+1.75%</p>

      </div>

      <div className="card purple">

        <h4>Total Loss</h4>

        <h2>₹1,245.30</h2>

        <p>-0.68%</p>

      </div>

      <div className="card orange">

        <h4>Total Change</h4>

        <h2>₹4,985.15</h2>

        <p>+1.07%</p>

      </div>

    </div>

  );

}

export default WatchlistCards;